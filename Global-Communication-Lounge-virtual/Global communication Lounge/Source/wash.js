import plan from './footprint.json';
import {Reflector} from 'three/addons/objects/Reflector.js';

// The basin sits against a short return just inside the glass entrance.
// In this frame +u follows the wall and +v points out into the room.
export function washArea({T,room,scene,group,box,cyl,rod,sphere,panel,flat,texture,shade,teal,mint,white,black,half,pi,mesh,rand},left,outline) {
 const faceX=plan.westX+plan.returnDepth, endZ=plan.depth/2;
 const frame=group('Wash station and divider',faceX,0,plan.washZ,half);
 const mineral=0xf2f4f1, gasket=0x384244, dark=0x384446;
 const steel=new T.MeshStandardMaterial({color:0xc1c7ca,roughness:.4,metalness:.29});
 const porcelain=new T.MeshStandardMaterial({color:0xfaf9f5,roughness:.17,side:T.DoubleSide});
 const metal=new T.MeshStandardMaterial({color:0xd6dcdf,metalness:.84,roughness:.13});
 metal.name='Polished faucet';
 const wallShade=0x34696a;
 // Separate the fixed wall from the screen. Its footprint remains in plan view.
 const stub=group('Wall return in cutaway',plan.westX,0,0,half,scene);
 // Continue the edge behind the workstations even with the west wall cut away.
 const run=plan.returnStart+endZ;
 box(stub,teal,endZ-run/2,.121,-.067,run,.242,.134);
 box(stub,mint,endZ-run/2,.245,-.067,run,.014,.134);
 function returnWall(u,v,width,depth){
   const cutHeight=v>plan.returnDepth?1.085:.94;
   box(stub,teal,u,cutHeight/2,v,width,cutHeight,depth);
   box(stub,mint,u,cutHeight,v,width,.018,depth);
   box(left,teal,u,1.425,v,width,2.85,depth);
   box(left,mint,u,2.854,v,width,.012,depth);
   box(left,wallShade,u,.054,v,width+.006,.108,depth+.019);
   box(outline,0x156768,plan.westX+v,.024,-u,depth,.047,width)
 }
 const join=endZ-plan.nibSpan;
 returnWall(-(join+plan.returnStart)/2,plan.returnDepth/2,join-plan.returnStart,plan.returnDepth);
 // Countertop cutout with an inner bevel. The bowl is a physical concave mesh.
 const width=plan.washWidth,depth=plan.washDepth,top=.849,centre=.322;
 const contour=(rx,rz,n=4)=>{
  const points=[],exp=2/n;
  for(let k=0;k<80;k++){
    const a=k*pi/40,x=Math.cos(a),z=Math.sin(a);
    points.push([rx*Math.sign(x)*Math.pow(Math.abs(x),exp),rz*Math.sign(z)*Math.pow(Math.abs(z),exp)])
  }
  return points
 };
 const shape=new T.Shape();
 shape.moveTo(-width/2,0);shape.lineTo(width/2,0);shape.lineTo(width/2,-depth);
 shape.lineTo(-width/2,-depth);shape.closePath();
 const cut=new T.Path();
 contour(.302,.188).forEach(([x,z],i)=>i?cut.lineTo(x,-centre-z):cut.moveTo(x,-centre-z));
 cut.closePath();shape.holes.push(cut);
 const counter=mesh(frame,new T.ExtrudeGeometry(shape,{depth:.068,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:3}),porcelain,0,top-.071,0);
 counter.rotation.x=-half;counter.name='Solid surface counter';
 const positions=[],texcoords=[],triangles=[];
 const profile=[[.312,.198,.848,4],[.305,.191,.851,4],[.298,.185,.845,4],[.29,.181,.837,4],[.284,.175,.818,4],[.267,.156,.761,4],[.244,.136,.714,4],[.21,.115,.696,3.5],[.174,.096,.69,3.3],[.095,.069,.682,2.4],[.028,.028,.678,2],[.001,.001,.677,2]];
 profile.forEach(([a,b,y,n],i)=>{
   contour(a,b,n).forEach(([x,z],k)=>{
    const p=i*80+k,q=i*80+(k+1)%80;
    positions.push(x,y,z+centre);texcoords.push(.5+x,.5+z);
    if(i)triangles.push(p-80,p,q,q,q-80,p-80)
   })
 });
 const b=new T.BufferGeometry();
 b.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 b.setAttribute('uv',new T.Float32BufferAttribute(texcoords,2));b.setIndex(triangles);b.computeVertexNormals();
 const basin=mesh(frame,b,porcelain,0,0,0);basin.name='Recessed porcelain basin';
 counter.userData.openForm=basin.userData.openForm=true;
 box(frame,mineral,0,.896,.022,width,.093,.044,.009);
 box(frame,0xdde1dd,0,.85,.055,width,.02,.023,.009);
 // Flanged drain, strainer holes and overflow.
 cyl(frame,metal,0,.68,centre,.036,.005);
 cyl(frame,0x8b9293,0,.683,centre,.027,.002);
 for(let k=0;k<8;k++)cyl(frame,0x323a3c,.017*Math.sin(pi*k/4),.684,centre+.017*Math.cos(pi*k/4),.0037,.002);
 cyl(frame,metal,0,.686,centre,.006,.004);
 cyl(frame,metal,0,.791,.159,.018,.009).rotation.x=half;
 cyl(frame,gasket,0,.791,.165,.013,.01).rotation.x=half;
 function tube(g,m,curve,r){
   const line=new T.CatmullRomCurve3(curve.map(p=>new T.Vector3(...p)));
   return mesh(g,new T.TubeGeometry(line,32,r,12,false),m,0,0,0)
 }
 // Wall-hung brackets, trap and braided feed lines.
 for(let s of [-1,1]){
   const x=s*.402;
   box(frame,0xe5e5dd,x,.641,.029,.056,.292,.044,.006);
   box(frame,white,x,.762,.247,.048,.029,.476,.004);
   rod(frame,white,[x,.528,.055],[x,.756,.425],.016);
   for(let h of [.529,.682])cyl(frame,steel,x,h,.054,.008,.006).rotation.x=half;
   cyl(frame,metal,s*.115,.483,.025,.032,.044).rotation.x=half;
   rod(frame,metal,[s*.115,.483,.03],[s*.115,.483,.097],.013);
   tube(frame,steel,[[s*.115,.483,.083],[s*.11,.586,.111],[s*.027,.755,.087]],.007)
 }
 tube(frame,steel,[[0,.683,centre],[0,.482,centre],[0,.422,.29],[0,.413,.235],[0,.454,.186],[0,.517,.163],[0,.518,.02]],.024);
 for(let h of [.651,.581,.484])cyl(frame,metal,0,h,centre,.029,.019);
 cyl(frame,metal,0,.519,.021,.052,.016).rotation.x=half;
 shade(frame,0,.31,1.98,1.02);
 // Mixer tap with lever, aerator, hot and cold indicator.
 const tap=group('Chrome mixer tap',0,top,.103,0,frame);
 cyl(tap,gasket,0,.004,0,.039,.009);cyl(tap,metal,0,.011,0,.038,.012);
 cyl(tap,metal,0,.08,0,.0305,.137);cyl(tap,0x61676a,0,.134,0,.031,.005);
 cyl(tap,metal,0,.158,-.003,.032,.03);
 tube(tap,metal,[[0,.094,0],[0,.106,.048],[0,.123,.121],[0,.121,.163],[0,.102,.184]],.018);
 cyl(tap,metal,0,.094,.184,.018,.02);cyl(tap,gasket,0,.083,.184,.014,.004);
 box(tap,metal,0,.175,.042,.035,.015,.13,.007).rotation.x=-.137;
 for(let s of [-1,1])cyl(tap,s===1?0x237cc0:0xb74443,.007*s,.152,.03,.004,.003).rotation.x=half;
 // Framed vertical mirror. The live reflection is kept outside the reusable GLB.
 const face=group('Wall mirror',-.011,1.49,.03,0,frame), mw=.478,mh=.96;
 box(face,0x595f61,0,0,-.014,mw+.032,mh+.032,.032,.007);
 const fallback=new T.MeshStandardMaterial({color:0xc2d5d6,metalness:.91,roughness:.081});
 panel(face,fallback,0,0,.003,mw,mh);
 for(const s of [-1,1]){
   box(face,steel,s*(mw/2+.008),0,.006,.017,mh+.034,.02,.004);
   box(face,steel,0,s*(mh/2+.008),.006,mw,.017,.02,.004);
   for(const k of [-1,1])cyl(face,dark,s*(mw/2+.008),k*.436,.018,.003,.004).rotation.x=half
 }
 const reflective=new Reflector(new T.PlaneGeometry(mw,mh),{clipBias:.0006,color:0xb5bec1,textureWidth:1152,textureHeight:768,multisample:0});
 reflective.rotation.y=half;
 reflective.position.set(faceX+.0345,1.49,plan.washZ+.011);
 reflective.visible=false;scene.add(reflective);
 // Accessories on the counter. No private labels.
 const soap=group('Pump bottle',.387,top,.166,.2,frame);
 const bottle=new T.MeshStandardMaterial({color:0xd9eef1,roughness:.26});
 box(soap,bottle,0,.078,0,.086,.153,.071,.019);
 box(soap,0xb0d6dd,0,.074,.036,.066,.066,.002);
 const label=texture(256,192,(c,w,h)=>{
   c.fillStyle='#e9f5ef';c.fillRect(0,0,w,h);
   c.fillStyle='#237573';c.font='bold 38px Arial';c.textAlign='center';c.fillText('HAND',128,76);c.fillText('SOAP',128,121);
   c.fillRect(40,142,176,6)
 });
 panel(soap,label,0,.079,.0375,.063,.045);
 cyl(soap,white,0,.158,0,.025,.024);
 cyl(soap,0x558787,0,.184,0,.009,.031);
 box(soap,white,-.018,.203,.009,.074,.012,.021,.006);
 const tissues=group('Tissue box',-.344,top,.156,-.07,frame);
 box(tissues,0xecdfcb,0,.054,0,.215,.101,.119,.007);
 box(tissues,white,0,.107,.005,.206,.009,.108,.004);
 box(tissues,0x93958e,0,.112,.005,.129,.002,.027);
 for(let i=0;i<3;i++){
   const p=box(tissues,white,.007*i,.138,.007*i,.103,.064,.002);
   p.rotation.set(-.21+i*.21,.066,.108-i*.114)
 }
 // Lightly textured, low freestanding divider between the basin and the tables.
 const board=group('Freestanding divider',plan.screenStart+plan.screenWidth/2,0,plan.screenZ,0,frame.parent);
 const fabric=texture(640,512,(c,w,h)=>{
   c.fillStyle='#5b8988';c.fillRect(0,0,w,h);
   for(let y=0;y<h;y+=2){c.fillStyle='rgba(25,53,64,'+rand()*.19+')';c.fillRect(0,y,w,1)}
   for(let x=0;x<w;x+=3){c.fillStyle='rgba(231,245,238,'+rand()*.12+')';c.fillRect(x,0,1,h)}
   for(let i=0;i<69000;i++){c.fillStyle=rand()>.5?'#354b5521':'#c7f6dd18';c.fillRect(rand()*w,rand()*h,1,1)}
 });
 const bottom=.103,height=1.425,w=plan.screenWidth;
 box(board,0x3c5457,0,bottom+height/2,0,w,height,.042,.01);
 for(let s of [-1,1]){
   panel(board,fabric,0,bottom+height/2,.022*s,w-.035,height-.038,s<0?pi:0);
   const x=s*(w*.5-.009);
   box(board,steel,x,.78,0,.029,1.502,.057,.006);
   box(board,dark,x,1.531,0,.032,.012,.06,.004);
   const toe=x<0?.055:.185;
   box(board,steel,x,.041,0,.048,.035,2*toe+.02,.008);
   for(let v of [-toe+.012,toe-.012])cyl(board,dark,x,.015,v,.026,.027);
   for(let y of [.184,1.452])cyl(board,0x576162,x,y,.03,.003,.005).rotation.x=half
 }
 for(let y of [bottom,1.521])box(board,steel,0,y,0,w-.043,.025,.054,.004);
 shade(board,0,0,w*1.42,.72);
 // Flat sheets stored at the foot of the screen, visible through the left pane.
 for(let i=0;i<2;i++){
   const sheet=box(board,i?0x96744d:0xba9160,-.336,.406,.064+i*.021,.65,.81,.019,.005);
   sheet.rotation.x=-.062
 }
 const stored=group('Stored panel',-.336,.405,.099,-.008,board);
 stored.rotation.x=-.062;
 box(stored,0x62452f,-.03,.015,0,.271,.042,.003);
 box(stored,0xd4bd97,.18,.18,.002,.066,.445,.003);
 // Separate extinguisher at the rack end of the board in the entrance view.
 const fire=group('Divider extinguisher',.27,0,.174,0,board);
 cyl(fire,dark,0,.023,0,.111,.042);
 cyl(fire,0xb51e1c,0,.244,0,.084,.41);
 sphere(fire,0xb51e1c,0,.45,0,.084).scale.y=.056;
 cyl(fire,steel,0,.523,0,.034,.069);
 box(fire,black,.03,.555,0,.165,.02,.035,.004);
 box(fire,0xc73025,.046,.578,0,.181,.019,.03,.005).rotation.z=.135;
 tube(fire,black,[[-.02,.527,0],[-.133,.476,.006],[-.105,.127,.013]],.013);
 box(fire,0xf7e8ca,0,.289,.078,.084,.152,.01);
 box(fire,0xa02721,0,.319,.085,.073,.022,.004);
 const sign=texture(384,216,(c,w,h)=>{
   c.fillStyle='#fcf7ed';c.fillRect(0,0,w,h);
   c.fillStyle='#af2c23';c.fillRect(4,4,376,91);
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 61px sans-serif';c.fillText('消 火 器',192,75);
   c.fillStyle='#a32920';c.font='bold 28px sans-serif';c.fillText('FIRE EXTINGUISHER',192,138);
   for(let i=0;i<3;i++)c.fillRect(40+114*i,157,78,32);
 });
 panel(fire,sign,0,.671,-.148,.284,.159);
 shade(fire,0,0,.41,.37);
 left.attach(face);
 return {reflective,stub}
}
