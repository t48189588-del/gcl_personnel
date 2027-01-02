import plan from './footprint.json';
import {windowLeftEdge} from './projections.js';
import atlas from 'world-atlas/countries-110m.json';
import {feature} from 'topojson-client';

// Static finishes are generated in the browser; no image or network requests.
export function finishes({T,texture,rand,flat,box,mesh,cyl,rod,panel,group,white,black,silver,half,pi,teal,mint,birch,shade}){
 function noise(c,w,h,amount){
   const image=c.getImageData(0,0,w,h);
   for(let k=0;k<image.data.length;k+=4){
    const n=(rand()-.5)*amount;
    for(let j=0;j<3;j++)image.data[k+j]+=n
   }
   c.putImageData(image,0,0)
 }
 const floor=texture(2048,1280,(c,w,h)=>{
  c.fillStyle='#654027';c.fillRect(0,0,w,h);
  const dy=h/51;
  for(let j=0;j<51;j++){
   const y=j*dy;
   for(let x=-Math.floor(rand()*265);x<w;x+=267){
    const tone=35+rand()*13, hue=19+rand()*6;
    c.fillStyle='hsl('+hue+',44%,'+tone+'%)';c.fillRect(x,y,266.4,dy-.35);
    c.save();c.beginPath();c.rect(x,y,267,dy);c.clip();
    for(let k=0;k<50;k++){
      const u=x-40+rand()*250,v=y+rand()*dy;
      c.strokeStyle=k%3?'#46190918':'#ffdbb422';c.lineWidth=.35+rand()*1.1;
      c.beginPath();c.moveTo(u,v);c.bezierCurveTo(u+50,v+rand()*5-2.5,u+120,v+rand()*5-2.5,u+170,v);c.stroke();
    }
    c.fillStyle='#f8c1944a';c.fillRect(x,y,267,.55);c.restore()
   }
  }
  noise(c,w,h,9)
 },{roughness:.4});
 const ceilingMat=texture(1024,512,(c,w,h)=>{
  c.fillStyle='#ebedeb';c.fillRect(0,0,w,h);
  for(let i=0;i<39600;i++){c.fillStyle=rand()<.3?'#53534f64':'#898d8d44';c.fillRect(rand()*w,rand()*h,.25+rand()*1.7,.55+rand())}
  noise(c,w,h,14)
 });
 ceilingMat.map.wrapS=ceilingMat.map.wrapT=T.RepeatWrapping;ceilingMat.map.repeat.set(3,3);
 const rug=texture(512,256,(c,w,h)=>{
  c.fillStyle='#195669';c.fillRect(0,0,w,h);noise(c,w,h,63);
  c.lineWidth=6;c.strokeStyle='#214952';c.strokeRect(0,0,w,h)
 });
 const outside=texture(2048,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6995c2');g.addColorStop(.57,'#ced9df');g.addColorStop(1,'#91a7b4');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.filter='blur(5px)';
  for(let i=0;i<80;i++){
   c.fillStyle=i%2?'#f3f8ff2b':'#6279ab16';c.beginPath();c.ellipse(rand()*w,rand()*240,rand()*201,4+rand()*11,0,0,2*pi);c.fill()
  }
  c.filter='none';
  for(let j=0;j<3;j++){
   const light=35-6*j;
   for(let x=-25;x<w+40;x+=7){
    const y=270+73*j+Math.sin(x/75+j)*15+Math.sin(x/200-j)*27+rand()*29;
    c.fillStyle='hsl('+(152+rand()*14)+',23%,'+light+'%)';c.fillRect(x,y,9,h-y);
    for(let k=0;k<28;k++){c.fillStyle='hsl('+(129+rand()*48)+',25%,'+(light-5+rand()*11)+'%)';c.beginPath();c.arc(x+rand()*50-25,y+rand()*50-26,1+rand()*12,0,2*pi);c.fill()}
   }
  }
  c.fillStyle='#90a5ad';c.fillRect(0,373,780,130);c.fillStyle='#75858f';c.fillRect(0,370,780,7);
  for(let x=0;x<765;x+=88){c.fillStyle='#536572';c.fillRect(x,390,75,56);c.fillStyle='#b8bec1';c.fillRect(x+36,390,4,56)}
  for(let j=0;j<23;j++){
   let x=rand()*w; c.strokeStyle='#273d37';c.lineWidth=4;c.beginPath();c.moveTo(x,512);c.lineTo(x-7,230+rand()*170);c.stroke();
   for(let i=0;i<155;i++){
    const a=rand()*2*pi,r=Math.sqrt(rand())*100;
    c.fillStyle='hsl('+(115+rand()*45)+',24%,'+(12+rand()*18)+'%)';c.beginPath();c.arc(x+r*Math.sin(a),370+r*Math.cos(a)+30*Math.sin(x),rand()*9,0,2*pi);c.fill()
   }
  }
  noise(c,w,h,11);
 },{emissive:0x141a20});
 function windows(rear){
  for(const [a,b] of [[windowLeftEdge,-.27],[.19,4.85]]){
   const x=(a+b)/2,w=b-a;
   box(rear,teal,x,.392,-.075,w,.784,.15);box(rear,teal,x,2.63,-.075,w,.44,.15);
   box(rear,mint,x,2.85,-.075,w,.028,.154);
   const view=panel(rear,outside,x,1.59,-.132,w,1.66);
   const uv=view.geometry.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setX(i,(a-plan.windowStart+uv.getX(i)*w)/(4.85-plan.windowStart));
   for(let y of [.795,2.399]){
    box(rear,0x272c2e,x,y,-.036,w,.072,.102);
    box(rear,0x555452,x,y+.024,.017,w,.013,.007)
   }
   for(let j=0;j<=4;j++){
    const u=a+.023+(w-.046)*j/4;
    box(rear,0x222423,u,1.59,-.042,.048,1.6,.106);
    box(rear,0x4c4a47,u-.016,1.59,.013,.011,1.6,.005);
    if(j%2===1)box(rear,black,u,1.377,.024,.034,.161,.036,.009);
   }
   box(rear,0xceb493,x,.767,.023,w,.037,.223);
   box(rear,0xedefea,x,2.467,.054,w,.038,.097);
   for(let u of [a+.112,b-.112]){
    for(let j=0;j<9;j++)box(rear,j%2===0?0xf5f5f2:0xe1e5e7,u-.082+j*.019,1.605,.07,.021,1.686,.064).rotation.y=.22;
    rod(rear,0xe8e1dc,[u+.118,2.46,.096],[u+.118,1.06,.096],.004);
    rod(rear,0xe8e1dc,[u+.15,2.46,.096],[u+.15,1.06,.096],.004)
   }
  }
  const {depth,embed}=plan.windowColumn;
  box(rear,teal,-.04,plan.height/2,depth/2-embed,.46,plan.height,depth).name='Center window column';
  const clock=texture(384,384,(c,w,h)=>{
    c.fillStyle='#faf9f4';c.fillRect(0,0,w,h);c.translate(192,192);c.fillStyle='#202b32';c.font='bold 31px Arial';c.textAlign='center';c.textBaseline='middle';
    for(let j=0;j<60;j++){c.rotate(pi/30);c.fillRect(-1.5,-180,3,j%5===4?16:7)}
    for(let j=1;j<13;j++)c.fillText(j,139*Math.sin(j*pi/6),-139*Math.cos(j*pi/6))
   });
  cyl(rear,0x3c3e43,-.04,2.275,.312,.178,.052).rotation.x=half;
  mesh(rear,new T.CircleGeometry(.162,48),clock,-.04,2.275,.342);
  rod(rear,black,[-.04,2.275,.348],[-.057,2.417,.348],.005);rod(rear,black,[-.04,2.275,.348],[.05,2.24,.348],.007);
  const poster=texture(256,384,(c,w,h)=>{
    c.fillStyle='#fffeef';c.fillRect(0,0,w,h);c.fillStyle='#1b577e';c.font='bold 22px Arial';c.fillText('LANGUAGE CLUB',14,33);
    c.drawImage(map.map.image,12,50,230,150);
    for(let j=0;j<10;j++){c.fillStyle=['#a74b5e','#326e9c','#daa338','#6eab9b','#985142'][j%5];c.fillRect(12+j%5*47,222+Math.floor(j/5)*74,39,55)}
  });
  panel(rear,poster,-.04,1.409,.295,.355,.542);

 }
 // Draw physical reference map from public-domain Natural Earth outlines.
 const map=texture(1536,864,(c,w,h)=>{
   c.fillStyle='#ece7d3';c.fillRect(0,0,w,h);c.fillStyle='#a4c5d6';c.fillRect(20,48,w-40,h-86);
   c.save();c.translate(20,48);c.scale((w-40)/360,(h-86)/180);
   c.lineWidth=.21;c.strokeStyle='#e9eee4bf';
   for(let x=0;x<360;x+=15){c.beginPath();c.moveTo(x,0);c.lineTo(x,180);c.stroke()}
   for(let y=0;y<180;y+=15){c.beginPath();c.moveTo(0,y);c.lineTo(360,y);c.stroke()}
   const countries=feature(atlas,atlas.objects.countries).features;
   for(const f of countries){
    const land=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
    c.fillStyle=['#c7bd8e','#d6c692','#a8b788','#e1cea5','#c4c4a1','#e6d7b6','#c2b995'][Math.floor(rand()*7)];
    c.strokeStyle='#726449';c.lineWidth=.12;
    for(const polygon of land){
     c.beginPath();for(const ring of polygon){ring.forEach(([x,y],i)=>i?c.lineTo(180+x,90-y):c.moveTo(180+x,90-y));c.closePath()}c.fill('evenodd');c.stroke()
    }
   }
   c.restore();c.fillStyle='#615743';c.textAlign='center';c.font='bold 22px Georgia';c.fillText('W O R L D    M A P',w/2,32);
   c.font='bold 12px Arial';for(let [s,x,y] of [['ASIA',1116,269],['AFRICA',836,417],['EUROPE',799,202],['AUSTRALIA',1320,551],['SOUTH AMERICA',518,507],['NORTH AMERICA',344,226],['ANTARCTICA',770,790]])c.fillText(s,x,y);
   noise(c,w,h,19)
 });
 function ceiling(g){
  box(g,ceilingMat,(plan.eastX+plan.westX)/2,2.919,0,plan.eastX-plan.westX,.14,7.49);
  const light=new T.MeshBasicMaterial({color:0xffffff});
  for(let x=-5;x<6;x+=2.35)for(let z of [-1.67,1.67]){
   box(g,0x969898,x,2.838,z,.374,.024,1.213);
   box(g,0xe6e6df,x,2.824,z,.357,.017,1.2);
   box(g,light,x,2.811,z,.313,.012,1.155)
  }
  for(let x of [-4.26,-1.14,1.29,4.05])for(let z of [-.67,1]){
    const u=x-.32;
    box(g,0xbabdbb,u,2.842,z,.395,.018,.394);
    for(let i=0;i<4;i++){
     box(g,0x484f55,u,2.834-.009*i,z,.341-.073*i,.012,.341-.073*i);
     box(g,0xc6c4bd,u,2.826-.009*i,z,.312-.073*i,.009,.312-.073*i)
    }
  }
  for(let x of [-4.9,-1.57,.595,4.52]){
   cyl(g,0xc9c4b9,x,2.824,.23,.064,.043);
   box(g,0xadafab,x,2.845,-2.57,.534,.01,.546);
   box(g,0xe4e6e1,x,2.838,-2.57,.514,.01,.526)
  }
  for(let x of [-4.23,-1.41,1.75,4.91]){
   const a=x===-4.23?windowLeftEdge:x-1.31;
   for(let k of [-.038,.038])box(g,0x596167,(a+x+1.31)/2,2.844,-3.21+k,x+1.31-a,.014,.033)
  }
  cyl(g,black,2.37,2.723,-.64,.027,.243);
  box(g,0x49505a,2.37,2.821,-.64,.172,.04,.216);
  box(g,0xdedfd9,2.37,2.549,-.64,.29,.13,.39,.019);
  cyl(g,0x414244,2.515,2.55,-.54,.043,.025).rotation.z=half;
  cyl(g,0xa4bdc4,2.529,2.55,-.54,.033,.01).rotation.z=half;
  for(let i=0;i<8;i++)box(g,0x4f5552,2.224,2.55,-.797+i*.017,.009,.073,.006);
  box(g,0xe8e9e4,5.879,2.726,-1.374,.137,.13,3.46,.022);
  box(g,black,5.89,2.654,-1.374,.044,.015,3.37)
 }
 function tatami(){
  const g=group('Raised tatami area',-1.64,0,-2.651);
  box(g,0xce9966,0,.136,0,2.727,.261,1.814,.008);
  box(g,0x855834,0,.028,0,2.717,.053,1.819);
  for(let i=0;i<3;i++)box(g,0xdeae78,(i-1)*.904,.148,.91,.899,.208,.008);
  const tat=texture(1024,512,(c,w,h)=>{
    c.fillStyle='#e3c48c';c.fillRect(0,0,w,h);
    for(let x=1;x<w;x+=2){c.fillStyle='rgba(113,81,26,'+rand()*.41+')';c.fillRect(x,0,.93,h)}
    for(let y=0;y<h;y+=8){c.fillStyle='#ac824948';c.fillRect(0,y,w,.9);c.fillStyle='#fffada50';c.fillRect(0,y+1,w,.88)}
    for(let y of [0,h-16]){
     c.fillStyle='#77702e';c.fillRect(0,y,w,16);
     for(let x=0;x<w;x+=16){c.save();c.translate(x,y+8);c.rotate(pi/4);c.fillStyle='#cfc073';c.fillRect(-4,-4,8,8);c.fillStyle='#a69d46';c.fillRect(-2,-2,4,4);c.restore()}
    }
    noise(c,w,h,13)
  });
  for(const [x,z,r] of [[-.9,0,half],[.45,.45,0],[.45,-.45,0]]){
   const mat=group('Woven rush mat',x,0,z,r,g);
   box(mat,0x958340,0,.288,0,1.799,.047,.899,.005);flat(mat,tat,0,.312,0,1.798,.898)
  }
  shade(g,0,0,4.37,2.81);
 }
 return {floor,map,rug,windows,ceiling,tatami}
}
