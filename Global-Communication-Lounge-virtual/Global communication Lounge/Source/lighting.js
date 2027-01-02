import plan from './footprint.json';
// Approximate local ambient occlusion on a small, static 3-D grid. The two
// channels capture nearby contacts and softer shadows over longer distances.
export function bakeLight(T,room,floor,paint,shell) {
 const nx=208,ny=56,nz=128,n=nx*ny*nz, d=16;
 let src=new Float32Array(n),dst=new Float32Array(n);
 const voxels=new Uint8Array(n*2),bounds=new T.Box3();
 const mats=new Set([paint]);
 const shift=new T.Vector3(),stretch=new T.Vector3();
 room.traverse(obj=>{if(obj.material?.isMeshStandardMaterial)mats.add(obj.material)});
 const density=new T.Data3DTexture(voxels,nx,ny,nz);
 density.format=T.RGFormat;density.minFilter=density.magFilter=T.LinearFilter;
 density.unpackAlignment=1;
 function refresh(){
  src.fill(0);dst.fill(0);
  room.updateWorldMatrix(true,true);
  shift.set(shell.tx,0,shell.tz);stretch.set(shell.sx,shell.sy,shell.sz);
  room.traverseVisible(obj=>{
   if(!obj.isMesh||obj.material.transparent)return;
   if(obj.userData.openForm)return;
   if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox();
   bounds.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
   const a=bounds.min.sub(shift).divide(stretch),b=bounds.max.sub(shift).divide(stretch);
   if(b.y<0.035&&a.y>=-.05)return;
   if((b.x-a.x)*(b.y-a.y)*(b.z-a.z)>.9 && a.y>0.01 && b.y<2.45)return;
   const x0=Math.max(0,Math.floor(a.x*d+104)), x1=Math.min(nx-1,Math.floor(b.x*d+104));
   const y0=Math.max(0,Math.floor(a.y*d+4)), y1=Math.min(ny-1,Math.floor(b.y*d+4));
   const z0=Math.max(0,Math.floor(a.z*d+64)), z1=Math.min(nz-1,Math.floor(b.z*d+64));
   const amount=Math.min(1,.25+Math.min(b.x-a.x,b.y-a.y,b.z-a.z)*10);
   for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const idx=x+nx*(y+ny*z);
     src[idx]=Math.max(src[idx],amount)
   }
  });
  function pass(step){
   for(let i=step;i<n-step;i++)dst[i]=(src[i-step]+src[i]*2+src[i+step])*.25;
   const tmp=dst;dst=src;src=tmp
  }
  for(let layer=0;layer<2;layer++){
   for(let s of (layer?[2,3,3]:[1,1])){pass(s);pass(nx*s);pass(nx*ny*s)}
   for(let i=0;i<n;i++)voxels[2*i+layer]=Math.min(255,src[i]*255)
  }
  density.needsUpdate=true
 }
 refresh();
 const inside={value:0,refresh};
 for(const m of mats){
  m.customProgramCacheKey=()=>m===floor?'floor':m.name==='Polished faucet'?'reflective':'room';
  m.onBeforeCompile=shader=>{
   shader.uniforms.occ={value:density};shader.uniforms.indoors=inside;
   shader.uniforms.roomShift={value:shift};shader.uniforms.roomStretch={value:stretch};
   shader.fragmentShader='uniform vec3 roomShift, roomStretch; uniform highp sampler3D occ;\nuniform float indoors;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 wp=(cameraPosition-(vec4(vViewPosition,0.0)*viewMatrix).xyz-roomShift)/roomStretch;
    vec3 N=normalize((vec4(normal,0.0)*viewMatrix).xyz);
    vec3 scaleToGrid=vec3(1./13.,1./3.5,1./8.);
    vec3 coord=(wp+vec3(6.5,.25,4.))*scaleToGrid;
    float tight=texture(occ,coord+N*.097*scaleToGrid).r;
    float wide=texture(occ,coord+N*.255*scaleToGrid).g;
    float contact=clamp(1.10-.93*tight-.7*wide,.48,1.0);
    float side=max(0.,dot(N,vec3(0.,0.,-1.)));
    // Window light and falloff from the two rows of overhead fixtures.
    vec2 nearLight=vec2(wp.x+5.,abs(wp.z)-1.67);
    nearLight.x=mod(nearLight.x+1.175,2.35)-1.175;
    float lightAmount=exp(-.64*dot(nearLight,nearLight));
    float bounce=exp(-.72*max(0.,wp.z+3.6));
    float perimeter=1.-smoothstep(0.,.75,min(${(plan.eastX-plan.westX)/2}-abs(wp.x-${(plan.eastX+plan.westX)/2}),3.6-abs(wp.z)));
    vec3 factor=mix(vec3(1.),vec3(.9,.938,.965)+.16*lightAmount-.065*perimeter+
                     vec3(.3,.38,.49)*bounce*(.4+side),indoors);
    float ceilingFill=smoothstep(2.45,2.85,wp.y);
    factor+=indoors*ceilingFill*(.15+vec3(.39,.4,.43)*exp(-1.4*dot(nearLight,nearLight)));
    // Brighten the wall patches below the lights, keeping furniture distinct.
    float pools=exp(-.91*nearLight.x*nearLight.x-.66*pow(abs(wp.y-2.03),2.));
    factor+=.28*pools*perimeter*indoors;
    outgoingLight*=factor*contact;
    if(diffuseColor.g>diffuseColor.r*2.0 && diffuseColor.b>diffuseColor.r*2.0){
      vec3 stipple=fract(floor(wp*665.)*vec3(.1031,.1030,.0973));
      stipple+=dot(stipple,stipple.yxz+33.33);
      float grain=fract((stipple.x+stipple.y)*stipple.z)-.5;
      outgoingLight*=1.0+.068*grain*(1.-smoothstep(.7,4.,length(vViewPosition)));
    }
    ${m===floor?`
      vec3 viewDir=normalize(wp-cameraPosition);
      vec3 r=reflect(viewDir,vec3(0.,1.,0.));
      vec2 specCoord=wp.xz+r.xz*2.81/max(r.y,.03);
      float sheen=pow(1.-max(0.,r.y),2.);
      vec2 lamp=vec2(mod(specCoord.x+6.175,2.35)-1.175,abs(specCoord.y)-1.67);
      float vignette=(1.-smoothstep(5.6,6.8,abs(specCoord.x)));
      vec2 spread=vec2(1.51,1.04)*lamp;
      outgoingLight+=vec3(.92,.96,1.)*indoors*(.14*exp(-dot(spread,spread))*vignette+.073*sheen)*contact;
    `:''}
    ${m.name==='Polished faucet'?`
    vec3 chromeRay=reflect(normalize(wp-cameraPosition),N);
    vec3 env=mix(vec3(.083,.048,.027),vec3(.87,.94,.98),smoothstep(.31,.35,chromeRay.y));
    env=mix(env,vec3(.049,.21,.242),smoothstep(-.3,-.21,chromeRay.y)*(1.-smoothstep(.18,.24,chromeRay.y)));
    env=mix(env,vec3(.56,.63,.66),1.-smoothstep(-.87,-.5,chromeRay.y));
    env+=.45*smoothstep(.82,.93,cos(14.*chromeRay.z))*smoothstep(-.32,.4,chromeRay.y);
    outgoingLight+=.83*env*contact;
    `:''}
    #include <opaque_fragment>
   `)
  }
 }
 return inside
}
