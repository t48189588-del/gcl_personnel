import plan from './footprint.json';
// Local +Z faces the corridor. The wall opening and the runner are 5.4 m wide.
export function buildEntry({T,scene,group,box,cyl,rod,sphere,panel,flat,texture,shade,
  white,silver,black,pi,half,glass,tile}){
 const entrance=group('Automatic sliding doors',plan.entranceX,0,3.665);
 const hall=group('Hall outside the entrance',plan.entranceX,0,3.665,0,scene);
 const metal=new T.MeshStandardMaterial({color:0x8a8980,metalness:.29,roughness:.38});
 const trim=new T.MeshStandardMaterial({color:0xcccbc0,metalness:.23,roughness:.35});
 const rubber=0x393b38;
 const capText=(c,t,x,y,w,h)=>{
   c.save();c.font='900 100px Arial, sans-serif';c.textBaseline='alphabetic';
   const metrics=c.measureText(t);
   c.translate(x,y);c.scale(w/metrics.width,h/(metrics.actualBoundingBoxAscent||72));
   c.fillText(t,0,0);c.restore();
 };
 const title=texture(2048,160,(c,w,h)=>{
   const grad=c.createLinearGradient(0,0,w,0);
   grad.addColorStop(0,'#004144');grad.addColorStop(.41,'#007674');
   grad.addColorStop(.53,'#008580');grad.addColorStop(.82,'#005b5b');grad.addColorStop(1,'#004548');
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   c.fillStyle='#fff7df';c.shadowColor='#08332b99';c.shadowBlur=3;c.shadowOffsetY=2;
   capText(c,'GLOBAL',357,119,292,81);
   capText(c,'COMMUNICATION',710,119,628,81);
   capText(c,'LOUNGE',1410,119,298,81);
 },{emissive:0x030607});
 box(entrance,0x006b68,0,2.267,0,5.392,.417,.044);
 panel(entrance,title,0,2.267,.024,5.39,.415);
 // The vinyl lettering is only faintly visible through its backing.
 const backTitle=texture(1024,80,(c,w,h)=>{
   c.fillStyle='#006f6c';c.fillRect(0,0,w,h);c.scale(-1,1);c.globalAlpha=.12;
   c.drawImage(title.map.image,-w,0,w,h)
 });
 panel(entrance,backTitle,0,2.267,-.024,5.39,.415,pi);
 box(entrance,glass,0,2.654,0,5.36,.35,.008);
 // A single double-sided decal sheet avoids competing transparent layers on the moving leaves.
 const vinyl=texture(2048,760,(c,w,h)=>{
   c.scale(w/1460,h/541);c.translate(-130,-510);
   const g=c.createLinearGradient(150,520,1560,848);
   for(const [p,k] of [[0,'#cbecf72b'],[.2,'#c7e9fb06'],[.27,'#dcf6ff29'],[.39,'#cce4f113'],[.61,'#cee2fa0c'],[.79,'#fffcee28'],[1,'#bed6ec0c']])g.addColorStop(p,k);
   c.fillStyle=g;c.fillRect(130,510,1460,541);
   const word=(name,x,y,b,h,vertical=false)=>{
     c.save();c.translate(x,y);
     if(vertical){c.rotate(half);capText(c,name,0,h,b,h)}
     else capText(c,name,0,h,b,h);c.restore();
   };
   // Typographic map on both fixed panes. Locations follow the outlines of the vinyl stickers.
   c.fillStyle='#152b37dd';
   word('GREENLAND',150,528,52,8);word('ICELAND',216,533,28,6);
   word('FINLAND',239,537,42,9,true);word('SWEDEN',251,524,46,10,true);
   word('NORWAY',263,522,49,10,true);word('ESTONIA',275,527,45,8,true);
   word('POLAND',254,579,53,15);word('RUSSIA',292,515,133,46);
   word('UKRAINE',293,565,66,15);word('MONGOLIA',364,566,63,14);
   word('KAZAKHSTAN',309,581,63,11);word('RUSSIA',438,519,48,16);
   word('CHINA',371,585,84,38);word('JAPAN',478,602,31,11);
   word('KOREA',459,585,43,11,true);word('INDIA',348,605,24,49);
   word('NEPAL',375,626,34,10);word('LAOS',392,640,20,8);
   word('IRAN',317,597,28,18);word('TURKEY',268,599,44,15);
   word('SYRIA',291,617,25,9);word('IRAQ',318,617,27,14);
   word('EGYPT',265,641,40,17);word('LIBYA',226,633,39,15);
   word('MOROCCO',174,632,49,13);word('MALI',194,647,30,19);
   word('NIGER',226,651,33,14);word('SUDAN',256,661,43,17);
   word('CHAD',222,671,30,16);word('NIGERIA',176,668,43,13);
   word('GABON',218,689,32,11);word('CONGO',253,682,41,18);
   word('KENYA',278,703,36,11);word('ZAMBIA',247,705,30,12);
   word('ETHIOPIA',302,677,52,12);word('SOMALIA',312,692,29,7);
   word('ANGOLA',236,718,43,10);word('TANZANIA',281,718,45,9);
   word('SOUTH',245,731,36,14);word('AFRICA',245,747,37,13);
   word('SPAIN',203,601,31,12);word('ITALY',237,601,27,15);
   word('FRANCE',211,585,37,11);word('GERMANY',207,573,41,9);
   word('VIETNAM',414,638,54,13,true);word('THAILAND',398,651,50,10,true);
   word('MALAYSIA',363,693,30,7);word('INDONESIA',393,704,78,13);
   word('AUSTRALIA',426,749,61,12);word('AUSTRALIA',411,764,81,21);
   word('AUSTRALIA',444,787,42,9);word('NEW ZEALAND',503,804,48,8);
   word('UNITED STATES',1228,548,79,11);word('CANADA',1311,537,71,20);
   word('CANADA',1266,562,125,34);word('CANADA',1394,565,52,14,true);
   word('UNITED',1285,599,80,20);word('STATES',1285,622,80,21);
   word('MEXICO',1306,646,41,18);word('CUBA',1353,648,31,11);
   word('PANAMA',1332,667,46,8);word('COLOMBIA',1350,679,53,13);
   word('VENEZUELA',1392,692,48,10);word('BRAZIL',1372,705,67,20);
   word('PERU',1357,693,42,12,true);word('BRAZIL',1380,729,43,11);
   word('CHILE',1367,742,52,10,true);word('ARGENTINA',1380,743,68,12,true);
   word('URUGUAY',1395,761,29,8);word('BOLIVIA',1394,746,41,11);
   const circle=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()};
   // Sliding door guide dots, amber annular stickers and stars.
   for(const x of [590,1142]){
     for(let y=529;y<1049;y+=19.4)circle(x,y,3.05,'#e7e2ccd7');
     for(let y=529;y<1049;y+=19.4)circle(x,y,2.7,'#786b46aa');
     c.strokeStyle='#c34518';c.lineWidth=8;c.beginPath();c.arc(x,619,12,0,2*pi);c.stroke();
   }
   for(let x=599;x<1144;x+=13.4)circle(x,731,2.3,'#bda268');
   for(let x of [827,903]){
     c.strokeStyle='#d34f12';c.lineWidth=6;c.beginPath();c.arc(x,731,7,0,2*pi);c.stroke();
   }
   for(let j=0;j<13;j++){
     const x=645+(j*157)%447,y=531+(j*77)%171,r=j%3===0?9:5;
     c.beginPath();for(let i=0;i<10;i++){const a=pi*i/5-half;c.lineTo(x+Math.cos(a)*r*(i%2?.35:1),y+Math.sin(a)*r*(i%2?.35:1))}
     c.closePath();c.fillStyle='#ead174';c.fill();
   }
   const planet=(x,y,r,light,dark,lines=false)=>{
     c.save();const grad=c.createRadialGradient(x-r*.44,y-r*.51,1,x,y,r);
     grad.addColorStop(0,light);grad.addColorStop(1,dark);circle(x,y,r,grad);
     c.strokeStyle='#f5f3ebc0';c.lineWidth=1.8;c.stroke();c.clip();
     if(lines)for(let i=-3;i<=3;i++){
       c.strokeStyle=i%2?'#f8dea9ac':'#e5ecfb88';c.lineWidth=3;
       c.beginPath();c.moveTo(x-r,y+i*r*.28);c.quadraticCurveTo(x,y+r*.15+i*r*.28,x+r,y+i*r*.28+r*.07);c.stroke()
     }
     c.restore()
   };
   for(let j=0;j<24;j++){
     const a=j*pi/12;c.beginPath();c.moveTo(682+24*Math.cos(a),660+24*Math.sin(a));
     c.lineTo(682+31*Math.cos(a+.05),660+31*Math.sin(a+.05));c.lineTo(682+24*Math.cos(a+.11),660+24*Math.sin(a+.11));c.closePath();c.fillStyle='#ffe898';c.fill()
   }
   planet(682,660,25,'#ffea91','#e6a946');planet(653,608,8,'#f6e4a4','#a48c61');
   planet(693,589,16,'#f8d68b','#b1852c');planet(731,568,15,'#badc89','#4181b0',true);
   planet(774,582,13,'#e6b674','#a15b3e');planet(919,574,23,'#e7b381','#4189b5',true);
   planet(974,600,16,'#fee38d','#ba8834');planet(1059,569,20,'#60c2ee','#2c78b5');
   planet(1056,645,21,'#5ad0f9','#186694');planet(1076,701,10,'#ebd8ab','#af9473');
   c.strokeStyle='#e5d6a9';c.lineWidth=3;c.beginPath();c.ellipse(974,600,32,6,.24,0,pi*2);c.stroke();
   for(const x of [669,1065]){
     c.fillStyle='#fcf4e9ca';c.fillRect(x,811,30,31);c.strokeStyle='#5f5852';c.lineWidth=2;
     c.beginPath();c.arc(x+15,824,9,0,pi*2);c.moveTo(x+9,817);c.lineTo(x+21,831);c.stroke();
   }
 },{side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.35});
 panel(entrance,vinyl,0,1.023,.003,5.385,1.92);
 for(let x of [-2.68,-.89,.89,2.68]){
   box(entrance,rubber,x,1.422,-.004,.059,2.844,.044);
   box(entrance,metal,x,1.422,0,.047,2.844,.089,.003);
   box(entrance,trim,x-.019,1.422,.045,.005,2.844,.002);
 }
 for(const s of [-1,1]){
   box(entrance,rubber,s*.003,1,0,.006,1.98,.065);
   box(entrance,metal,s*.026,1,0,.038,1.98,.072,.003);
   for(const d of [-1,1]){
     box(entrance,rubber,s*.027,.94,d*.036,.025,.126,.005,.002);
     box(entrance,trim,s*.027,.94,d*.039,.014,.109,.007,.003);
   }
   box(entrance,metal,s*.452,.041,.014,.88,.078,.082,.004);
   box(entrance,metal,s*1.784,.041,0,1.76,.078,.08);
   box(entrance,trim,s*1.34,.081,.029,2.64,.007,.022);
 }
 box(entrance,metal,0,.01,0,5.4,.02,.188);
 for(const z of [-.058,.069])box(entrance,rubber,0,.021,z,5.34,.004,.009);
 for(const y of [2.01,2.48,2.829]){
   const h=y===2.01?.095:.031;
   box(entrance,metal,0,y,0,5.4,h,.095);
   box(entrance,trim,0,y+h*.45,.049,5.39,.005,.003);
 }
 box(entrance,metal,0,2.019,-.08,3.7,.153,.125,.008);
 box(entrance,trim,0,2.085,-.144,3.68,.011,.011);
 for(const side of [-1,1]){
   const z=side===1?.065:-.159;
   box(entrance,trim,0,1.977,z,.244,.048,.055,.02);
   box(entrance,black,0,1.955,z,.132,.015,.027,.006)
 }
 const exit=texture(256,108,(c,w,h)=>{
   c.fillStyle='#147554';c.fillRect(0,0,w,h);c.fillStyle='white';capText(c,'EXIT',15,81,133,54);
   c.strokeStyle='#fff';c.lineWidth=12;c.beginPath();c.moveTo(164,52);c.lineTo(235,52);c.moveTo(207,27);c.lineTo(235,52);c.lineTo(207,77);c.stroke()
 },{emissive:0x111b10});
 panel(entrance,exit,-.574,2.014,-.145,.295,.124,pi);
 // The tiled landing attached to the model fills the first central rectangle.
 for(let j=-2;j<=2;j++)for(let i=0;i<=3;i++){
   if(j===0&&i===0)continue;
   flat(hall,tile,j*5.55,0,.795+i*1.42,5.55,1.42)
 }
 const soffit=texture(1024,512,(c,w,h)=>{
   c.fillStyle='#d2cebb';c.fillRect(0,0,w,h);
   for(let y=1;y<h;y+=6)for(let x=0;x<w;x+=6){
     c.fillStyle='#b6b2a1';c.fillRect(x,y,4,4);c.fillStyle='#67665b';c.fillRect(x,y,3,3)
   }
   const g=c.createRadialGradient(w/2,220,30,w/2,220,500);
   g.addColorStop(0,'#fffce398');g.addColorStop(1,'#29231a48');c.fillStyle=g;c.fillRect(0,0,w,h)
 });
 box(hall,0xcdc8b6,0,2.946,2.859,24,.188,5.6);
 const lamp=new T.MeshBasicMaterial({color:0xfff7d4});
 for(const j of [-1,0,1])for(let k=0;k<2;k++){
   const x=j*5.55,z=1.467+k*2.76;
   panel(hall,soffit,x,2.849,z,5.55,2.76).rotation.x=half;
   box(hall,metal,x,2.842,z-0.345,.718,.04,.72);
   box(hall,white,x,2.818,z-.345,.66,.026,.675);
   box(hall,lamp,x,2.801,z-.345,.602,.025,.62,.009);
 }
 const wallFinish=texture(512,512,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9a398');g.addColorStop(.41,'#c6c2b5');g.addColorStop(.94,'#c1bbaa');g.addColorStop(1,'#968e7d');c.fillStyle=g;c.fillRect(0,0,w,h);
   let seed=12;
   const f=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
   for(let j=0;j<19000;j++){c.fillStyle=j%2?'#47392133':'#fefce84f';c.fillRect(f()*w,f()*h,1.1,1.1)}
 });
 for(const s of [-1,1]){
   box(hall,0xb5b1a1,s*7.7,1.428,.092,10,2.856,.014);
   for(let k=0;k<3;k++)panel(hall,wallFinish,s*(4.15+2.9*k),1.421,.102,2.9,2.84);
   box(hall,0x756d5f,s*6.7,.06,.114,8,.12,.04);
   box(hall,metal,s*2.701,1.415,.073,.024,2.83,.065);
 }
 box(hall,0xbebbaa,0,1.47,5.68,26,2.94,.13);
 box(hall,0x80796c,0,.057,5.598,24,.114,.057);
 for(let x=-10;x<=10;x+=1.25)box(hall,0xb0ab9f,x,1.48,5.61,.009,2.81,.013);
 // Corridor umbrella rack, return tray and three curved handles.
 const rack=group('Umbrella stand',-2.315,0,.366,0,hall),iron=0x202426;
 shade(rack,0,0,1.43,.83);
 for(const s of [-1,1]){
   for(const d of [-1,1])box(rack,iron,s*.415,.268,d*.157,.022,.499,.022);
   for(const y of [.069,.49])box(rack,iron,0,y,s*.157,.856,.028,.024);
 }
 box(rack,iron,0,.064,0,.841,.018,.314);
 box(rack,0x5b6061,0,.08,0,.799,.013,.269);
 for(let i=-5;i<=5;i++)box(rack,iron,i*.082,.493,0,.013,.017,.309);
 box(rack,iron,0,.493,0,.838,.017,.013);
 for(const [i,x] of [-.316,-.15,.036].entries()){
   const g=group('Folded umbrella',x,.073,i===1?.076:-.069,0,rack);
   g.rotation.z=.082+.09*i;
   const canvas=[0x172129,0x202332,0x29363f][i];
   cyl(g,iron,0,.391,0,.008,.774);
   for(let d=0;d<7;d++){
     const a=d*2*pi/7;
     rod(g,canvas,[0,.14,0],[Math.cos(a)*.042,.621,Math.sin(a)*.042],.02)
   }
   cyl(g,iron,0,.394,0,.044,.031);
   for(let j=0;j<8;j++){
     const pt=t=>[.037*Math.cos(t)-.037,.775+.037*Math.sin(t),0];
     rod(g,iron,pt(j*pi/8),pt((j+1)*pi/8),.01)
   }
 }
 const fire=group('Fire extinguisher',2.654,0,.303,0,hall);
 shade(fire,0,0,.55,.5);
 cyl(fire,0x5c2528,0,.025,0,.094,.05);
 cyl(fire,0xb51e1c,0,.205,0,.075,.35);
 sphere(fire,0xb51e1c,0,.376,0,.074).scale.y=.049;
 cyl(fire,0xe5ded2,0,.212,0,.076,.125);cyl(fire,metal,0,.435,0,.025,.045);
 box(fire,iron,.021,.465,0,.154,.021,.034);
 box(fire,0xc73025,.032,.481,0,.136,.012,.032).rotation.z=.17;
 rod(fire,iron,[-.101,.101,0],[-.109,.391,0],.011);rod(fire,iron,[-.109,.391,0],[-.035,.454,0],.011);
 const caution=texture(96,256,(c,w,h)=>{
   c.fillStyle='#b51c26';c.fillRect(0,0,w,h);c.fillStyle='white';c.font='bold 64px sans-serif';c.textAlign='center';
   ['消','火','器'].forEach((s,i)=>c.fillText(s,48,70+i*79))
 });
 panel(hall,caution,2.788,1.414,.105,.124,.331);
 const display=group('Periodical rack',2.934,0,.648,-.8,hall);
 shade(display,0,0,.886,.85);
 for(const s of [-1,1]){
   rod(display,trim,[s*.282,.066,.206],[s*.282,1.574,-.091],.016);
   rod(display,trim,[s*.282,.066,-.226],[s*.282,1.516,-.09],.015);
   for(const d of [-1,1]){cyl(display,iron,s*.28,.039,d*.213,.036,.033).rotation.z=half}
 }
 const covers=[0x2e8193,0xf2e6bb,0xc69652,0xa24636,0x897885,0x384865];
 for(let j=0;j<5;j++){
   const shelf=group('Magazine rack shelf',0,.13+j*.294,.137-j*.048,0,display);
   shelf.rotation.x=-.131;
   box(shelf,white,0,.008,0,.579,.02,.151);
   box(shelf,silver,0,.148,-.067,.572,.268,.014);
   for(let k=0;k<3;k++){
     const x=(k-1)*.181;
     box(shelf,covers[(j*3+k)%6],x,.132,.001,.16,.229,.043);
     box(shelf,white,x,.207,.024,.141,.035,.004);
     box(shelf,covers[(j+k+2)%6],x,.117,.024,.116,.081,.004)
   }
   box(shelf,trim,0,.077,.073,.586,.018,.016)
 }
 const poster=group('Corridor bulletin stand',3.03,0,1.456,-1.07,hall);
 for(let s of [-1,1]){
   rod(poster,silver,[s*.35,.03,.235],[s*.35,1.666,-.078]);
   rod(poster,silver,[s*.35,.03,-.252],[s*.35,1.19,-.052]);
 }
 box(poster,metal,0,1.147,.02,.79,1.061,.049).rotation.x=-.177;
 box(poster,white,0,1.147,.048,.759,1.03,.026).rotation.x=-.177;
 const sheet=texture(512,664,(c,w,h)=>{
   c.fillStyle='#fafafa';c.fillRect(0,0,w,h);c.fillStyle='#226a76';capText(c,'GCL',30,98,155,66);
   c.fillStyle='#c63f31';capText(c,'Check!',209,98,153,56);
   c.fillStyle='#d5ebe6';c.fillRect(28,138,451,187);
   for(let j=0;j<3;j++){
     c.fillStyle=['#0d8694','#d88655','#747ca0'][j];c.fillRect(29,366+j*99,82,75);
     for(let k=0;k<4;k++){c.fillStyle=k?'#afb7bf':'#627483';c.fillRect(129,372+j*99+k*17,k===3?218:338,k?5:10)}
   }
 });
 panel(poster,sheet,0,1.147,.071,.719,.991).rotation.x=-.177;
 return {hall,entrance}
}
