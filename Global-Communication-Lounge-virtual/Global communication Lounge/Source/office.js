import plan from './footprint.json';
// Positions in this local frame follow the head-on reference of the work area.
// +u goes toward the windows, +v into the room. No photographed data is used.
export function buildOffice({T,group,box,cyl,rod,sphere,panel,flat,texture,shade,white,silver,black,teal,blue,navy,orange,red,half,pi}) {
  const office=group('Workstations and storage',plan.westX+.04,0,0,half);
  const part=(name,u,v,y=0,angle=0,parent=office)=>group(name,u,y,v,angle,parent);
  const enamel=0xe5e6e0, rim=0xb3b9b7, warm=0xdcdad1, cool=0xd0d6d8;
  const dark=0x242932, inset=0x666e72, ink=0x38404c;
  const chrome=new T.MeshStandardMaterial({color:0xb9c4c6,metalness:.34,roughness:.3});
  const paper=texture(192,256,(c,w,h)=>{
    c.fillStyle='#fdfbf4';c.fillRect(0,0,w,h);
    c.fillStyle='#608284';c.fillRect(11,15,116,8);
    for(let i=0;i<20;i++){
      c.fillStyle=i%7===0?'#94b7b7':'#c9c6bd';
      c.fillRect(12,40+i*10,128+(i*17)%42,i%7===0?6:3);
    }
  });
  const calendar=texture(384,552,(c,w,h)=>{
    c.fillStyle='#fefcf9';c.fillRect(0,0,w,h);
    const days=['S','M','T','W','T','F','S'];
    for(let k=0;k<3;k++){
      let y=184*k;
      c.fillStyle='#bd6d5c';c.fillRect(9,y+6,366,3);
      c.font='bold 16px Arial';c.fillStyle='#44494b';
      c.fillText(['APRIL','MAY','JUNE'][k],15,y+27);
      c.font='12px Arial';
      for(let j=0;j<7;j++){
        const x=31+j*52;
        c.fillStyle=j===0?'#b65349':j===6?'#467797':'#56595d';
        c.fillText(days[j],x,y+48);
        for(let i=0;i<5;i++){
          const n=j+i*7+1-[1,3,0][k];
          if(n>0&&n<=[30,31,30][k])c.fillText(String(n),x-2,y+69+i*24);
        }
      }
    }
  });
  const round=(g,m,x,y,z,r,h=.007)=>{const o=cyl(g,m,x,y,z,r,h);o.rotation.x=half;return o};
  const post=(g,x,y,z,w=.202,h=.269,m=paper)=>{
    panel(g,m,x,y,z,w,h);round(g,navy,x,y+h*.463,z+.005,.013);
  };
  const wire=(g,m,points,r=.006)=>{
    const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    const tube=new T.Mesh(new T.TubeGeometry(curve,20,r,6,false),new T.MeshStandardMaterial({color:m,roughness:.68}));
    g.add(tube);
  };
  function cabinet(g,w,h,d) {
    shade(g,0,d*.5,w*1.65,d*2);
    box(g,inset,0,.052,d*.48,w-.055,.103,d-.04);
    box(g,rim,0,(h+.083)/2,d*.5,w,h-.083,d,.012);
    box(g,enamel,0,h-.012,d*.51,w+.004,.023,d+.008,.005);
  }
  function door(g,x,y,z,w,h,side=1) {
    box(g,enamel,x,y,z,w,h,.026,.006);
    const px=x+side*(w/2-.048);
    box(g,inset,px,y-.018,z+.015,.027,.107,.009,.004);
    box(g,silver,px,y-.018,z+.022,.013,.083,.009,.002);
    round(g,dark,px,y+.078,z+.015,.009);
  }
  // Tall steel units, open column of supplies and short return with calendar.
  const lockers=part('Three ventilated lockers',-.927,.024);
  cabinet(lockers,.947,1.84,.48);
  for(let j=-1;j<2;j++){
    const u=j*.313;
    door(lockers,u,.958,.492,.308,1.736);
    box(lockers,rim,u,1.699,.508,.108,.036,.004);
    box(lockers,white,u,1.699,.511,.094,.021,.003);
    for(const y of [.145,1.561])for(let i=0;i<4;i++)
      box(lockers,0x99a4a6,u,y+i*.012,.507,.126,.004,.003);
  }
  post(lockers,-.308,1.344,.511);
  round(lockers,black,.027,1.546,.518,.023);
  wire(lockers,0xccac42,[[.103,.92,.521],[.117,.82,.543],[.123,.788,.533]],.004);
  sphere(lockers,0xe3bd39,.123,.787,.531,.025);
  const files=part('Half-open supply cupboard',.625,.027);
  cabinet(files,.916,1.979,.435);
  door(files,-.226,1.029,.448,.452,1.872);
  door(files,.226,.511,.448,.444,.841,-1);
  post(files,-.219,1.6,.469,.26,.347);
  box(files,0x798280,.225,1.444,.444,.433,1.016,.022);
  for(let i=0;i<4;i++){
    const y=.952+i*.33;
    box(files,enamel,.222,y,.493,.45,.023,.107);
    if(i===3)continue;
    if(i===1){
      for(let j=0;j<6;j++){
        let x=.069+j*.059,h=.231+(j%3)*.023;
        box(files,[ink,white,navy,warm,0x718a82,red][j],x,y+.012+h/2,.509,.053,h,.106);
        box(files,white,x,y+.145,.564,.031,.093,.003);
        round(files,dark,x,y+.051,.565,.009);
      }
    }else{
      box(files,i?0xae9167:cool,.233,y+.094,.498,.356,.166,.128,.006);
      box(files,white,.231,y+.107,.565,.102,.048,.006);
      box(files,warm,.226,y+.196,.507,.33,.036,.115,.004);
    }
  }
  const diary=part('White sliding cabinet with calendar',1.637,.014);
  cabinet(diary,1.035,1.922,.418);
  for(const i of [0,1])for(const j of [0,1]){
    const x=i?.255:-.255,y=.54+j*.906,z=.438+i*.019;
    box(diary,enamel,x,y,z,.511,.891,.022,.004);
    box(diary,silver,(i?1:-1)*.477,y-.238,z+.015,.018,.148,.01,.004);
  }
  post(diary,.037,1.449,.476,.403,.58,calendar);
  post(diary,.092,.719,.476,.198,.264);
  for(let i=0;i<4;i++)round(diary,[navy,0xcc8e54,red,0x70a696][i],-.265+i*.058,.844,.465,.02);
  // Printer, paper feed and drawers between the two tall units.
  const printer=part('Utility printer and paper drawers',-.146,.051);
  cabinet(printer,.58,.803,.432);
  for(let i=0;i<3;i++){
    box(printer,enamel,0,.206+i*.236,.446,.558,.229,.025,.004);
    box(printer,inset,0,.259+i*.236,.46,.147,.022,.007);
  }
  box(printer,dark,0,.913,.245,.472,.207,.328,.017);
  box(printer,cool,0,1.017,.231,.477,.046,.361,.012);
  box(printer,white,0,1.05,.221,.393,.025,.316,.01);
  box(printer,ink,-.078,.934,.409,.259,.057,.026,.004);
  box(printer,0x86bbc5,-.121,.933,.425,.101,.04,.006);
  box(printer,dark,0,.847,.486,.32,.014,.158);
  box(printer,white,0,.856,.46,.209,.005,.165);
  // Folded tabletops and slim aluminium rails in the recess.
  for(let i=0;i<3;i++){
    const folded=part('Folded panel '+(i+1),-1.631+i*.075,.348,.837,-.08);
    folded.rotation.z=-.023;
    box(folded,i===0?warm:rim,0,0,0,.052,1.665,.61,.011);
    box(folded,chrome,0,0,.304,.05,1.66,.019,.004);
    for(const x of [-.02,.02])box(folded,enamel,x,0,.015,.03,1.562,.545);
    for(const z of [-.248,.241])box(folded,dark,0,-.82,z,.059,.025,.073);
  }
  const fire=part('Fire extinguisher',-plan.extinguisherZ,plan.returnDepth+plan.nibProjection+.166);
  const scarlet=0xb52d25;
  cyl(fire,black,0,.019,0,.126,.037);
  cyl(fire,scarlet,0,.252,0,.091,.437);
  sphere(fire,scarlet,0,.469,0,.09).scale.y=.062;
  cyl(fire,chrome,0,.535,0,.032,.063);
  box(fire,black,.035,.562,0,.183,.021,.032,.009);
  box(fire,scarlet,.043,.587,0,.195,.018,.036,.005).rotation.z=.123;
  round(fire,white,-.021,.54,.045,.031);
  wire(fire,black,[[-.029,.534,0],[-.125,.475,0],[-.122,.229,0]],.014);
  box(fire,white,0,.316,.091,.121,.149,.009);
  box(fire,red,0,.361,.098,.107,.036,.004);
  const firePanel=texture(352,192,(c,w,h)=>{
    c.fillStyle='#ad231d';c.fillRect(0,0,w,h);c.fillStyle='white';c.fillRect(3,80,w-6,h-83);
    c.font='bold 39px Arial';c.textAlign='center';c.fillText('FIRE',w/2,55);
    c.fillStyle='#95201f';c.font='bold 35px Arial';c.fillText('EXTINGUISHER',w/2,127);
    c.fillRect(119,148,114,6);
  });
  box(fire,white,0,.792,-.198,.257,.152,.012);
  panel(fire,firePanel,0,.792,-.189,.25,.145);
  box(fire,chrome,0,.389,-.199,.016,.782,.017);
  shade(fire,0,0,.54,.507);

  function pedestal(g,x,z) {
    box(g,inset,x,.054,z,.341,.069,.525);
    box(g,rim,x,.387,z,.385,.614,.57,.009);
    for(const [y,h] of [[.22,.259],[.435,.154],[.596,.155]]){
      box(g,enamel,x,y,z-.286,.371,h,.024,.005);
      box(g,inset,x,y+h/2-.038,z-.302,.201,.026,.008,.002);
    }
  }
  function worktop(g,width,drawers){
    const side=width/2-.037;
    box(g,warm,0,.72,0,width,.053,.722,.012);
    box(g,white,0,.749,0,width-.005,.011,.718,.005);
    box(g,cool,0,.443,.31,width-.071,.493,.036,.008);
    for(const s of [-1,1]){
      const u=side*s;
      box(g,enamel,u,.366,0,.047,.666,.649,.009);
      for(const j of [-1,1])cyl(g,inset,u,.024,j*.233,.022,.049);
    }
    if(drawers)pedestal(g,side-.235,.017);
    shade(g,0,0,width*1.41,1.42);
  }
  function swivel(u,v,a){
    const g=part('Swivel desk chair',u,v,0,a);
    for(let i=0;i<5;i++){
      const x=Math.sin(i*2*pi/5)*.302,z=Math.cos(i*2*pi/5)*.302;
      rod(g,dark,[0,.138,0],[x,.074,z],.019);
      round(g,dark,x,.043,z,.041,.049);
    }
    cyl(g,dark,0,.202,0,.051,.219);
    cyl(g,chrome,0,.343,0,.034,.144);
    box(g,ink,0,.443,0,.492,.106,.461,.046);
    box(g,dark,0,.634,-.229,.092,.436,.038,.013).rotation.x=-.099;
    box(g,ink,0,.756,-.237,.452,.392,.097,.047).rotation.x=-.105;
    for(const s of [-1,1]){
      cyl(g,dark,s*.228,.546,.018,.018,.195);
      box(g,dark,s*.236,.637,.005,.051,.034,.26,.015);
    }
    shade(g,0,0,1.04,1.04);
  }
  const desk=part('Front counter',-.094,1.933);
  worktop(desk,1.492,false);
  swivel(-.463,1.14,-.074);swivel(.308,1.132,.115);
  const keyboard=texture(384,112,(c,w,h)=>{
    c.fillStyle='#232932';c.fillRect(0,0,w,h);
    for(let i=0;i<18;i++)for(let j=0;j<5;j++){
      c.fillStyle='#525760';c.fillRect(6+20.7*i,6+20.4*j,18,17);
      c.fillStyle='#999ea6';c.fillRect(9+20.7*i,10+20.4*j,3,2);
    }
  });
  const display=texture(512,288,(c,w,h)=>{
    const bg=c.createLinearGradient(w,0,0,h);
    bg.addColorStop(0,'#394350');bg.addColorStop(.69,'#141c24');bg.addColorStop(1,'#10151d');
    c.fillStyle=bg;c.fillRect(0,0,w,h);
    c.fillStyle='#b4d0db13';c.beginPath();c.moveTo(w,0);c.lineTo(w,h);c.lineTo(w*.58,h);c.fill();
  },{roughness:.37});
  for(const [i,w] of [[-1,.439],[1,.541]]){
    const x=i*.333;
    const screen=part('Desktop monitor',x,.051,.755,i*.095,desk);
    box(screen,dark,0,.012,0,.269,.024,.182,.011);
    box(screen,black,0,.14,0,.058,.254,.046,.007);
    box(screen,dark,0,.312,0,w,w*.61,.048,.018);
    panel(screen,display,0,.312,-.026,w-.024,w*.61-.026,pi);
    box(screen,ink,0,.306,.037,w*.58,w*.352,.057,.012);
    box(screen,dark,0,.235,.074,.08,.133,.029,.008);
    for(let j=-4;j<=4;j++)box(screen,inset,j*.023,.364,.067,.013,.022,.004);
    box(screen,0x91aa9a,-w*.43,.322,.026,.021,.026,.005);
    wire(screen,dark,[[.039,.268,.069],[.107,.176,.102],[.091,.021,.066],[i*.18,.006,.129]]);
    box(screen,ink,-.016,.011,-.251,.369,.022,.126,.006);
    flat(screen,keyboard,-.016,.023,-.251,.36,.122);
    const mouse=sphere(screen,dark,-.247,.016,-.221,.034);mouse.scale.set(.033,.025,.056);
    wire(screen,black,[[-.25,.021,-.165],[-.222,.007,-.062],[-.155,.005,.02],[-.102,.009,.08]],.003);
  }
  wire(desk,ink,[[-.209,.769,.143],[-.254,.784,.343],[-.358,.758,.377],[-.388,.468,.376],[-.492,.114,.369],[-.628,.041,.077]],.005);
  box(desk,white,-.572,.278,.334,.155,.07,.026,.009);
  for(let i=0;i<3;i++){
    const u=-.622+i*.047;
    box(desk,inset,u-.006,.278,.348,.004,.014,.005);
    box(desk,inset,u+.006,.278,.348,.004,.014,.005);
  }
  const side=part('Utility return',1.212,1.541);
  worktop(side,1.068,true);
  // Small drawer tower, loose folders, pen pot, paper tray and office supplies.
  box(side,enamel,.203,.954,.083,.393,.399,.313,.014);
  for(let i=0;i<5;i++){
    const y=.799+i*.078;
    box(side,0xc4cfce,.201,y,.243,.361,.063,.026,.004);
    box(side,white,.201,y,.259,.127,.031,.006);
  }
  box(side,navy,.203,1.171,.07,.276,.036,.204,.003).rotation.y=-.125;
  box(side,white,.211,1.202,.073,.244,.03,.196).rotation.y=.04;
  for(let i=0;i<3;i++){
    const tray=part('Document tray',-.257,.058,.759+i*.055,0,side);
    box(tray,ink,0,.005,0,.307,.009,.243);
    for(const s of [-1,1])box(tray,ink,s*.149,.027,0,.008,.054,.24);
    box(tray,i===1?0xf3dfa6:white,0,.023,.005,.278,.027,.218);
  }
  cyl(side,0x4f7f80,.001,.809,-.164,.045,.109);
  for(let i=0;i<6;i++)rod(side,[ink,blue,black,red,orange,navy][i],[0,.776,-.161],[.061*Math.sin(i),.927+.008*(i%3),-.166+.049*Math.cos(i)],.006);
  box(desk,0xe7dec1,-.624,.799,.198,.176,.088,.125,.008);
  box(desk,white,-.624,.854,.198,.092,.043,.009).rotation.z=-.174;
  const notepad=part('Counter forms',.482,.24,.756,-.093,desk);
  box(notepad,navy,0,.004,0,.188,.008,.192,.003);
  flat(notepad,paper,0,.009,0,.154,.181);
  return office;
}
