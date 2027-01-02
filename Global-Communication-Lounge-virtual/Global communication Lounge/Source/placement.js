// All distances are in model metres. The same test covers rotated furniture
// and wall projections: a separating axis must exist on at least one box.
export function findSpot({west,east,north,south}, {u,v}, occupied, preferred) {
  const eps = 1e-9;
  const dx = Math.abs(u.x) + Math.abs(v.x), dz = Math.abs(u.z) + Math.abs(v.z);
  const dot = (a,x,z) => a.x*x + a.z*z;
  const obstacles = occupied.map(({c,u:a,v:b}) => {
    const axes = [];
    for (const edge of [u,v,a,b]) {
      const len = Math.hypot(edge.x,edge.z);
      if (!len) continue;
      const x = edge.x/len, z = edge.z/len;
      if (axes.some(axis => Math.abs(axis.x*z-axis.z*x) < eps)) continue;
      const radius = Math.abs(dot(u,x,z)) + Math.abs(dot(v,x,z))
                   + Math.abs(dot(a,x,z)) + Math.abs(dot(b,x,z));
      axes.push({x,z,mid:dot(c,x,z),radius});
    }
    return axes;
  });

  // Prefer a little space on all sides, but allow a snug fit in a full room.
  for (const gap of [.12,.025,0]) {
    const l = west+dx+gap, r = east-dx-gap, t = north+dz+gap, b = south-dz-gap;
    if (l > r+eps || t > b+eps) continue;
    let best = null, distance = Infinity;
    function consider(x,z) {
      if (x<l-eps || x>r+eps || z<t-eps || z>b+eps) return;
      const d = (x-preferred.x)**2 + (z-preferred.z)**2;
      if (d >= distance) return;
      for (const axes of obstacles) {
        if (axes.every(a => Math.abs(a.x*x+a.z*z-a.mid) < a.radius+gap-eps)) return;
      }
      distance = d;
      best = {x,z};
    }
    consider(Math.max(l,Math.min(r,preferred.x)), Math.max(t,Math.min(b,preferred.z)));
    if (best) return best;

    // The closest free centre must project onto a boundary or lie at a pair
    // of intersecting boundaries. This also finds gaps narrower than a grid.
    const lines = [];
    function boundary(x,z,k) {
      const offset = k - dot(preferred,x,z);
      if (offset*offset >= distance) return;
      consider(preferred.x+x*offset, preferred.z+z*offset);
      for (const a of lines) {
        const det = x*a.z-z*a.x;
        if (Math.abs(det)>eps) consider((k*a.z-z*a.k)/det, (x*a.k-k*a.x)/det);
      }
      lines.push({x,z,k});
    }
    boundary(1,0,l); boundary(1,0,r);
    boundary(0,1,t); boundary(0,1,b);
    for (const axes of obstacles) for (const {x,z,mid,radius} of axes) {
      boundary(x,z,mid-radius-gap);
      boundary(x,z,mid+radius+gap);
    }
    if (best) return best;
  }
  return null;
}
