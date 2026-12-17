window.CakeGeometry = (T) => {
function organic(g,amount=.035){const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);let d=1+amount*(.55*Math.sin(x*17+y*11)*Math.cos(z*13-y*8)+.3*Math.sin(x*47+z*31)*Math.cos(y*39)+.15*Math.sin(x*91+y*73+z*67));p.setXYZ(i,x*d,y*d,z*d)}g.computeVertexNormals();return g}
function loaf(w,h,d){return organic(new T.BoxGeometry(w,h,d,80,32,48),.027)}
function wedge(w,h,d){let s=new T.Shape();s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(-w*.12,d/2);s.closePath();let g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:3,steps:8});g.rotateX(-Math.PI/2);g.translate(0,-h/2,0);return organic(g,.018)}
function dome(r){let pts=[];for(let i=0;i<=48;i++){let t=i/48*Math.PI/2;pts.push(new T.Vector2(r*Math.cos(t),r*.65*Math.sin(t)))}return organic(new T.LatheGeometry(pts,128),.055)}
return {organic,loaf,wedge,dome};};
