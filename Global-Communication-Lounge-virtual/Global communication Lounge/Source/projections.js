import plan from './footprint.json';

const {westX,eastX,depth,height,entranceX,glassWidth,windowColumn}=plan;
export const windowLeftEdge=westX+(eastX-westX)*132/1018;
const rightEdge=eastX-(eastX-westX)*109/1018;
const back=-depth/2,front=depth/2;
const skirting=0x34696a;
const face=windowColumn.depth-windowColumn.embed;

// The provisional work surface is a separate editable child of the existing desk.
export function prepSurface({T,group,box},desk){
 const top=new T.Box3().setFromObject(desk.children.find(o=>o.material?.map&&!o.material.transparent),true);
 const join=back+(top.max.z-back)*64/(64+43);
 const edge=top.max.y-top.min.y;
 const pad=group('Possible prep surface',(windowLeftEdge+westX)/2,top.max.y,(join+top.max.z)/2);
 pad.userData.interpretation='Provisional work surface on the left end of the existing table';
 const width=windowLeftEdge-westX, length=top.max.z-join;
 box(pad,0xbec7c2,(top.min.x-windowLeftEdge)/2,-edge/2,0,top.min.x-westX,edge,length,edge/4);
 for(const s of [-1,1]){
   box(pad,s<0?0xdee1d7:0xc6d3d3,s*width/4,edge/20,0,width/2-edge/8,edge/10,length,edge/24).name=s<0?'Work surface left':'Work surface right'
 }
 desk.attach(pad);
 return top.min.z
}

// All four solids live in the room. A low cut through the same pieces is
// substituted only when the viewer hides the enclosing wall or looks down.
export function buildProjections({T,scene,group,box,teal,mint},rear,frontWall,left,deskBack){
 const items=[];
 function projection(name,parent,x,z,angle,length,inset){
   const solid=group('Projection - '+name,x,0,z,angle);
   const cut=group('Section - '+name,x,0,z,angle,scene);
   parent.attach(solid);
   const item={name,solid,cut,parent,length,inset,angle};
   items.push(item);
   const body=(u,width,d,low=0,high=height,embed=0)=>{
     const v=(d-embed)/2;
     box(solid,teal,u,(high+low)/2,v,width,high-low,d+embed,.005).name='Painted wall';
     if(high===height)box(solid,mint,u,height+.002,v,width,.008,d+embed);
     if(low===0){
       const h=name==='Sink'?1.085:.235;
       box(cut,teal,u,h/2,d/2,width,h,d,.004);
       box(cut,0x196a6a,u,h,d/2,width,.012,d);
       box(cut,0x87c9c5,u,h+.008,d-.011,width,.007,.022);
       // Leave the extinguisher signpost clear of the sink-side skirting.
       const trim=name==='Sink'?.001:.008;
       box(solid,skirting,u,.054,d+trim/2,width,.108,trim);
     }
   };
   return {solid,cut,body}
 }
 // The shelf and side table remain at their original approximate positions.
 const leftDepth=deskBack-back-.023;
 const span=windowLeftEdge-westX;
 const a=projection('Window left',rear,westX+span/2,back,0,span,leftDepth);
 a.body(0,span,leftDepth);
 const w=eastX-rightEdge;
 const b=projection('Window right',rear,rightEdge+w/2,back,0,w,face);
 // Use exactly the centre post section, including its small wall embed.
 b.body(0,w,face,0,height,windowColumn.embed);
 // Keep the original two grilles at the new face, flush with the pier.
 const register=group('Window return grilles',5.18-(rightEdge+w/2),0,face,0,b.solid);
 for(let i=0;i<2;i++){
   box(register,0xe1e1d4,0,.653+1.36*i,.009,.375,1.29,.018,.005);
   for(let j=0;j<14;j++)box(register,0x858783,0,.145+j*.073+1.36*i,.022,.315,.047,.009)
 }
 // Leave the existing book display, noticeboard, globe and water station
 // intact within a single recess. The jambs and head have a common face.
 const start=entranceX+glassWidth/2+.012,mid=(start+eastX)/2;
 const bayL=plan.bookcaseX-2.35,bayR=plan.bookcaseX+1.04;
 const reach=plan.returnDepth+plan.nibProjection;
 const entry=projection('Entrance',frontWall,mid,front,Math.PI,eastX-start,reach);
 entry.body(mid-(start+bayL)/2,bayL-start,reach);
 entry.body(mid-(eastX+bayR)/2,eastX-bayR,reach);
 entry.body(mid-(bayL+bayR)/2,bayR-bayL,reach,2.41);
 entry.body(mid-(bayL+bayR)/2,bayR-bayL,.016,0,2.41);
 const power=frontWall.getObjectByName('Entrance power');
 power.position.z=reach;
 power.position.x-=.13;
 entry.solid.attach(power);
 // Replace the small overlapping blocks with one wall return reaching the
 // counter edge. The service lining behind the mirror meets its side face.
 const lip=plan.returnDepth+plan.nibProjection-.003;
 const sink=projection('Sink',left,westX,front-plan.nibSpan/2,Math.PI/2,plan.nibSpan,lip);
 sink.body(0,plan.nibSpan,lip);
 box(sink.solid,0xe3e3dc,plan.nibSpan/2+.006,1.094,lip-.078,.013,.054,.089,.004);
 return items
}
