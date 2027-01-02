"""Print the photo-based plan, keeping uncertain observations out of the walls."""
from pathlib import Path
from math import atan2,degrees,isclose
from struct import unpack
from json import loads
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as color
from reportlab.lib.pagesizes import A3,landscape
from bidi.algorithm import get_display
import arabic_reshaper

plan=loads(Path('footprint.json').read_text())
# Read the real 3-D chair transforms and check the drawings against the export.
with open('lounge.glb','rb') as glb:
 size=unpack('<4sIIII',glb.read(20))[3]
 nodes=loads(glb.read(size))['nodes']
positions={n.get('name'):n['translation'] for n in nodes if 'translation' in n}
west=plan['westX']
for name,x,z in [
 ('Left wall',west,0),
 ('Automatic sliding doors',plan['entranceX'],3.665),
 ('Workstations and storage',west+.04,0),
 ('Wash station and divider',west+plan['returnDepth'],plan['washZ']),
 ('Freestanding divider',plan['screenStart']+plan['screenWidth']/2,plan['screenZ']),
 ('Brush writing table',plan['activityX'],.85),
 ('Basket rack',plan['rackX'],plan['rackZ']),
 ('Walnut writing table',plan['sideX'],-2.75),
 ('Raised tatami area',-1.64,-2.651)]:
 xx,_,zz=positions[name]
 assert isclose(x,xx) and isclose(z,zz),f'{name} changed, rebuild the model before drawing'
chairs=[]
for n in nodes:
 if n.get('name')!='Chair':continue
 x,_,z=n['translation']
 _,v,_,w=n.get('rotation',(0,0,0,1))
 chairs.append((x,z,degrees(2*atan2(v,w))))
assert len(chairs)==21
out=Path('output/pdf');out.mkdir(parents=True,exist_ok=True)
page=landscape(A3)
W,H=1240,877
c=Canvas(str(out/'lounge-plan-ar.pdf'),pagesize=page)
c.setTitle('صالة التواصل العالمي | مخطط تقريبي')
c.setAuthor('Global Communication Lounge')
c.scale(page[0]/W,page[1]/H)
c.setLineJoin(1)
fonts=Path('/usr/share/fonts/truetype/noto')
pdfmetrics.registerFont(TTFont('EN',str(fonts/'NotoSans-Bold.ttf')))
pdfmetrics.registerFont(TTFont('ER',str(fonts/'NotoSans-Regular.ttf')))
for tag,style in [('AR','Regular'),('B','Bold')]:
 pdfmetrics.registerFont(TTFont(tag,str(fonts/('NotoSansArabic-'+style+'.ttf'))))
paper='#FBFAF6';ink='#183338';teal='#06776F';light='#E3F2EE';dim='#526B6D';pale='#C6D5D1'
white='#FFFFFF';brown='#A86110';sand='#F4E0B7';outline='#557478';floor='#F4F1E9';timber='#E2C09D'
def style(fill=None,stroke=None,lw=1):
 if fill:c.setFillColor(color(fill))
 if stroke:c.setStrokeColor(color(stroke));c.setLineWidth(lw)
def rect(x,y,w,h,fill,stroke=None,lw=1,r=0):
 style(fill,stroke,lw);c.roundRect(x,H-y-h,w,h,r,stroke=bool(stroke),fill=bool(fill))
def line(x,y,u,v,stroke=ink,lw=1,dash=None):
 c.saveState();style(None,stroke,lw)
 if dash:c.setDash(dash)
 c.line(x,H-y,u,H-v);c.restoreState()
def dot(x,y,r,fill,stroke=None,lw=1):
 style(fill,stroke,lw);c.circle(x,H-y,r,stroke=bool(stroke),fill=bool(fill))
def label(x,y,t,size=13,fc=ink,bold=False,align='r',angle=0,font=None):
 f=font or ('B' if bold else 'AR')
 txt=get_display(arabic_reshaper.reshape(t),base_dir='R') if not font else t
 if not font:
  missing={a for a in txt if ord(a) not in pdfmetrics.getFont(f).face.charWidths}
  if missing:print('Missing:',missing,t)
 c.saveState();c.translate(x,H-y);c.rotate(angle);style(fc);c.setFont(f,size)
 {'r':c.drawRightString,'m':c.drawCentredString,'l':c.drawString}[align](0,0,txt)
 c.restoreState()
def point(x,y,n,fc):
 dot(x,y,13,fc,white,2);label(x,y+4.4,str(n),12,white,True,'m',font='EN')
def note(y,lines):
 for i,t in enumerate(lines):label(1191,y+23*i,t,13.3,dim)
def dimbar(x,y,x2,y2,t):
 line(x,y,x2,y2,dim,.88)
 for a,b in [(x,y),(x2,y2)]:line(a-4,b+4,a+4,b-4,dim,1.2)
 if y==y2:
  rect((x+x2)/2-58,y-12,116,24,paper)
  label((x+x2)/2,y+4,t,12.7,dim,True,'m')
 else:
  rect(x-12,(y+y2)/2-57,24,114,paper)
  label(x+4,(y+y2)/2,t,12.7,dim,True,'m',90)
rect(0,0,W,H,paper)
# Heading and key.
rect(1185,41,6,66,teal)
label(1165,72,'مخطط تقريبي لصالة التواصل العالمي',29,ink,True)
label(1165,104,'المدخل الزجاجي أسفل الرسم، والنوافذ في الجهة المقابلة.',15,dim)
label(48,62,'GLOBAL COMMUNICATION LOUNGE',13,teal,align='l',font='EN')
label(48,90,'قراءة مكانية لأربع صور',15,dim,True,'l')
line(48,129,1192,129,pale,1.1)
line(872,155,872,763,pale,1.1)

# Common plan coordinates in metres. Positive Z points toward the entry.
west,east=plan['westX'],plan['eastX']
length=east-west
activity,small=plan['activityX'],plan['groupX']
books=plan['bookcaseX']
side=plan['sideX']
S=64;ox=80-west*S;oy=215+3.6*S
def X(x):return ox+x*S
def Y(z):return oy+z*S
def box(x,z,w,d,fc=white,sc=outline,lw=1,r=1.8,a=0):
 c.saveState();c.translate(X(x),H-Y(z));c.rotate(a)
 style(fc,sc,lw);c.roundRect(-w*S/2,-d*S/2,w*S,d*S,r,stroke=bool(sc),fill=bool(fc));c.restoreState()
def ln(x,z,u,v,col=outline,lw=1,dash=None):line(X(x),Y(z),X(u),Y(v),col,lw,dash)
def tag(x,z,t,size=12,fc=ink,back=paper):
 tw=pdfmetrics.stringWidth(get_display(arabic_reshaper.reshape(t)),'B',size)+14
 if back:rect(X(x)-tw/2,Y(z)-11,tw,23,back,r=4)
 label(X(x),Y(z)+4.3,t,size,fc,True,'m')
def seat(x,z,a=0,fc='#B5DBCC'):
 c.saveState();c.translate(X(x),H-Y(z));c.rotate(a)
 style(fc,outline,.85);c.roundRect(-12,-10,24,21,5,stroke=1,fill=1)
 style(None,outline,2);c.bezier(-12,-10,-8,-14,8,-14,12,-10);c.restoreState()
def win(a,b):
 ln(a,-3.6,b,-3.6,white,11);ln(a,-3.6,b,-3.6,'#69B7B6',6)
 ln(a,-3.6,b,-3.6,white,2)
 for j in range(5):
  x=a+j*(b-a)/4;ln(x,-3.68,x,-3.52,ink,1.7)
def wash():
 d=plan['returnDepth'];nz=plan['nibSpan'];np=plan['nibProjection'];sx=west+d
 z=plan['washZ'];w=plan['screenWidth'];sz=plan['screenZ']
 box(west+d/2,(3.6+plan['returnStart'])/2,d,3.6-plan['returnStart'],teal,None,r=0)
 box(sx+np/2,3.6-nz/2,np,nz,teal,None,r=0)
 box(sx+plan['washDepth']/2,z,plan['washDepth'],plan['washWidth'],white,ink,1.3,2)
 box(sx+.32,z,.36,.602,'#DDEDE9',outline,.9,S*.083)
 dot(X(sx+.32),Y(z),.024*S,outline)
 ln(sx+.07,z,sx+.215,z,ink,1.65)
 dot(X(sx+.07),Y(z),.031*S,ink)
 ln(sx-.005,z-.237,sx-.005,z+.237,'#85C9D5',2)
 start=plan['screenStart']
 ln(start,sz,start+w,sz,teal,3.4)
 for u,span in [(start,.056),(start+w,.185)]:ln(u,sz-span,u,sz+span,teal,2.1)
 dot(X(start+w/2+.27),Y(sz+.174),.088*S,'#CA6650',white,.7)
 dot(X(sx+np+.206),Y(plan['extinguisherZ']),.09*S,'#CA6650',white,.7)

dimbar(X(west),165,X(east),165,f'نحو {length:.1f} م')
dimbar(37,Y(-3.6),37,Y(3.6),'نحو 7.2 م')
box((west+east)/2,0,length,plan['depth'],floor,None,r=0)
# Soft hatch delineates an area of uncertainty, never an inferred room.
area=(X(west+1.11),Y(-2.44))
c.saveState();shape=c.beginPath();shape.ellipse(area[0]-68,H-area[1]-66,136,132)
c.clipPath(shape,stroke=0,fill=0)
rect(area[0]-70,area[1]-68,140,136,'#F8EBCF')
for j in range(-132,145,7):line(area[0]+j,area[1]+75,area[0]+j+132,area[1]-75,'#E5BB7A',.8)
c.restoreState();style(None,'#B16C1F',1.5);c.setDash([5,4]);c.drawPath(shape,stroke=1,fill=0);c.setDash([])
# Windows, glass slider and structural edges.
box((west+east)/2,0,length,plan['depth'],None,ink,8,0)
win(plan['windowStart'],-.27);win(.19,4.85)
for x in (-2.68,2.52):tag(x,-3.91,'نوافذ',12.5,teal)
box(-.04,-3.44,.46,.32,ink,None,r=0)
gx=plan['entranceX']
half=plan['glassWidth']/2
ln(gx-half,3.6,gx+half,3.6,paper,10)
box(gx,3.14,1.88,.85,'#D9E9EA',None)
ln(west,-3.59,west,3.6,teal,5)
for offset in [-1.8,1.8]:
 x=gx+offset
 ln(x-.9,3.6,x+.9,3.6,teal,5);ln(x-.9,3.6,x+.9,3.6,white,1.9)
for s in [-1,1]:
 ln(gx+s*.03,3.62,gx+s*.87,3.62,outline,2)
 ln(gx+s*.13,3.68,gx+s*.77,3.68,teal,1.1)
 for v in [-1,1]:ln(gx+s*.77,3.68,gx+s*.65,3.68+v*.05,teal,1.1)
ln(gx,4.24,gx,3.12,teal,2.4)
for i in [-1,1]:ln(gx,3.12,gx+i*.114,3.31,teal,2.4)
tag(gx,4.48,'المدخل الزجاجي',14,teal)
# Cabinet strip, two worktops and storage beside the screen.
for z,d in [(.927,.947),(.146,.58),(-.625,.916),(-1.637,1.035)]:
 box(west+.31,z,.443,d,'#D4DFDD',r=1)
 ln(west+.43,z-.075,west+.43,z+.075)
for i in range(3):box(west+.4,1.47+.078*i,.55,.043,'#B9C7C3',outline,.5,0)
for z in [.463,-.308]:seat(west+1.18,z,-90,'#94A7A6')
label(X(west+.36),Y(.155),'خزائن',10.6,ink,True,'m',90)
box(west+1.973,.094,.722,1.492)
box(west+1.581,-1.212,.722,1.068)
for z in [-.245,.427]:
 box(west+2.014,z,.067,.474,ink,None)
 box(west+1.784,z,.119,.353,'#BAC9C9',None)
box(west+1.659,-1.243,.32,.49,'#CDD9D7')
box(plan['shelfX'],plan['shelfZ'],.396,plan['shelfWidth'],timber)
box(plan['rackX'],plan['rackZ'],.95,.42,timber)
for x in [-.17,.17]:ln(plan['rackX']+x,2.135,plan['rackX']+x,2.553)
dot(X(-2.676),Y(1.188),.18*S,'#D2D8D8',outline,.8)
box(gx+1.145,2.844,.79,.093,white,outline,1,1,-31)
# Side table and tatami, with the window seat and grouped desks.
box(side,-2.75,plan['sideWidth'],.835,timber)

tag(side,-2.75,'طاولة جانبية',12,ink,None)
box(-1.64,-2.651,2.727,1.815,'#EDE1AF','#8B8450',1.5,1)
ln(-2.093,-3.55,-2.093,-1.75,'#8B8450',1.25);ln(-2.09,-2.65,-.28,-2.65,'#8B8450',1.2)
tag(-1.24,-2.63,'التاتامي',13,ink,'#F8F0CF')
box(2.08,-3.21,3.43,.601,'#B9D7A1')
for i in range(1,4):ln(.365+i*.857,-3.51,.365+i*.857,-2.91,'#7F9B73')
box(2.08,-2.4,2.76,.83)
tag(2.08,-2.4,'جلسة النافذة',12,ink,None)

dot(X(5.03),Y(-2.17),.54*S,white,outline,.95)

for x,z,w,d in [(activity,.85,1.444,2.4),(small,.925,1.4,1.94)]:
 box(x,z,w,d)
 ln(x,z-d/2,x,z+d/2,'#A7B3AD')
for x,z,a in chairs:seat(x,z,a)
tag(activity,.85,'طاولة الخط',11.8,ink,white);tag(small,.925,'طاولة جماعية',11.4,ink,white)
box(5.963,1.514,.348,.515,'#486468',None);box(5.83,.73,.118,1.36,ink,None);box(5.90,2.443,.077,1.26,white)
box(5.487,2.871,.79,.11,white,outline,1,1,8)
box(books,3.35,1.796,.37,timber)
box(books-1.302,3.267,.726,.486,white);dot(X(books-1.977),Y(3.284),11,'#92C5D2',outline)
ln(6.11,-2.4,6.11,-.48,teal,2)
tag(books,2.921,'رف الكتب',11.2)
tag(4.64,-.885,'شاشة وخريطة',10.8)
ln(5.41,-.91,5.79,-.91);ln(5.79,-.91,5.81,-.045)
tag(-2.025,-.323,'مكتب الحواسيب',11.7)
ln(-2.86,-.323,west+2.323,-.323)
# Width at the first chair, estimated from the model rather than the camera field of view.
a=positions['Workstations and storage'][0]+positions['Front counter'][2]+.361
b=min(x for x,z,_ in chairs if abs(z-.359)<.1)-.27
assert round(b-a,1)==2.4
ln(a,.35,b,.35,teal,1.3)
for u,s in [(a,1),(b,-1)]:
 for v in [-.053,.053]:ln(u,.35,u+s*.108,.35+v,teal,1.3)
tag((a+b)/2,.677,'ممر نحو 2.4 م',11.5,teal,None)
wash()
tag(west+1.395,2.97,'المغسلة',10.6,teal)
point(X(west+1.02),Y(2.556),1,teal)
point(X(west+.669),Y(-2.26),2,brown)
label(X(west+1.097),Y(1.748),'فاصل',10,teal,True,'m')
# Magnified plan detail and evidence notes.
point(1175,176,1,teal);label(1147,182,'زاوية المغسلة',19,ink,True)
note(215,['ينعطف الجدار بجانب المغسلة ثم يمتد خلف', 'المكاتب والخزائن. ويفصلها لوح عن الطاولات.'])
rect(897,259,294,229,light,r=10)
ox,oy,S=927-west*104,295-plan['screenZ']*104,104
ln(west,1.71,west,3.6,teal,5)
ln(west,3.6,gx-half,3.6,ink,5)
ln(gx-half,3.6,west+2.29,3.6,teal,4)
ln(gx-half,3.6,west+2.29,3.6,white,1.6)
wash()
label(1159,283,'فاصل',11,teal,True)
label(1171,323,'طفاية حريق',10,dim,True)
line(1058,314,1085,321,outline,.8)
line(1115,283,1095,295,teal,.9)
label(1171,363,'حوض المغسلة',11.6,ink,True)
line(1009,360,1084,360,outline,.8);dot(1009,360,2,outline)
label(1171,422,'بروز ضيق',11.6,ink,True)
line(960,425,970,420,teal,1.2);line(970,420,1097,420,teal,1.2);dot(960,425,2,teal)
line(1004,444,1073,449,outline,.8)
label(1171,454,'طفاية حريق',10,dim,True)
note(511,['من المدخل يظهر طرف الجدار على يسار', 'الحوض. عمق البروز تقديري.'])
line(897,557,1191,557,pale)
point(1175,595,2,brown);label(1147,601,'على امتداد التاتامي',18,ink,True)
note(637,['تظهر طاولة قرب النوافذ وخزائن إلى يسارها.', 'تحجب الرفوف جزءا من الخلفية، وقد يكون', 'هنا ركن تحضير. لا تظهر تجهيزات مطبخ', 'واضحة أو باب يؤكد وجود حمام مستقل.'])
# Scale and explanatory key.
line(48,777,1192,777,pale)
label(1191,813,'الأبعاد مأخوذة من النموذج التقريبي. يلزم التحقق منها في الموقع قبل استخدامها في أي أعمال تنفيذية.',13,dim)
label(1191,842,'يشير التظليل البرتقالي إلى منطقة محجوبة جزئيا في صورة المدخل، ولا يمثّل جدران غرفة.',12.4,dim)
label(51,807,'مقياس تقريبي',11.4,dim,True,'l')
for j in range(2):rect(52+j*64,824,64,7,ink if not j else white,ink,.9)
for j in range(3):label(52+j*64,847,str(j),11,dim,True,'m',font='ER')
label(197,846,'م',12,dim,True)
label(240,835,'01    /    02',11,dim,align='l',font='EN')

# Camera studies. All three images are rendered from the same interactive file.
c.showPage()
c.scale(page[0]/W,page[1]/H)
c.setLineJoin(1)
rect(0,0,W,H,paper)
rect(1185,41,6,66,teal)
label(1165,72,'زاوية المغسلة والممر من ثلاث جهات',27,ink,True)
label(1165,104,'لقطات من المجسّم التفاعلي تبيّن موقع الزاوية والفاصل واتساع الممر.',14,dim)
label(48,62,'GLOBAL COMMUNICATION LOUNGE',13,teal,align='l',font='EN')
label(48,90,'دراسة مجال الرؤية',15,dim,True,'l')
line(48,129,1192,129,pale,1.1)
def view(name,x,y,width,height):
 c.drawImage('tmp/pdfs/'+name+'.png',x,H-y-height,width=width,height=height)
 rect(x,y,width,height,None,pale,.8)
def flag(x,y,dstx,dsty,text):
 w=pdfmetrics.stringWidth(get_display(arabic_reshaper.reshape(text)),'B',12)+20
 line(x,y,dstx,dsty,white,2)
 dot(dstx,dsty,4.8,teal,white,1.8)
 rect(x-w/2,y-12.5,w,25,white,r=5)
 label(x,y+4,text,12,ink,True,'m')
# The main perspective is on the right, read first in Arabic.
label(1192,169,'من المدخل الزجاجي',18,ink,True)
view('entry',545,186,647,485.25)
flag(616,405,647,453,'طرف الجدار')
flag(837,402,728,425,'الفاصل')
flag(914,505,896,463,'التاتامي')
label(1192,705,'يظهر طرف الجدار عبر الزجاج على يسار المدخل. يبرز الحوض إلى يمينه،',14,dim)
label(1192,731,'ويظهر الفاصل خلف الحوض مباشرة. تحجب الرفوف جزءا من جهة المكاتب.',14,dim)
label(512,169,'بجانب المغسلة',17,ink,True)
view('basin',48,186,464,246.28)
flag(144,237,209,292,'الزاوية')
flag(437,253,400,303,'اللوح الفاصل')
label(512,476,'من التاتامي باتجاه الباب',17,ink,True)
view('mat',48,492,464,246.28)
flag(233,697,260,652,'الممر')
flag(428,550,342,630,'المكتب')
line(48,769,1192,769,pale,1.1)
label(1192,805,'عرض الممر',15,teal,True)
label(1192,835,'يُقدّر بنحو 2.4 م بين حافة مكتب الحواسيب وظهر الكرسي المقابل. يتغيّر الفراغ المتاح مع حركة الكراسي.',13.2,dim)
label(48,832,'02    /    02',11,dim,align='l',font='EN')
c.showPage()
c.save()
