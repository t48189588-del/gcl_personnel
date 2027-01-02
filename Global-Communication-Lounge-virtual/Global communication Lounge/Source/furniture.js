// All dimensions in metres, in local coordinates for each piece of furniture.
export function furniture(api) {
  const { T,group,box,cyl,rod,panel,flat,texture,shade,white,black,
    navy,blue,teal,lime,orange,red,half,pi,rand,colors,mesh }=api;
  const nylon=0x242932, rubber=0x313139, iron=0x686f73;
  const metal=new T.MeshStandardMaterial({color:0xbfc5c8,metalness:.33,roughness:.35});
  const laminate=new T.MeshStandardMaterial({color:0xf3f3ee,roughness:.44});
  const walnut=texture(768,256,(c,w,h)=>{
    c.fillStyle='#743f2c';c.fillRect(0,0,w,h);
    for(let i=0;i<1200;i++){
      const y=rand()*h;
      c.strokeStyle=i%3?'#ffe3b512':'#280b0c20';c.lineWidth=.45+rand();
      c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.32,y+rand()*5,w*.75,y-rand()*7,w,y+rand()*5);c.stroke()
    }
  },{roughness:.35});

  // A contoured stacking-chair back, a narrow separate rim and a scooped seat.
  // Sweeping a rounded profile around the perimeter keeps the corners smooth.
  function shell(layers,kind) {
    const p=[],uv=[],tri=[],segments=32;
    for(let j=0;j<layers.length;j++){
      const [radius,offset]=layers[j];
      for(let i=0;i<segments;i++){
        const a=2*pi*i/segments;
        const f=x=>Math.sign(x)*Math.pow(Math.abs(x),.41)*radius;
        const u=f(Math.cos(a)),v=f(Math.sin(a)),idx=j*segments+i,next=j*segments+(i+1)%segments;
        if(kind==='seat')p.push(.231*u,.215*v,offset+.013*u*u-.019*v**6-.007*v);
        else p.push(.238*u*(1+.052*v-.052*(1-v*v)),.166*v,offset-.042*u*u+.017*v*v+.039*v);
        uv.push((1+u)/2,(1+v)/2);
        if(j)tri.push(idx-segments,idx,next,next,next-segments,idx-segments);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri);g.computeVertexNormals();return g
  }
  const cushion=shell([[0,.032],[.52,.032],[.9,.032],[.98,.023],[1,.007],[.99,-.008],[.92,-.02],[0,-.025]],'seat');
  const rim=shell([[.895,-.009],[.905,.008],[.925,.014],[.98,.014],[1,.008],[1,-.009],[.98,-.016],[.924,-.016],[.895,-.009]]);
  const fabric=shell([[0,0],[.32,0],[.64,0],[.92,0]]);
  const plastic=shell([[0,.01],[.5,.01],[.91,.01],[.993,.014],[1,.009],[.997,-.009],[.95,-.013],[.56,-.011],[0,-.011]]);
  const weave=texture(512,384,(c,w,h)=>{
    c.fillStyle='#eee';c.fillRect(0,0,w,h);c.fillStyle='#777';
    for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){
      const x=i+(j%8?1:0);c.clearRect(x,j,2,2);c.fillRect(x,j+2,2,1)
    }
  },{side:T.DoubleSide,alphaTest:.46,roughness:.85});
  const fabrics=colors.map(color=>{const m=weave.clone();m.color.setHex(color);return m});
  const wheel=new T.CylinderGeometry(1,1,1,10);
  function caster(g,x,z,s,r=.027){
    const tire=mesh(g,wheel,rubber,x,r,z);
    tire.scale.set(r,r*1.31,r);tire.rotation.z=half;
    const hub=mesh(g,wheel,iron,x+s*r*.68,r,z);hub.scale.set(r*.47,.003,r*.47);hub.rotation.z=half;
    box(g,nylon,x,2*r,z,.029,.025,.029);
    shade(g,x,z,.142,.128,.007)
  }
  function chair(x,z,rotation=0,n=0){
    const g=group('Chair',x,0,z,rotation),k=n%colors.length,col=colors[k];
    g.seatColor=['Blue mesh','Red mesh','Lime mesh','Orange','Navy','Lime','Blue mesh','Red'][k];
    const shellBack=k===3||k===4||k===5||k===7;
    mesh(g,cushion,col,0,.431,0).rotation.x=-half;
    box(g,nylon,0,.392,.018,.398,.034,.357,.016);
    if(shellBack)mesh(g,plastic,col,0,.691,.222);
    else {
      mesh(g,rim,nylon,0,.691,.222);
      mesh(g,fabric,fabrics[k],0,.691,.222);
    }
    for(let s of [-1,1]){
      rod(g,nylon,[.178*s,.417,.146],[.18*s,.582,.181],.014);
      rod(g,nylon,[.179*s,.54,.178],[.199*s,.636,.178],.013);
      for(let j of [-1,1]){
        const a=[s*(j>0?.227:.205),.058,j*.212],b=[s*(j>0?.195:.173),.411,-j*.136];
        rod(g,metal,a,b,.0155);caster(g,a[0],a[2],s);
      }
      rod(g,iron,[s*.164,.241,.012],[s*.229,.241,.012],.017);
      rod(g,nylon,[s*.161,.401,-.18],[s*.161,.401,.191],.019)
    }
    shade(g,0,0,.88,.81);
    return g
  }
  function table(x,z,w,d,label='Table',finish=white){
    const g=group(label,x,0,z),dark=finish!==white;
    shade(g,0,0,w*1.51,d*1.49,.004);
    box(g,dark?0x572b1e:0xc8c9c8,0,.718,0,w-.006,.014,d-.006,.006);
    box(g,dark?walnut:laminate,0,.737,0,w,.026,d,.011);
    const length=Math.max(w,d),depth=Math.min(w,d);
    const frame=group('Folding frame',0,0,0,d>w?half:0,g);
    box(frame,dark?0x542e25:metal,0,.679,0,length-.2,.058,.073,.005);
    for(let s of [-1,1]){
      const u=(length/2-.127)*s;
      if(dark){
        for(let p of [-1,1])box(frame,0x392e29,u,.357,p*(depth/2-.081),.044,.712,.044,.005)
      } else {
        box(frame,metal,u,.693,0,.078,.042,depth-.137,.005);
        box(frame,metal,u,.088,0,.051,.057,depth-.107,.007);
        box(frame,metal,u,.398,0,.054,.618,.069,.008);
        box(frame,iron,u,.128,0,.056,.032,.071,.004);
        for(let p of [-1,1]){
          caster(frame,u,(depth/2-.09)*p,s,.029);
          rod(frame,iron,[u,.594,0],[u,.686,p*.173],.012)
        }
      }
    }
    return g
  }
  const notices=texture(640,960,(c,w,h)=>{
    c.fillStyle='#e7ddc4';c.fillRect(0,0,w,h);
    function text(label,x,y,max,size=23,col='#163640'){
      c.fillStyle=col;c.font='bold '+size+'px Arial';c.fillText(label,x,y,max)
    }
    const palette=['#286489','#05776f','#bf664b','#edae36','#59848a','#265268'];
    c.fillStyle='#fff9e9';c.fillRect(9,10,622,111);
    text('GLOBAL COMMUNICATION',30,51,520,31);text('LOUNGE',30,105,410,54);
    for(let n=0;n<6;n++){
      c.fillStyle=palette[n];c.beginPath();c.arc(354+46*n,85,19,0,2*pi);c.fill()
    }
    for(let i=0;i<6;i++){
      c.save();c.translate(13+i%2*309,137+Math.floor(i/2)*271);
      c.fillStyle='#fff';c.fillRect(0,0,300,264);
      c.fillStyle=palette[i];c.fillRect(8,8,284,44);
      text(['LANGUAGE','CONVERSATION','EVENTS','CULTURE','CALLIGRAPHY','INFORMATION'][i],18,40,260,26,'#fff');
      c.fillStyle='#e5e6db';c.fillRect(9,61,282,94);
      for(let l=0;l<6;l++){
        c.fillStyle=palette[(l+i)%6];c.beginPath();c.arc(31+47*l,113+12*Math.sin(i+l),18+3*Math.sin(l),0,2*pi);c.fill()
      }
      for(let j=0;j<8;j++){
        c.fillStyle=j%3?'#91a3aa':'#5b747b';c.fillRect(14,167+j*11,160+rand()*46,4)
      }
      c.fillStyle=palette[i];c.fillRect(227,174,57,57);
      c.restore()
    }
  });
  function makeBoard(x,z,r=0,flyers=false){
    const g=group(flyers?'Entrance notices':'Whiteboard',x,0,z,r);
    const w=flyers?.79:1.26,h=flyers?1.15:.906,y=flyers?1.175:1.308,u=w/2-.04;
    const frame=group('Board',0,y,0,0,g);
    if(flyers)frame.rotation.x=-.143;
    box(frame,metal,0,0,0,w,h,.037,.015);
    box(frame,0xf3f3ee,0,0,0,w-.043,h-.043,.04,.008);
    if(flyers){
      panel(frame,notices,0,0,.021,w-.077,h-.074);
      for(let i=-1;i<=1;i++)cyl(frame,nylon,.273*i,h/2-.056,.026,.02,.013).rotation.x=half
    }else{
      box(frame,metal,0,-h/2,.037,w-.09,.024,.123,.009);
      for(let i=0;i<3;i++){
        rod(frame,white,[i*.16-.47,-h/2+.024,.059],[i*.16-.34,-h/2+.024,.059],.011);
        rod(frame,[black,red,blue][i],[i*.16-.47,-h/2+.024,.059],[i*.16-.441,-h/2+.024,.059],.012)
      }
      box(frame,navy,.338,-h/2+.036,.052,.135,.047,.057,.01);
      for(let i=0;i<3;i++)cyl(frame,[red,blue,lime][i],w/2-.074,h/2-.076-i*.052,.03,.019,.012).rotation.x=half
    }
    for(let s of [-1,1]){
      const a=s*u;
      box(g,metal,a,.088,0,.046,.042,.538,.007);
      for(let p of [-1,1])caster(g,a,p*.223,s,.033);
      if(flyers){
        rod(g,metal,[a,.09,.224],[a,1.707,-.114],.018);
        rod(g,metal,[a,.09,-.22],[a,1.206,-.043],.018)
      }else{
        box(g,metal,a,.478,0,.037,.79,.044);
        cyl(g,iron,a,.85,0,.039,.092,.02);
      }
    }
    rod(g,metal,[-u,.353,0],[u,.353,0],.016);
    shade(g,0,0,w*1.55,.89);
    return g
  }

  function calligraphy(parent){
    const g=group('Calligraphy supplies',0,.75,0,0,parent);
    // The papers face the two seats on the far side of the table.
    const ink=0x191822, bamboo=0x9b5a29, paper=0xfffdf4;
    const paperArt=texture(360,500,(c,w,h)=>{
      c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);
      c.translate(w,h);c.rotate(pi);
      c.fillStyle='#191822';
      // Four brush strokes of 水.
      for(const path of [
        'M151 52 Q177 49 203 70 L193 112 L195 394 Q195 436 159 451 Q154 420 92 389 Q155 404 163 388 L164 99 Q167 70 151 52',
        'M26 196 Q50 204 118 171 L149 194 Q127 289 10 367 Q84 274 103 203 L53 225Z',
        'M267 102 Q307 123 307 148 Q266 184 201 216 L259 138Z',
        'M193 156 Q247 278 351 323 L304 354 Q230 298 193 182Z'
      ])c.fill(new Path2D(path));
      c.strokeStyle='#a44535';c.lineWidth=6;c.strokeRect(283,408,36,36);c.strokeRect(294,417,10,17)
    });
    for(let s of [-1,1]){
      const station=group('Practice sheet',s*.491,0,-.239,-s*.039,g);
      box(station,0x242332,0,.003,0,.362,.006,.504,.003);
      box(station,paper,0,.007,0,.26,.004,.372);
      if(s===1)flat(station,paperArt,0,.0093,0,.26,.372);
      box(station,black,0,.017,-.173,.233,.016,.022,.004);
      box(station,metal,0,.023,-.173,.17,.005,.022);
      box(station,ink,-s*.245,.013,.072,.102,.026,.158,.01);
      box(station,0x47434b,-s*.245,.027,.072,.087,.008,.137,.004);
      cyl(station,0x111018,-s*.245,.032,.098,.041,.003);
      const pen=group('Bamboo brush',-s*.244,.046,.096,-s*.26,station);
      rod(pen,bamboo,[0,0,-.234],[0,0,-.044],.0064);
      rod(pen,ink,[0,0,-.044],[0,0,-.02],.0076);
      const tip=mesh(pen,new T.ConeGeometry(.008,.039,10),ink,0,0,0);tip.rotation.x=half;
      const cupX=s*.15;
      cyl(g,0xe8e1d4,cupX,.049,.072,.043,.098);
      cyl(g,0xb2ac9e,cupX,.099,.072,.038,.003);
      for(let i=0;i<3;i++){
        const u=cupX+s*.016*(i-1),v=.072+(i-1)*.011;
        rod(g,i===2?ink:bamboo,[u,.098,v],[cupX+.077*(i-1),.234-.018*i,.046+rand()*.058],.005)
      }
    }
    box(g,0x30333b,0,.072,-.108,.061,.144,.056,.009);
    box(g,paper,0,.069,-.108,.062,.061,.057,.005);
    cyl(g,0x4c884c,0,.155,-.108,.023,.033);
    const tissues=group('Tissues',-.263,0,.419,-.084,g);
    box(tissues,0xedd264,0,.039,0,.224,.078,.121,.004);
    box(tissues,paper,0,.079,0,.222,.003,.119);
    box(tissues,0xa18c52,0,.081,0,.145,.003,.025);
    for(let i=0;i<2;i++){
      const fold=box(tissues,white,.004*i,.114,.013*(i?1:-1),.128,.074,.002);fold.rotation.x=i?.38:-.28;fold.rotation.z=i?.099:-.093
    }
    const tent=group('Table sign',-.884,0,.435,.137,g);
    for(let s of [-1,1])box(tent,0xfff7d3,0,.044,s*.025,.214,.103,.002).rotation.x=-s*.525;
    const title=texture(512,192,(c,w,h)=>{
      c.fillStyle='#fff7d3';c.fillRect(0,0,w,h);
      c.fillStyle='#ac4c36';c.fillRect(24,29,13,133);
      c.font='bold 56px Arial';c.fillStyle='#26393f';c.fillText('CALLIGRAPHY',57,116,430)
    });
    panel(tent,title,0,.045,.027,.207,.093).rotation.x=-.525;
    box(g,navy,-.85,.022,-.321,.192,.044,.117,.016).rotation.y=.162;
    box(g,paper,.835,.011,-.215,.211,.022,.297).rotation.y=-.065;
    return g
  }
  return {chair,table,calligraphy,makeBoard}
}
