import {perimeter} from './perimeter.js';
import {editor} from './editor.js';
import plan from './footprint.json';
import {buildProjections,prepSurface,windowLeftEdge} from './projections.js';
import {washArea} from './wash.js';
import {buildEntry} from './entry.js';
import {buildOffice} from './office.js';
import {furniture} from './furniture.js';
import {finishes} from './finishes.js';
import {accessories} from './accessories.js';
import {bakeLight} from './lighting.js';
import * as T from "three";
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const source='<!doctype html>\n'+document.documentElement.outerHTML;
const $=id=>document.getElementById(id), pi=Math.PI, half=pi/2;
const scene=new T.Scene(), room=new T.Group();
room.name='Lounge - illustrative scale';
scene.add(room);
let seed=43;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const V=(...xyz)=>new T.Vector3(...xyz);
function group(name,x=0,y=0,z=0,r=0,parent=room){
 const obj=new T.Group();obj.name=name;obj.position.set(x,y,z);obj.rotation.y=r;parent.add(obj);return obj
}
const mats=new Map(), geos=new Map();
function mat(m){
 if (m.isMaterial)return m;
 if(!mats.has(m))mats.set(m,new T.MeshStandardMaterial({color:m,roughness:.83}));
 return mats.get(m)
}
function mesh(g,geometry,m,x,y,z){
 const obj=new T.Mesh(geometry,mat(m));obj.position.set(x,y,z);g.add(obj);
 obj.castShadow=!obj.material.transparent;obj.receiveShadow=true;return obj
}
const unit=new T.BoxGeometry(), pole=new T.CylinderGeometry(1,1,1,16), ball=new T.SphereGeometry(1,24,16);
function box(g,m,x,y,z,w,h,d,r=0){
 if(!r){let o=mesh(g,unit,m,x,y,z);o.scale.set(w,h,d);return o}
 const id=[w,h,d,r].join(',');
 if(!geos.has(id))geos.set(id,new RoundedBoxGeometry(w,h,d,1,r));
 return mesh(g,geos.get(id),m,x,y,z)
}
function cyl(g,m,x,y,z,r,h){
 const o=mesh(g,pole,m,x,y,z);o.scale.set(r,h,r);return o
}
function rod(g,m,a,b,r=.018){
 const A=V(...a), B=V(...b), mid=A.clone().lerp(B,.5),o=cyl(g,m,...mid.toArray(),r,A.distanceTo(B));
 o.quaternion.setFromUnitVectors(V(0,1,0),B.sub(A).normalize());return o
}
function sphere(g,m,x,y,z,r){let o=mesh(g,ball,m,x,y,z);o.scale.setScalar(r);return o}
function texture(w,h,fn,options={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');fn(ctx,w,h);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return new T.MeshStandardMaterial({map:tex,roughness:.95,...options});
}
function panel(g,m,x,y,z,w,h,r=0){
 const o=mesh(g,new T.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=r;return o
}
function flat(g,m,x,y,z,w,d){const o=panel(g,m,x,y,z,w,d);o.rotation.x=-half;return o}
const white=0xf6f6f4, silver=0xa4b2b7, black=0x203038, teal=0x41b6bc, mint=0xa5dfd6, oak=0xbb7946,birch=0xe0ac71, blue=0x11569a,navy=0x234577,lime=0xa6c826,orange=0xe6632a,red=0xac223b;
const colors=[blue,red,lime,orange,navy,lime,blue,red];
const glass=new T.MeshStandardMaterial({color:0xb1eded,transparent:true,opacity:.13,depthWrite:false,roughness:.25});

const shadow=texture(128,128,(c)=>{
 const gr=c.createRadialGradient(64,64,1,64,64,64);gr.addColorStop(0,'#321d19ad');gr.addColorStop(.55,'#341b1458');gr.addColorStop(1,'#321b1300');c.fillStyle=gr;c.fillRect(0,0,128,128)
},{transparent:true,depthWrite:false});
function shade(g,x,z,w,d,h=.006){flat(g,shadow,x,h,z,w,d)}
const api={T,room,scene,group,box,cyl,rod,sphere,panel,flat,mat,texture,shade,white,silver,black,teal,oak,birch,blue,navy,lime,orange,red,half,pi,rand,colors,mesh,glass,mint};
const {floor,map,rug,windows,ceiling:makeCeiling,tatami}=finishes(api);
const {chair,table,calligraphy,makeBoard}=furniture(api);
const entranceX=plan.entranceX, glassLeft=entranceX-plan.glassWidth/2, glassRight=entranceX+plan.glassWidth/2;
const {westX,eastX,activityX,groupX,bookcaseX}=plan;
const roomCenter=(westX+eastX)/2,roomWidth=eastX-westX;
const base=group('Wood flooring');
box(base,0xd7c8ad,roomCenter,-.136,0,roomWidth+.12,.26,7.52,.05);
flat(base,floor,roomCenter,0,0,roomWidth,7.4);
const tile=texture(1024,256,(c,w,h)=>{
 c.fillStyle='#a79987';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){c.fillStyle='hsl(42,14%,'+(75+rand()*5)+'%)';c.fillRect(x,y,31,31)}
});
box(base,0xd2c8b6,entranceX,-.102,4.46,5.55,.2,1.42,.03);
flat(base,tile,entranceX,0,4.46,5.55,1.42);
box(base,0x187881,entranceX,.012,3.14,1.88,.023,.85,.012);
flat(base,rug,entranceX,.024,3.14,1.856,.83);
const {hall,entrance}=buildEntry({...api,tile});
const outline=group('Wall positions',0,0,0,0,scene);
for (const [x,z,w,d] of [[roomCenter,-3.652,roomWidth+.09,.113],[westX-.003,0,.113,7.44],[6.203,0,.113,7.44],[(glassLeft+westX)/2,3.652,glassLeft-westX,.113],[(glassRight+6.2)/2,3.652,6.2-glassRight,.113]])box(outline,0x126964,x,.021,z,w,.046,d);
for(const x of [entranceX-1.8,entranceX+1.8])box(outline,0x5ababa,x,.029,3.652,1.82,.042,.072);
const rear=group('Window wall'),end=group('Map wall',6.2,0,0,-half),left=group('Left wall',westX,0,0,half),front=group('Hall wall',0,0,3.6,pi);
const H=plan.height;
function wall(g,a,b){
 const mid=(a+b)/2,w=b-a;
 box(g,teal,mid,H/2,-.075,w,H,.15);
 box(g,0x39676b,mid,.055,.01,w,.11,.022);
 box(g,mint,mid,H,-.075,w,.028,.154)
}
rear.position.z=-3.6;
wall(end,-3.75,3.75);wall(left,-3.75,3.75);wall(front,-6.2,-glassRight);wall(front,-glassLeft,-westX);
wall(rear,westX,windowLeftEdge);wall(rear,-.27,.19);wall(rear,4.85,6.2);
windows(rear);
const postFace=plan.windowColumn.depth-plan.windowColumn.embed;
box(outline,0x196a6a,-.04,.025,-3.6+postFace/2,.46,.051,postFace);
box(end,0xe6dfc9,-1.42,1.5,.027,2,.006+1.31,.048);
panel(end,map,-1.42,1.5,.055,1.94,1.24);
for(let y of [.842,2.16])box(end,black,-1.42,y,.061,2.04,.02,.05);
const tech=group('Presentation display',5.83,0,.73,-half);
box(tech,black,0,1.32,0,1.36,.81,.075,.025);box(tech,0x152932,0,1.325,.04,1.3,.735,.018);box(tech,black,0,.56,0,.095,1,.09);box(tech,black,0,.06,0,.83,.07,.49,.025);
box(tech,silver,0,.65,.1,.47,.033,.33);shade(tech,0,0,1.85,1.22);
const ceiling=group('Ceiling');
makeCeiling(ceiling);tatami();
const bench=group('Green window bench',2.08,0,-3.22);
box(bench,0x774628,0,.16,0,3.43,.32,.62,.025);
for(let x of [-.86,.86]){
 box(bench,0x83c640,x,.38,0,1.71,.17,.65,.045);
 box(bench,0x82c844,x,.603,-.253,1.71,.49,.166,.077)
}
shade(bench,0,0,4.72,1.56);
for(let s of [-1,1]){
 table(activityX+s*.362,.85,.72,2.4,'Activity tables');
 for(let j=0;j<(s===1?3:2);j++)chair(activityX+s*(.982+rand()*.08),s===1?.094+j*.772:.359+j*.982,s*half+(rand()-.5)*.19,s===1?[4,1,2][j]:5);
 chair(activityX,.85+s*1.47,s===1?.085:pi-.13,s===1?0:3);
 table(groupX+s*.353,.925,.698,1.94,'Small group tables');
 for(let j=0;j<2;j++)chair(groupX+s*.95,.507+j*.83,s*half+rand()*.18,j+(s===1?1:4));
 chair(groupX,.925+s*1.21,s===1?0:pi+.17,s===1?7:0)
}
calligraphy(group('Brush writing table',activityX,0,.85,half));
buildOffice(api);
const {reflective:liveMirror,stub}=washArea(api,left,outline);
table(2.08,-2.4,2.76,.83,'Window table');
for(let i=0;i<3;i++)chair(1.2+i*.87,-1.746,(i-1)*.081,[2,7,3][i]);
const cafe=group('Round table',5.03,0,-2.17);
cyl(cafe,white,0,.726,0,.54,.053);cyl(cafe,silver,0,.36,0,.055,.7);cyl(cafe,silver,0,.04,0,.306,.062);
shade(cafe,0,0,1.7,1.65);chair(5.07,-2.93,pi,2);chair(5.78,-2.07,half-.16,5);chair(4.28,-2.17,-half,7);
const sideDesk=table(plan.sideX,-2.75,plan.sideWidth,.835,'Walnut writing table',0x834532);
chair(plan.sideX+.49,-2.082,.055,0);chair(plan.sideX-.35,-2.08,-.079,4);
function stationery(x,z){
 const g=group('Tabletop',x,.75,z);
 box(g,0x1b8b89,0,.02,0,.22,.031,.29).rotation.y=-.12;
 box(g,white,0,.041,0,.214,.017,.278).rotation.y=-.12;
 cyl(g,navy,.16,.057,.15,.053,.117);
 for(let i=0;i<6;i++)rod(g,colors[i],[.16,.06,.15],[.125+rand()*.07,.14+rand()*.07,.112+rand()*.075],.006)
}
stationery(2.23,-2.51);stationery(groupX-.015,1.3);
const covers=texture(1024,960,(c,w,h)=>{
 const names=['TRAVEL','CULTURE','WORLD','Talk','LANGUAGE','JAPAN','Atlas','ENGLISH','GLOBAL','Discover','Words','Journeys'];
 const hues=['#807e45','#be4439','#e08c2f','#22477c','#377a89','#4b4f78','#9a4057'];
 for(let j=0;j<6;j++)for(let i=0;i<8;i++){
  const n=Math.floor(rand()*hues.length);c.save();c.translate(i*128,j*160);
  c.fillStyle=rand()<.35?'#faf9ec':hues[n];c.fillRect(0,0,128,160);
  c.fillStyle=hues[(n+4)%7];c.fillRect(4,4,120,44);
  c.font='bold 22px Arial';c.fillStyle='#fffbef';c.textAlign='center';c.fillText(names[Math.floor(rand()*12)],64,32,111);
  c.fillStyle=['#b9d6cf','#edc487','#c8d8e9','#f3d2a2'][i%4];c.fillRect(8,50,112,74);
  if((i+j)%3===0)c.drawImage(map.map.image,8,50,112,74);
  else {
   c.fillStyle='#fff3d1';c.beginPath();c.arc(24+rand()*78,68,14,0,pi*2);c.fill();c.fillStyle=hues[(n+1)%7];
   for(let k=0;k<9;k++){const h=12+rand()*43;c.fillRect(10+k*12,124-h,12,h)}
  }
  c.fillStyle='#fffce3';c.fillRect(13,133,82,4);c.fillRect(13,141,59,4);c.restore()
 }
});
function shelf(x,z,w,h,rotation){
 const g=group('Book display',x,0,z,rotation);
 const books=[0x285375,0xe8a130,0x34414c,0xca5044,0x45918b,0xeee0b7,0x7a90bd,0xc6b148,0x945059];
 box(g,0x936138,0,h/2,-.17,w,h,.046);
 for(let u of [-1,1])box(g,oak,u*(w/2-.026),h/2,0,.051,h,.396);
 const n=Math.floor(h/.36);
 for(let j=0;j<=n;j++){
  let y=.052+j*(h-.08)/n;
  box(g,birch,0,y,0,w,.045,.4);if(j===n)break;
  for(let u=-w/2+.165;u<w/2-.115;u+=.227){
   const hh=.234+rand()*.09;
   box(g,books[Math.floor(rand()*books.length)],u,y+.023+hh/2,.06,.197,hh,.046).rotation.x=-.19;
   const jacket=panel(g,covers,u,y+.023+hh/2,.084,.192,hh-.012);
   jacket.rotation.x=-.19;
   const uv=jacket.geometry.attributes.uv,i=Math.floor(rand()*8),k=Math.floor(rand()*6);
   for(let m=0;m<4;m++)uv.setXY(m,(uv.getX(m)+i)/8,(uv.getY(m)+k)/6)
  }
  box(g,oak,0,y+.076,.149,w,.03,.024);
 }
 shade(g,0,0,w*1.4,1.14);
 return g
}
const bookcase=shelf(bookcaseX,3.366,1.796,1.912,pi);
sphere(bookcase,new T.MeshStandardMaterial({map:map.map}),-.36,2.099,0,.176);
cyl(bookcase,black,-.36,1.94,0,.089,.082);
box(bookcase,0xc29466,.37,1.982,0,.467,.204,.3);
shelf(plan.shelfX,plan.shelfZ,plan.shelfWidth,1.093,half);
makeBoard(5.487,2.871,pi+.14,true);
makeBoard(5.915,2.443,-half);
makeBoard(entranceX+1.145,2.844,-.54,true);
const pin=group('Notice board',bookcaseX-1.713,1.73,3.56,pi);
box(pin,birch,0,0,0,1.16,1.1,.046);box(pin,oak,0,0,.022,1.1,1.04,.025);
const water=group('Water dispenser',bookcaseX-1.977,0,3.296);
box(water,white,0,.465,0,.348,.932,.36,.038);
box(water,silver,0,.667,-.175,.27,.283,.026);
cyl(water,0x4984ae,0,1.093,0,.15,.317);
const printer=group('Printer',bookcaseX-1.302,0,3.264);
box(printer,0x4d4441,0,.716,0,.726,.043,.527);
for(let [x,z] of [[-.306,-.215],[.306,-.215],[-.306,.215],[.306,.215]])cyl(printer,silver,x,.35,z,.019,.695);
box(printer,white,0,.902,0,.538,.331,.388,.036);
box(printer,black,0,.922,-.19,.418,.108,.021);
box(printer,silver,0,1.078,0,.507,.025,.381,.009);
shade(printer,0,0,1.223,1.084);

const rack=group('Basket rack',plan.rackX,0,plan.rackZ);
for(let x of [-.46,.46])for(let z of [-.181,.181])cyl(rack,silver,x,.735,z,.015,1.47);
for(let i=0;i<4;i++){
 box(rack,silver,0,.12+.387*i,0,.957,.029,.421);
 box(rack,0xbc9161,0,.256+.387*i,0,.752,.219,.36,.028)
}
shade(rack,0,0,1.647,.882);
accessories({...api,tech,sideDesk,rack,water,printer,bookcase,end,front,ceiling,bench,pin,map});

scene.updateMatrixWorld(true);
const deskBack=prepSurface(api,sideDesk);
const projections=buildProjections(api,rear,front,left,deskBack);
// Keep table legs, papers and supplies together when repositioning a station.
function station(name,x,z,pick){
 const parts=room.children.filter(pick);
 const root=group(name,x,0,z);
 for(const part of parts)root.attach(part);
 return root
}
const brush=station('Activity station',activityX,.85,g=>['Activity tables','Brush writing table'].includes(g.name));
station('Group station',groupX,.925,g=>g.name==='Small group tables'||(g.name==='Tabletop'&&g.position.z>0));
station('Window worktable',2.08,-2.4,g=>g.name==='Window table'||(g.name==='Tabletop'&&g.position.z<0));
scene.updateMatrixWorld(true);

// Preserve an editable object hierarchy for export and shadow calculation.
const original=room.clone(true),twins=new Map();
function pair(a,b){
 twins.set(a,b);a.children.forEach((child,i)=>pair(child,b.children[i]))
}
pair(room,original);
async function exportModel(full=true,filename='lounge-edited.glb'){
 const copy=original.clone(true);
 if(full)copy.add(hallSource.clone(true));
 else copy.remove(copy.getObjectByName('Ceiling'));
 copy.traverse(o=>{if(o.material===shadow)o.visible=false});
 const data=await new GLTFExporter().parseAsync(copy,{binary:true,trs:true});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'model/gltf-binary'}));a.download=filename;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const hallSource=hall.clone(true);
if(EXPORT_MODEL)exportModel(!!window.fullModel,window.fullModel?'complete.glb':'lounge.glb');
// Consolidate repeated, untextured materials so zooming a densely furnished
// room needs only one draw call for the ordinary painted surfaces in each group.
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
function batch(g){
 const groups=new Map();g.updateWorldMatrix(true,true);
 const inverse=g.matrixWorld.clone().invert();
 g.traverse(o=>{
  if(!o.isMesh)return;
  let geom=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  if(!geom.attributes.uv)geom.setAttribute('uv',new T.BufferAttribute(new Float32Array(geom.attributes.position.count*2),2));
  geom.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
  let material=o.material;
  if(!material.map&&material.isMeshStandardMaterial&&!material.transparent&&material.roughness===.83&&material.metalness===0&&material.side===T.FrontSide){
    const count=geom.attributes.position.count,attr=new T.BufferAttribute(new Float32Array(3*count),3);
    for(let j=0;j<count;j++)attr.setXYZ(j,material.color.r,material.color.g,material.color.b);
    geom.setAttribute('color',attr);material=paint
  }
  if(!groups.has(material))groups.set(material,[]);
  groups.get(material).push(geom)
 });
 g.clear();
 for(let [m,geoms] of groups){
 const obj=mesh(g,mergeGeometries(geoms),m,0,0,0);
 if(m===shadow)obj.receiveShadow=false;
 geoms.forEach(v=>v.dispose());
 }
}
const walls=[rear,end,left,front,entrance,ceiling];
const ortho=new T.OrthographicCamera(-1,1,1,-1,.05,85),eye=new T.PerspectiveCamera(68,1,.025,55);
const office=room.getObjectByName('Workstations and storage');
const basin=room.getObjectByName('Wash station and divider');
const fixed=[...walls,base,office,pin,basin];
const objects=room.children.filter(g=>!fixed.includes(g));
const anchors=[null,room.getObjectByName('Raised tatami area'),brush,null,bench,bookcase,office.getObjectByName('Front counter'),sideDesk,null];
const defaults=anchors.map(o=>o&&o.matrixWorld.clone().invert());
const shell=perimeter({rear,front,left,end,base,ceiling,outline,stub,entrance,hall,
 hallSource,basin,liveMirror,pin,office,twins});
const tools=editor({source,shell,objects,office,projections,shadow,twins,camera:ortho,exportModel,basin,
 change(refresh){
  if(refresh)lightMode.refresh();
  renderer.shadowMap.needsUpdate=true;redraw()
 }
});
const lightMode=bakeLight(T,original,floor,paint,shell);
// Merge meshes only within independent edit targets.
for(const p of projections)p.parent.remove(p.solid);
[...room.children.filter(g=>g!==office),...office.children,hall].forEach(batch);
for(const p of projections){batch(p.solid);p.parent.add(p.solid)}
for(const g of [ceiling,hall,rear,end,left,front])g.traverse(o=>{o.castShadow=false});
const stage=$('stage');
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){$('fallback').hidden=false;throw e}
stage.appendChild(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
scene.add(new T.HemisphereLight(0xf7fcff,0xf2e6d9,1.68));
const sun=new T.DirectionalLight(0xfff4de,2.04);
sun.position.set(-3,11,-2.55);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.1,far:28});
sun.shadow.mapSize.set(2048,2048);
sun.shadow.normalBias=.016;sun.shadow.bias=-.00032;
scene.add(sun,sun.target);
const fill=new T.DirectionalLight(0xe6f9ff,.84);fill.position.set(4,4,-6);scene.add(fill);
const ground=new T.Mesh(new T.PlaneGeometry(180,180),new T.ShadowMaterial({opacity:.105}));ground.rotation.x=-half;ground.position.y=-.275;ground.receiveShadow=true;scene.add(ground);
const roomShadow=flat(scene,shadow,0,-.273,0,18,12);
let mode=0,zoom=1,yaw=-.485,pitch=.737,panX=0,panY=0,width,height,scale,showLabels=true,dirty=true,lastState='';

const defs=[
 ['Entrance',entranceX,.05,4.18,30],
 ['Tatami',-1.715,.33,-2.45,41],
 ['Calligraphy',activityX,.77,.85,58],
 ['Map & display',5.795,1.8,-.43,45],
 ['Window seating',2.36,.845,-2.86,48],
 ['Bookshelves',bookcaseX,1.98,3.33,40],
 ['Workstations',westX+2.07,1.15,.04,52],
 ['Possible prep',plan.sideX,.79,-2.7,38],
 ['Sink',westX+plan.returnDepth+.322,.849,plan.washZ,35]
];
const attachPoints=anchors.map((o,i)=>o&&V(...defs[i].slice(1,4)).applyMatrix4(defaults[i]));
const tags=defs.map(([name])=>{const el=document.createElement('div');el.className='tag';el.innerHTML='<span>'+name+'</span><i></i><b></b>';$('tags').appendChild(el);return el});
function placeTags(cam){
 const blocked=[];
 if(!showLabels||mode>=2||tools.active){$('tags').hidden=true;return}
 $('tags').hidden=false;
 for(let i=0;i<tags.length;i++){
  const [_,x,y,z,h]=defs[i],el=tags[i];
  if(anchors[i]&&!anchors[i].visible){el.hidden=true;continue}
  if(i===3)el.children[0].textContent=tech.visible?'Map & display':'Map';
  const p=(anchors[i]?anchors[i].localToWorld(attachPoints[i].clone()):shell.point(V(x,y,z))).project(cam);
  const u=(p.x+1)*width/2,v=(1-p.y)*height/2;
  let stem=mode===1?(i===0?8:14):Math.round(h*Math.min(1,height/800,width/810));
  if(i===0&&mode===0)stem=12;

  if(width<=675&&mode===0&&zoom<1.1&&i>=3&&i!==6&&i!==8){el.hidden=true;continue}
  el.hidden=false;el.style.setProperty('--h',stem+'px');el.style.left=u+'px';el.style.top=v+'px';
  let b=el.children[0].getBoundingClientRect();
  if(u>0&&u<width){
   el.children[0].style.transform='';
   b=el.children[0].getBoundingClientRect();
   const offset=Math.max(4-b.left,Math.min(0,width-4-b.right));
   el.children[0].style.transform='translateX('+offset+'px)';
   b=el.children[0].getBoundingClientRect()
  }
  const collision=blocked.some(r=>!(b.right+5<r.left||b.left>r.right+5||b.bottom+5<r.top||b.top>r.bottom+5));
  el.hidden=collision||b.left<2||b.right>width-2||b.top<Math.min(height*.1,65)||v>height-(width<=675?188:70);
  if(!el.hidden)blocked.push(b)
 }
}
function draw(){
 dirty=false;
 const top=mode===1,inside=mode>=2;
 const cam=inside?eye:ortho;
 if(inside){
  const loc=[
   [entranceX,1.48,Math.max(6.88,3.66+Math.min(4.57,2.42*height/width))],
   [westX+1.66,1.56,-1.348],
   plan.tatamiEye,
   [activityX+1.7,1.534,.85],
   [westX+4.575,1.598,-.276],
   [westX+plan.returnDepth+1.362,1.462,3.218],
   ...[plan.windowView,plan.entranceView].map(([x,z,y])=>[x,y,z])
  ][mode-2];
  shell.point(eye.position.set(...loc));
  if(mode===2)eye.position.z=shell.south+(loc[2]-3.6)*Math.max(shell.sx,shell.sz);
  eye.rotation.order='YXZ';eye.rotation.set(pitch,-yaw,0,'YXZ');
  eye.aspect=width/height;
  const vfov=mode===2?T.MathUtils.clamp(1.07/eye.aspect,.632,1.47):T.MathUtils.clamp([0,0,0,1.25,plan.tatamiLens,.82,1.055,1.203,plan.windowView[5],plan.entranceView[5]][mode]/eye.aspect,mode===5?.451:.66,1.115);
  eye.fov=2*Math.atan(vfov/zoom)*180/pi;
  eye.updateProjectionMatrix()
 }else if(!tools.draggingWall){
  const narrow=width<=675, short=height<=550;
  const padTop=tools.active?(short?48:width<=725?122:94):short?62:narrow?88:98;
  const panelHeight=tools.active?Math.max($('panel').offsetHeight,short?0:width<=725?156:135):0;
  const padBottom=tools.active?panelHeight+(short?11:32):short?86:narrow?201:112;
  const minimum=tools.active?1.12:0;
  const span=(roomWidth+.3)*Math.max(minimum,shell.sx),run=(top?8.98:7.6)*Math.max(minimum,shell.sz);
  const dx=(top&&narrow?run:span)*Math.abs(Math.cos(yaw))+run*Math.abs(Math.sin(yaw));
  const dy=top?(narrow?span:run):(span*Math.abs(Math.sin(yaw))+run*Math.abs(Math.cos(yaw)))*Math.sin(pitch)+2.91*shell.sy*Math.cos(pitch);
  scale=Math.max(2, Math.min((width*(narrow?.93:.914))/dx,(height-padBottom-padTop)/dy))*zoom;
  const cy=(padTop-padBottom)/2+panY,cx=panX;
  ortho.left=(-width/2-cx)/scale;ortho.right=(width/2-cx)/scale;
  ortho.top=(height/2+cy)/scale;ortho.bottom=(-height/2+cy)/scale;
  const center=shell.point(top?V(roomCenter,0,.68):V(roomCenter,1.03*shell.sy,0));
  ortho.position.setFromSphericalCoords(26,half-pitch,yaw).add(center);
  ortho.lookAt(center);if(top&&narrow)ortho.rotateZ(-half);ortho.updateProjectionMatrix()
 }
 rear.visible=inside||(!top&&Math.cos(yaw)>-.07);
 end.visible=inside||(!top&&Math.sin(yaw)<.07);
 left.visible=inside||(!top&&Math.sin(yaw)>.07);
 front.visible=entrance.visible=inside||(!top&&Math.cos(yaw)<-.07);
 ceiling.visible=inside;liveMirror.visible=inside&&mode!==2;stub.visible=!top&&!left.visible;
 for(const p of projections)p.cut.visible=!p.parent.visible;
 const state=walls.map(o=>o.visible?1:0).join('')+Number(top);
 if(state!==lastState){
   renderer.shadowMap.needsUpdate=true;lastState=state;
   sun.intensity=inside?1.26:1.77;lightMode.value=inside?1:0;
   hall.visible=inside;outline.visible=top;
   scene.background=inside?new T.Color(0xc6cece):null
 }
 if(renderer.shadowMap.needsUpdate){
  const {sx,sy,sz,tx,tz}=shell,r=9*Math.max(1,sx,sz);
  sun.target.position.set(tx,0,tz);sun.position.set(tx-3,11,tz-2.55);
  Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r});
  sun.shadow.camera.updateProjectionMatrix();
  roomShadow.position.set(tx,-.273,tz);roomShadow.scale.set(sx,sz,1);
 }
 renderer.render(scene,cam);placeTags(cam);tools.highlight()
}
function redraw(){if(!dirty){dirty=true;requestAnimationFrame(draw)}}
const buttons=[...document.querySelectorAll('nav button')];
function select(i){
 mode=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 panY=panX=0;zoom=1;
 yaw=[-.485,0,0,half+.076,pi-plan.tatamiTurn,-half,-half,-half+.46,plan.windowView[3],plan.entranceView[3]][i];pitch=[.735,half-.00001,-.008,-.077,plan.tatamiPitch,-.329,-.153,-.301,plan.windowView[4],plan.entranceView[4]][i];
 $('labels').hidden=mode>=2||tools.active;
 resetHint();
 document.body.classList.toggle('eye',i>=2);redraw()
}
function resetHint(){
 const i=mode;
 $('hint').textContent=(i>1?'Drag to look around':i?'Drag to pan':'Drag to rotate')+'  ·  Scroll or pinch to zoom';
}
let returnView=8;
$('edit').onclick=()=>{
 if(!tools.active)returnView=mode===1?0:mode;
 tools.toggle(!tools.active);select(tools.active?1:returnView)
};
buttons.forEach((b,i)=>b.onclick=()=>select(i));
function magnify(r){zoom=T.MathUtils.clamp(zoom*r,mode>=2?.78:.65,mode>=2?2.1:3.5);redraw()}
$('minus').onclick=()=>magnify(1/1.18);$('plus').onclick=()=>magnify(1.18);
$('reset').onclick=()=>select(mode);
$('labels').onclick=()=>{$('labels').setAttribute('aria-pressed',showLabels=!showLabels);redraw()};
const drag=(dx,dy,pan=false)=>{
 if(mode===1||(pan&&mode===0)){
 panX=T.MathUtils.clamp(panX+dx,-width*.55,width*.55);panY=T.MathUtils.clamp(panY+dy,-height*.55,height*.55)
 }else if(mode===0){
 yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.006,.21,1.49)
 }else{
 yaw-=dx*.004/zoom;pitch=T.MathUtils.clamp(pitch+dy*.004/zoom,-1.21,1.19);
 if(mode===2){yaw=T.MathUtils.clamp(yaw,-.525,.525);pitch=T.MathUtils.clamp(pitch,-.39,.41)}
 }
 redraw()
};
const touches=new Map();let distance=()=>{let [a,b]=[...touches.values()];return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};

stage.onpointerdown=e=>{
 stage.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);
 if(touches.size===1)tools.begin(e);else tools.end()
};
stage.onpointermove=e=>{
 if(tools.move(e))return;
 const old=touches.get(e.pointerId);if(!old)return;
 if(touches.size===2){
  const d=distance();touches.set(e.pointerId,e);magnify(distance()/d);
  if(mode<2)drag(.5*(e.x-old.x),.5*(e.y-old.y),true)
 }
 else{touches.set(e.pointerId,e);drag(e.x-old.x,e.y-old.y,e.shiftKey||e.buttons===2)}
};
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{
 tools.end();touches.delete(e.pointerId)
};
stage.oncontextmenu=e=>e.preventDefault();
stage.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-T.MathUtils.clamp(e.deltaY,-120,120)*.0017))},{passive:false});
window.onkeydown=e=>{
 if(tools.active&&tools.key(e))return;
 const dir=({ArrowLeft:[22,0],ArrowRight:[-22,0],ArrowUp:[0,22],ArrowDown:[0,-22]})[e.key];
 if(dir){drag(...dir,e.shiftKey);e.preventDefault()}
 if(e.key==='+'||e.key==='=')magnify(1.14);
 if(e.key==='-')magnify(1/1.14);
 if(e.key==='Home')select(mode)
};
function resize(){
 width=stage.clientWidth;height=stage.clientHeight;
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(width,height);redraw()
}
window.addEventListener('resize',resize);
if(!EXPORT_MODEL){
 resize();
 if(document.body.dataset.edit)tools.toggle(true);
 select(tools.active?1:8);draw()
}
