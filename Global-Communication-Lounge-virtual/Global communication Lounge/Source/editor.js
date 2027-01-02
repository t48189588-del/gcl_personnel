import * as T from 'three';
import plan from './footprint.json';
import {findSpot} from './placement.js';

const $=id=>document.getElementById(id),clamp=T.MathUtils.clamp;
const V=(x=0,z=0)=>new T.Vector3(x,0,z);
const up=new T.Vector3(0,1,0),ground=new T.Plane(up,0);
const half=plan.depth/2;
const titles={
 'Window left':'Left window projection','Window right':'Right window projection',
 'Entrance':'Entrance projection','Sink':'Sink projection',
 'Walnut writing table':'Side table & possible prep','Front counter':'Office counter',
 'Activity station':'Calligraphy tables','Group station':'Group tables'
};
const differs=(a,b)=>a.some((v,i)=>Math.abs(v-b[i])>1e-9);
const edge=item=>item.axis!==undefined;
const movable=item=>!edge(item)&&!item.wall;

// Each editable piece has a display node and an unmerged export node.
// Saved positions use the original plan coordinates, independent of room size.
export function editor({source,shell,objects,office,projections,shadow,twins,camera,change,exportModel,basin}){
 const items=[],pick=$('pick'),catalog=$('catalog'),outline=$('selection');
 const categories=['Perimeter walls','Wall projections','Tables and furnishings','Office','Chairs'].map(label=>{
  const group=document.createElement('optgroup');group.label=label;pick.appendChild(group);return group
 });
 const counts=new Map(),templates=new Map();
 function register(item){
  item.option=new Option(item.label,String(item.index));
  categories[item.category].appendChild(item.option)
 }
 for(const side of shell.edges)register(Object.assign(side,{category:0}));
 function footprint(root){
  const local=new T.Box3(),inv=root.matrixWorld.clone().invert();
  root.traverse(m=>{
   if(!m.isMesh||m.material===shadow)return;
   const g=m.geometry;
   if(!g.boundingBox)g.computeBoundingBox();
   local.union(g.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)))
  });
  const center=local.getCenter(V());center.y=0;
  return {center,size:local.getSize(V())}
 }
 function add(root,category,wall=null){
  const id=wall?.name||root.name,count=(counts.get(id)||0)+1;
  counts.set(id,count);
  const name=titles[id]||id;
  const label=['Chair','Book display','Entrance notices','Swivel desk chair'].includes(id)?name+' '+count:name;
  const {center,size}=wall?{center:V(0,wall.inset/2),size:V(wall.length,wall.inset)}:footprint(root);
  const origin=root.getWorldPosition(V()),angle=root.rotation.y;
  const def=[origin.x,origin.z,0,100,100];
  const item={root,wall,angle,center,size,def,state:def,index:items.length,id,name,category,label};
  register(item);items.push(item);
  if(wall)return;
  let choice=name;
  if(id==='Book display')choice=count===1?'Tall book display':'Low book display';
  if(id==='Chair')choice='Chair · '+root.seatColor;
  if(!templates.has(choice))templates.set(choice,item)
 }
 for(const p of projections)add(p.solid,1,p);
 for(const g of objects)add(g,g.name==='Chair'?4:2);
 for(const g of office.children)if(g.name!=='Fire extinguisher')add(g,3);
 for(const [name,item] of [...templates].sort(([a],[b])=>a.localeCompare(b))){
  catalog.add(new Option(name,String(item.index)))
 }
 catalog.value=templates.get('Round table').index;
 let active=false,current,drag,initial,refreshTimer;
 const undo=[],redo=[];
 function sync(item,[x,z,turn,w,d]){
  const {root,wall,angle,def}=item;
  if(wall){
   const side=wall.name==='Sink';
   const min=side?-half:wall.name==='Entrance'?plan.entranceX+plan.glassWidth/2+.012:plan.westX;
   const max=side?half:plan.eastX;
   const r=wall.length*w/200;
   if(side){x=def[0];z=clamp(z,min+r,max-r)}
   else{z=def[1];x=clamp(x,min+r,max-r)}
   wall.cut.position.set(shell.x(x),0,shell.z(z));
   wall.cut.scale.set(w/100*(side?shell.sz:shell.sx),1,d/100)
  }else{
   x=clamp(x,plan.westX,plan.eastX);z=clamp(z,-half,half)
  }
  item.state=[x,z,turn,w,d];
  const local=root.parent.worldToLocal(V(shell.x(x),shell.z(z)));
  root.position.x=local.x;root.position.z=local.z;
  root.rotation.y=angle+turn*Math.PI/180;
  root.scale.set(w/100,1,d/100);
  root.updateWorldMatrix(true,false);
  const twin=twins.get(root);
  twin.position.copy(root.position);twin.quaternion.copy(root.quaternion);twin.scale.copy(root.scale)
 }
 function setState(item,state){
  if(!edge(item)){sync(item,state);return}
  shell.apply(state);
  for(const piece of items)sync(piece,piece.state)
 }
 function enable(item,on){
  item.root.visible=twins.get(item.root).visible=on;
  if(on){
   const next=items.find(o=>o.index>item.index&&o.category===item.category&&o.root.visible);
   categories[item.category].insertBefore(item.option,next?.option||null)
  }else item.option.remove()
 }
 // Cloning the original template works even after its own instance is removed.
 function instance(template,number,def,state=def){
  const root=template.root.clone(true),original=twins.get(template.root),twin=original.clone(true);
  root.name=twin.name=template.id+' '+number;
  root.visible=twin.visible=true;
  template.root.parent.add(root);original.parent.add(twin);twins.set(root,twin);
  const item={...template,root,index:items.length,def,template:template.index,number,label:template.name+' '+number};
  counts.set(item.id,Math.max(number,counts.get(item.id)));
  items.push(item);register(item);sync(item,state);
  return item
 }
 const tag=$('layout-data'),saved=JSON.parse(tag.textContent);
 if(saved.room)setState(shell.edges[0],saved.room);
 for(const item of items)if(saved[item.index])sync(item,saved[item.index]);
 for(const id of saved.deleted||[])enable(items[id],false);
 for(const [id,n,def,state] of saved.added||[])instance(items[id],n,def,state);
 function bounds(item){
  if(edge(item))return item.bounds();
  const {root,center,size}=item;
  const c=root.localToWorld(center.clone());
  const delta=p=>root.localToWorld(center.clone().add(p)).sub(c);
  return {c,u:delta(V(size.x/2)),v:delta(V(0,size.z/2))}
 }
 function screen(p){
  p.project(camera);return new T.Vector2((1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2)
 }
 function highlight(){
  if(!active)return;
  const {c,u,v}=bounds(current);
  const o=screen(c.clone()),a=screen(u.add(c)).sub(o),b=screen(v.add(c)).sub(o);
  const w=2*a.length()+6,h=Math.max(edge(current)?12:0,2*b.length()+6);
  Object.assign(outline.style,{width:w+'px',height:h+'px',left:(o.x-w/2)+'px',top:(o.y-h/2)+'px',transform:'rotate('+a.angle()+'rad)'})
 }
 function range(name,value){
  $(name).value=Math.round(value);$(name+'Pct').textContent=Math.round(value)+'%'
 }
 function update(){
  const {wall,state,index}=current;
  pick.value=index;
  $('wallSizes').hidden=!edge(current);$('sizes').hidden=!wall;$('turn').hidden=!movable(current);
  $('delete').disabled=$('duplicate').disabled=!movable(current);
  $('restore').title=edge(current)?'Restore the original room perimeter':'Restore the selected item';
  $('restore').querySelector('span').textContent=edge(current)?'Reset room':'Reset item';
  if(edge(current)){
   range('length',current.length);range('wallHeight',state[4])
  }else if(wall){
   $('span').max=wall.name==='Entrance'?100:200;
   range('span',state[3]);range('depth',state[4])
  }
  $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
  $('editHint').textContent=edge(current)?'Drag the wall in or out. Opposite lengths match and all walls share one height.':
   wall?'Drag along the wall. Sizes are relative to the original layout.':'Drag to move or use arrow keys. Drag empty floor to pan.';
  highlight()
 }
 function apply(item,next){
  if(!initial)initial=item.state;
  setState(item,next);update();change(false)
 }
 function refresh(){
  clearTimeout(refreshTimer);
  refreshTimer=setTimeout(()=>{refreshTimer=null;change(true)},220)
 }
 function remember(step){
  undo.push(step);if(undo.length>150)undo.shift();
  redo.length=0;refresh()
 }
 function commit(){
  if(initial&&differs(initial,current.state))remember({item:current,old:initial,next:current.state});
  const refit=drag&&edge(current);
  initial=drag=null;update();
  if(refit)change(false)
 }
 function history(from,to){
  commit();
  const step=from.pop();if(!step)return;
  to.push(step);
  const backward=from===undo;
  if(step.created!==undefined){
   const on=backward?!step.created:step.created;
   enable(step.item,on);current=on?step.item:step.other
  }else{
   current=step.item;setState(current,backward?step.old:step.next)
  }
  update();change(false);refresh()
 }
 function select(item){if(current)commit();current=item;update()}
 pick.onchange=()=>{select(shell.edges.find(o=>o.index===pick.value)||items[Number(pick.value)]);pick.blur()};
 $('undo').onclick=()=>history(undo,redo);
 $('redo').onclick=()=>history(redo,undo);
 $('restore').onclick=()=>{apply(current,current.def);commit()};
 function addFurniture(copy){
  commit();
  const src=copy?current:items[Number(catalog.value)];
  const template=items[src.template??src.index];
  const turn=copy?src.state[2]:0;
  const angle=template.angle+turn*Math.PI/180;
  // Use the same orientation as the new instance, including its parent
  // rotation for office pieces. Correct for off-centre object pivots.
  const orient=v=>v.applyAxisAngle(up,angle).applyQuaternion(template.root.parent.getWorldQuaternion(new T.Quaternion()));
  const {size,center}=template;
  const footprint={u:orient(V(size.x/2)),v:orient(V(0,size.z/2))};
  const occupied=items.filter(i=>i.root.visible).map(bounds);
  const wash=new T.Box3().setFromObject(basin);
  occupied.push({c:wash.getCenter(V()),u:V((wash.max.x-wash.min.x)/2),v:V(0,(wash.max.z-wash.min.z)/2)});
  const preferred=copy?bounds(src).c:V((shell.west+shell.east)/2,(shell.north+shell.south)/2);
  const spot=findSpot(shell,footprint,occupied,preferred);
  const target=spot||V((shell.west+shell.east)/2,(shell.north+shell.south)/2);
  const offset=orient(center.clone());
  const def=[(target.x-offset.x-shell.tx)/shell.sx,(target.z-offset.z-shell.tz)/shell.sz,turn,100,100];
  const item=instance(template,counts.get(template.id)+1,def);
  remember({item,created:true,other:current});current=item;
  update();change(false);
  if(!spot)$('editHint').textContent='No clear gap fits this piece. Drag it from the center to arrange it.'
 }
 $('add').onclick=()=>addFurniture(false);
 $('duplicate').onclick=()=>addFurniture(true);
 $('delete').onclick=()=>{
  commit();
  const other=items.find(o=>o!==current&&o.root.visible&&o.id===current.id)||shell.edges[2];
  remember({item:current,created:false,other});
  enable(current,false);current=other;update();change(false)
 };
 function slider(name,next){
  $(name).oninput=e=>apply(current,next(Number(e.target.value)));
  $(name).onchange=commit
 }
 function adjusted(i,v){
  const next=[...current.state];next[i]=v;return next
 }
 slider('span',v=>adjusted(3,v));slider('depth',v=>adjusted(4,v));
 slider('length',v=>current.resize(v));slider('wallHeight',v=>adjusted(4,v));
 $('ccw').onclick=()=>{apply(current,adjusted(2,current.state[2]+15));commit()};
 $('cw').onclick=()=>{apply(current,adjusted(2,current.state[2]-15));commit()};
 $('save').onclick=()=>{
  commit();
  const changed={},added=[],deleted=[];
  for(const {def,state,index,template,number,root} of items){
   if(template!==undefined){
    if(root.visible)added.push([template,number,def,state])
   }else if(!root.visible)deleted.push(index);
   else if(differs(state,def))changed[index]=state
  }
  if(added.length)changed.added=added;
  if(deleted.length)changed.deleted=deleted;
  if(differs(shell.initial,shell.state))changed.room=shell.state;
  // Start with the untouched file so repeated saves never embed a canvas,
  // duplicated menus, rendered controls or live browser state.
  const seed=tag.outerHTML;
  const original=document.body.dataset.edit?source.replace('<body data-edit="yes">','<body>'):source;
  const html=original.replace(seed,()=>seed.replace(tag.textContent,JSON.stringify(changed)));
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
  link.download='lounge-edited.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  $('editHint').textContent='Open the downloaded HTML to view your layout or edit it again.'
 };
 $('model').onclick=async()=>{
  commit();$('model').disabled=true;$('editHint').textContent='Preparing the model…';
  try{await exportModel();$('editHint').textContent='GLB exported. Use Save HTML to keep editing in your browser.'}
  catch(e){console.error(e);$('editHint').textContent='Export failed. Save HTML to keep your edits.'}
  finally{$('model').disabled=false}
 };
 const ray=new T.Raycaster();
 function point(x,y){
  ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);
  return ray.ray.intersectPlane(ground,V())
 }
 function begin(e){
  if(!active||e.button!==0||e.shiftKey)return;
  const p=point(e.clientX,e.clientY),tolerance=point(e.clientX+(e.pointerType==='touch'?14:7),e.clientY).distanceTo(p);
  let best,area=Infinity;
  // Give the thin perimeter extra pick space outside the room. Furniture
  // and returns inside the wall stay selectable even on a narrow phone.
  for(const item of [...shell.edges,...items]){
   if(!edge(item)&&!item.root.visible)continue;
   const {c,u,v}=bounds(item),offset=p.clone().sub(c);
   const margin=edge(item)?Math.max(tolerance,v.length()):v.length();
   if(Math.abs(offset.dot(u))>u.lengthSq()||Math.abs(offset.dot(v))>margin*v.length())continue;
   const score=edge(item)?(Math.abs(offset.dot(v))<=v.lengthSq()?0:100):u.length()*v.length();
   if(score<area){area=score;best=item}
  }
  document.activeElement.blur();
  if(best){select(best);drag={p,state:best.state}}
 }
 function translate(state,delta){
  if(edge(current))return current.drag(state,delta);
  const [x,z,...rest]=state;
  return [x+delta.x/shell.sx,z+delta.z/shell.sz,...rest]
 }
 function move(e){
  if(!drag)return false;
  const delta=point(e.clientX,e.clientY).sub(drag.p);
  apply(current,translate(drag.state,delta));return true
 }
 function key(e){
  if(e.key==='Escape'){$('edit').click();return true}
  if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){
   $(e.shiftKey||e.key.toLowerCase()==='y'?'redo':'undo').click();e.preventDefault();return true
  }
  if(e.target.matches('input,select'))return true;
  if(movable(current)&&(e.key==='Delete'||e.key==='Backspace')){
   if(e.repeat){e.preventDefault();return true}
   $('delete').click();e.preventDefault();return true
  }
  if(movable(current)&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){
   $('duplicate').click();e.preventDefault();return true
  }
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(!dir)return false;
  const delta=point(100+dir[0],100+dir[1]).sub(point(100,100)).setLength(e.shiftKey?.1:.015);
  apply(current,translate(current.state,delta));commit();e.preventDefault();return true
 }
 function toggle(on){
  active=on;
  if(on)select(current||shell.edges[2]);
  else{
   commit();
   if(refreshTimer){clearTimeout(refreshTimer);refreshTimer=null;change(true)}
  }
  document.body.classList.toggle('editing',on);
  $('panel').hidden=outline.hidden=!on;
  $('edit').setAttribute('aria-pressed',on);$('edit').textContent=on?'View in 3D':'Edit layout'
 }
 return {get draggingWall(){return drag&&edge(current)},get active(){return active},toggle,highlight,begin,move,key,end(){if(drag)commit()}}
}
