import plan from './footprint.json';
// Small fixed furnishings and an unoccupied activity setup.
export function accessories({T,group,box,cyl,sphere,rod,panel,flat,mesh,texture,shade,pi,half,white,black,silver,navy,red,blue,lime,teal,birch,rand,tech,sideDesk,rack,water,printer,bookcase,end,front,bench,pin,map}){
 const wine=0x7c2936,dark=0x14191c;
 const chrome=new T.MeshStandardMaterial({color:0xb5bdbe,roughness:.31,metalness:.3});
 const acrylic=new T.MeshStandardMaterial({color:0xdcfafa,transparent:true,depthWrite:false,opacity:.26,roughness:.27});
 const ink=0x3c3e3e;
 const frames=(g,x,y,z,r,mat=chrome,t=.003)=>{
   mesh(g,new T.TorusGeometry(r,t,5,40),mat,x,y,z)
 };
 // Ring-bound globe and board box.
 const axis=group('Globe mount',-.36,2.099,0,0,bookcase);
 axis.rotation.z=-.34;frames(axis,0,0,0,.191,0x80502b,.008);
 cyl(axis,chrome,0,0,0,.006,.39);cyl(bookcase,dark,-.36,1.926,0,.116,.023);
 box(bookcase,0xa57846,.373,2.11,.003,.483,.033,.308);
 box(bookcase,0xd1af81,.37,2.004,.151,.055,.183,.007);
 for(let j=0;j<2;j++)box(bookcase,j?wine:navy,.017,1.941+j*.034,.076,.19,.033,.226);
 // Woven baskets with front inset handles and rolled rims.
 const wicker=texture(640,186,(c,w,h)=>{
  c.fillStyle='#91633e';c.fillRect(0,0,w,h);
  for(let y=0;y<20;y++)for(let x=-1;x<36;x++){
   c.fillStyle='hsl(32,35%,'+(43+rand()*10)+'%)';c.fillRect((x+.5*(y%2))*19,y*9.3,17.7,8);
   c.fillStyle='#f9d6a532';c.fillRect((x+.5*(y%2))*19,y*9.3,17.7,1.6)
  }
 });
 for(let i=0;i<4;i++){
  const h=.256+.387*i;
  box(rack,0x764624,0,h+.105,0,.764,.026,.369,.009);
  box(rack,0x563e28,0,h+.118,0,.724,.003,.325,.002);
  for(let k of [-1,1]){
   panel(rack,wicker,0,h,.181*k,.727,.178,k<0?pi:0);
   box(rack,0x704827,0,h+.032,.183*k,.18,.047,.005,.002);
   box(rack,0x2e221c,0,h+.033,.187*k,.157,.035,.003,.001);
   panel(rack,wicker,.377*k,h,0,.324,.177,k*half);
   for(let x of [-.46,.46])cyl(rack,ink,x,h-.12,k*.181,.02,.043)
  }
 }
 // Compact floor fan by the literature stand. The grille can be seen from both sides.
 const fan=group('Standing fan',-2.676,0,1.188,.52);
 shade(fan,0,0,.76,.72);cyl(fan,white,0,.047,0,.194,.055);
 cyl(fan,silver,0,.3,0,.024,.494);cyl(fan,white,0,.211,0,.035,.298);
 cyl(fan,0xe4e3e0,0,.512,0,.023,.196);
 const head=group('Fan grille',0,.644,0,0,fan);head.rotation.x=-.2;
 cyl(head,0xd1d0cc,0,0,-.071,.071,.13).rotation.x=half;
 for(let j=0;j<5;j++){
  const blade=group('Blade',0,0,0,0,head);blade.rotation.z=pi*2*j/5;
  const b=sphere(blade,0xcdcdca,.079,.023,0,1);b.scale.set(.079,.04,.011);b.rotation.z=-.24
 }
 for(let k of [-1,1]){
  for(let r of [.051,.089,.126,.175])frames(head,0,0,k*.049,r,white,.0024);
  for(let j=0;j<21;j++){
   let a=pi*2*j/21;
   rod(head,0xe6e2d7,[0,0,.055*k],[.173*Math.cos(a),.173*Math.sin(a),.044*k],.0019)
  }
 }
 cyl(head,white,0,0,.055,.038,.025).rotation.x=half;
 // Wall-mounted power and switch plates, TV cart and compact sound equipment.
 for(let x of [-2.649,-.659,1.324]){
   box(end,0xefede7,x,.211,.024,.093,.128,.018,.008);
   for(let i of [-1,1])for(let k of [-1,1])box(end,ink,x+i*.011,.21+k*.026,.034,.005,.019,.005)
 }
 box(tech,0x0b141e,0,1.329,.051,1.314,.748,.009);
 box(tech,0x89b369,.608,.944,.057,.012,.006,.004);
 box(tech,dark,.026,.25,.01,.57,.266,.352,.014);
 cyl(tech,silver,0,.302,.193,.151,.034).rotation.x=half;
 cyl(tech,0x373639,0,.302,.218,.121,.034).rotation.x=half;
 cyl(tech,0x565656,0,.302,.237,.083,.016).rotation.x=half;
 frames(tech,0,.302,.249,.1,0x9a9b96);
 for(let s of [-1,1])for(let k of [-1,1])sphere(tech,0x242528,s*.352,.039,k*.196,.035);
 const panelBox=group('Electronics cabinet',5.963,0,1.514,-half);
 box(panelBox,0x242629,0,.825,0,.515,1.65,.348,.015);
 box(panelBox,0x1a1c1e,0,.768,.167,.517,.036,.025);
 box(panelBox,0x44474a,-.156,.953,.179,.022,.201,.023);
 const electrical=group('Entrance power',-plan.entranceX-1.15,0,0,0,front);
 box(electrical,0xe4e4df,-1.651,2.205,.083,.242,.437,.16,.009);
 box(electrical,0xc4c8c5,-1.652,2.218,.165,.21,.396,.013);
 rod(electrical,0xd4d3ce,[-1.594,1.357,.102],[-1.594,2.845,.102],.022);
 box(electrical,0xcccfc9,-1.59,1.379,.088,.156,.164,.083,.008);
 for(let j=0;j<3;j++)box(electrical,white,-1.592,1.334+j*.046,.132,.099,.039,.011);
 // Jug, spigots, cup holder and drip tray.
 for(let i=0;i<4;i++)cyl(water,0x4396b9,0,.981+i*.071,0,.158,.019);
 cyl(water,0x77bbd6,0,1.258,0,.147,.018);
 box(water,0x787f82,0,.636,-.193,.209,.191,.009);
 for(let s of [-1,1]){
  box(water,s<0?red:blue,s*.052,.715,-.21,.045,.033,.05,.006);
  cyl(water,white,s*.052,.687,-.222,.012,.043)
 }
 box(water,0xe3e4de,0,.534,-.209,.238,.027,.127,.008);
 cyl(water,white,-.203,.715,-.04,.052,.372);
 box(printer,0xa4a8a8,0,.848,-.196,.527,.012,.017);
 box(printer,0xe3e7e5,0,.863,-.248,.37,.017,.128);
 box(printer,0x2a3339,-.147,.994,-.213,.146,.059,.038,.009);
 box(printer,0x6fbac7,-.147,.994,-.233,.11,.041,.005);
 for(let i=0;i<7;i++)box(printer,0x646c70,.154+i*.013,.78,-.196,.006,.056,.004);
 for(let i=0;i<4;i++)box(printer,i%2?0x404852:0xe9e7db,.073,1.099+i*.009,-.04,.219,.009,.269).rotation.y=.115;
 // Pushpins, postcards and announcements, with landscape motifs only.
 const notice=texture(768,704,(c,w,h)=>{
   c.fillStyle='#ad7b53';c.fillRect(0,0,w,h);
   for(let i=0;i<50000;i++){c.fillStyle=rand()>.44?'#62391d38':'#e3c47f44';c.fillRect(rand()*w,rand()*h,rand()*4,2)}
   for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    if(rand()>.895||i===0&&(j===1||j===2))continue;
    c.save();c.translate(67+i*124+rand()*11,63+j*112);c.rotate((rand()-.5)*.24);
    c.shadowColor='#301e1875';c.shadowBlur=3;c.shadowOffsetY=4;c.fillStyle='#f4efe6';c.fillRect(-51,-39,102,78);c.shadowColor='transparent';
    c.fillStyle=['#8ab2be','#657ca0','#b5bdac','#daae78','#7093b7'][Math.floor(rand()*5)];c.fillRect(-46,-34,92,54);
    c.fillStyle='#ffe3b6';c.beginPath();c.arc(rand()*60-30,-22,8,0,2*pi);c.fill();
    c.fillStyle=['#476f61','#536872','#726448','#854e52'][j%4];
    c.beginPath();c.moveTo(-46,20);for(let k=0;k<7;k++)c.lineTo(-46+k*15,12-rand()*30);c.lineTo(46,20);c.fill();
    c.fillStyle='#9f998c';c.fillRect(-41,25,64,4);
    c.fillStyle=j%2?'#ae2927':'#2c5d8f';c.beginPath();c.arc(0,-33,5,0,2*pi);c.fill();c.restore()
   }
   c.fillStyle='#faf8f0';c.fillRect(20,142,133,173);c.fillStyle='#225974';c.font='bold 18px Arial';c.fillText('LOUNGE',30,166);
   for(let i=0;i<14;i++){c.fillStyle='#81817d';c.fillRect(32,184+i*8,62+rand()*38,2)}
 });
 panel(pin,notice,0,0,.037,1.103,1.043);
 // A small drinks station on the dark side table from the reverse angle.
 const napkins=group('Drinks and tissues',plan.sideWidth/2-.37,.75,.086,-.075,sideDesk);
 const labelColors=[0xbc2138,0x19774d,0xe69534,0xe3dcce,0x507e82,0xc7709b];
 const drinks=[0x31181c,0x764920,0xe9a82b,0x966040,0xd3b997,0xcb7497];
 for(let j=0;j<6;j++){
  const g=group('Drink bottle',(j%3-1)*.183,0,Math.floor(j/3)*.167,0,napkins);
  const r=j<2?.053:.047,h=.213+rand()*.067;
  cyl(g,acrylic,0,h*.44,0,r+.002,h*.88);
  cyl(g,drinks[j],0,h*.446,0,r,h*.872);
  mesh(g,new T.CylinderGeometry(.017,r,.051,18),acrylic,0,h*.868+.025,0);
  mesh(g,new T.CylinderGeometry(.014,r*.932,.038,18),drinks[j],0,h*.868+.013,0);
  cyl(g,0xb7b7aa,0,h*.868+.044,0,.016,.023);
  cyl(g,j===0?red:white,0,h*.868+.061,0,.019,.023);
  cyl(g,labelColors[j],0,.146,0,r+.004,.09);
  for(let y of [.109,.174])cyl(g,0xe9eaec,0,y,0,r+.0046,.006);
  for(let i=0;i<4;i++)cyl(g,acrylic,0,.024+.018*i,0,r+.0029,.005)
 }
 for(let i=0;i<5;i++)mesh(napkins,new T.CylinderGeometry(.038,.026,.097,16),white,-.308,.049+.009*i,.022);
 box(napkins,navy,-.534,.019,.133,.301,.036,.23,.005);
 box(napkins,0xe9eee5,-.549,.08,.143,.227,.089,.123,.004);
 box(napkins,teal,-.549,.067,.143,.23,.026,.124);
 for(let i=0;i<2;i++)box(napkins,white,-.549,.149,.143,.14,.064,.004).rotation.x=i?.33:-.32;
 box(sideDesk,0xf5f4e9,-.102,.759,.115,.222,.009,.294).rotation.y=-.13;
 for(let x of [-1.707,-.855,0,.855,1.707])box(bench,0x699c29,x,.616,-.16,.007,.421,.008);
}
