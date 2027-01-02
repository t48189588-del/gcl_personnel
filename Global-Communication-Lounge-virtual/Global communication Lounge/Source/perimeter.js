import * as T from 'three';
import plan from './footprint.json';

const width=plan.eastX-plan.westX,depth=plan.depth;
const initial=[plan.westX,plan.eastX,-depth/2,depth/2,100];
const V=(x,z)=>new T.Vector3(x,0,z);

// One rectangle is shared by the four walls. A drag changes one boundary,
// while a length change moves the two endpoints symmetrically.
export function perimeter({rear,front,left,end,base,ceiling,outline,stub,entrance,hall,
                           hallSource,basin,liveMirror,pin,office,twins}){
 const shell={initial,state:initial};
 const names=['Sink wall','Map wall','Window wall','Entrance wall'];
 shell.edges=names.map((label,axis)=>({
  label,axis,index:'wall-'+axis,def:initial,get state(){return shell.state},
  get length(){return 100*(axis<2?shell.sz:shell.sx)},
  bounds(){
   const [west,east,north,south]=shell.state;
   const x=axis<2?shell.state[axis]+(axis===0?-.05:.05):(west+east)/2;
   const z=axis<2?(north+south)/2:shell.state[axis]+(axis===2?-.05:.05);
   return {c:V(x,z),u:axis<2?V(0,(south-north)/2):V((east-west)/2,0),
           v:axis<2?V(.065,0):V(0,.065)}
  },
  drag(state,delta){
   const next=[...state],span=axis<2?width:depth,sign=axis%2?1:-1;
   const length=sign*(state[axis]-state[axis^1]+(axis<2?delta.x:delta.z));
   next[axis]=state[axis^1]+sign*T.MathUtils.clamp(length,span*.65,span*1.7);
   return next
  },
  resize(value){
   const next=[...shell.state],start=axis<2?2:0;
   const mid=(next[start]+next[start+1])/2,r=(axis<2?depth:width)*value/200;
   next[start]=mid-r;next[start+1]=mid+r;
   return next
  }
 }));
 shell.x=x=>shell.tx+x*shell.sx;
 shell.z=z=>shell.tz+z*shell.sz;
 shell.point=p=>p.set(shell.x(p.x),p.y,shell.z(p.z));
 // Keep wall thickness and the depth of the returns independent of wall
 // length. Local X runs along each wall, including the rotated side walls.
 const mounted=[
  [rear,'wall'],[front,'wall'],[left,'side'],[end,'side'],[entrance,'wall'],
  [hall,'hall'],[ceiling,'ceiling'],[base,'floor'],[outline,'floor'],
  [stub,'side'],[pin,'wall'],[basin,'basin'],[liveMirror,'side']
 ].map(([node,kind])=>({node,kind,start:node.position.clone(),twin:node===hall?hallSource:twins.get(node)}));
 const fire=office.getObjectByName('Fire extinguisher'),firePos=fire.getWorldPosition(new T.Vector3());
 shell.apply=state=>{
  const [west,east,north,south,height]=state;
  const sx=(east-west)/width,sz=(south-north)/depth,sy=height/100;
  Object.assign(shell,{state,sx,sz,sy,west,east,north,south,tx:west-plan.westX*sx,tz:north+depth/2*sz});
  for(const {node,kind,start,twin} of mounted){
   shell.point(node.position.copy(start));
   if(kind==='ceiling'){
    node.scale.set(sx,1,sz);node.position.y+=plan.height*(sy-1)
   }else if(kind==='floor')node.scale.set(sx,1,sz);
   else{
    node.position.y*=sy;
    if(kind==='basin'||kind==='side'){
     if(node===basin||node===liveMirror)node.position.x=west+start.x-plan.westX;
     node.scale.set(sz,kind==='basin'?1:sy,1)
    }else node.scale.set(sx,sy,kind==='hall'?sz:1)
   }
   if(twin){twin.position.copy(node.position);twin.scale.copy(node.scale)}
   node.updateWorldMatrix(true,false)
  }
  const pos=shell.point(firePos.clone());
  pos.x=west+firePos.x-plan.westX;
  fire.position.copy(office.worldToLocal(pos));
  twins.get(fire).position.copy(fire.position)
 };
 shell.apply(initial);
 return shell
}
