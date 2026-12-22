/* The 3D you: every shape here is modelled in code, so there is no model file to load. */
{
const T=window.THREE, still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, mixn=(a,b,t)=>a+(b-a)*t;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const onScreen=(el,draw)=>{let on=false,raf=0;const tick=t=>{raf=0;draw(t/1000);if(on&&!still)raf=requestAnimationFrame(tick)},kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const seen=new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;if(on)kick()});seen.observe(el);const sized=new ResizeObserver(kick);sized.observe(el);return kick};

function makeRenderer(cv){const r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;return r}
function studio(r,scene){const s=new T.Scene(),add=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new T.Color('#0c1420');add('#fff1e0',7,-5,5,6,5,4);add('#5eead4',2.2,6,2,-6,3,7);add('#5eead4',1.8,-6,1,-6,3,7);add('#ffffff',2,0,8,0,8,8);
 const p=new T.PMREMGenerator(r);scene.environment=p.fromScene(s,.04).texture}
function size(r,cam,cv){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.floor(w*d)||cv.height!==Math.floor(h*d)){r.setPixelRatio(d);r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}return[w,h]}
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};

/* ---------- Shape helpers ---------- */
const g2=(d,cx,cy,sx,sy)=>Math.exp(-(((d.x-cx)/sx)**2)-(((d.y-cy)/sy)**2));
const pair=(d,cx,cy,sx,sy)=>g2(d,cx,cy,sx,sy)+g2(d,-cx,cy,sx,sy);
function face(d){ // unit direction -> point on the head
 const f=sm(0,.4,d.z),y=d.y;
 const b=f*(.07*g2(d,0,0,.085,.2)+.16*g2(d,0,-.29,.115,.1)+.085*pair(d,.135,-.325,.06,.055)-.075*pair(d,.37,.01,.17,.1)+.04*pair(d,.33,.16,.24,.06)+.05*pair(d,.52,-.17,.15,.14)+.035*g2(d,0,-.55,.32,.12)-.02*g2(d,0,-.69,.22,.04)+.085*g2(d,0,-.84,.27,.12));
 const w=.735-.085*sm(-.1,-.85,y)+.055*pair(d,.62,-.52,.2,.2);
 return new T.Vector3(d.x*w+d.x*b*.5,y*(y<0?1.15:1.04),d.z*(d.z>0?.85:.93)+b)}
const at=(x,y,lift=0)=>{const d=new T.Vector3(x,y,Math.sqrt(Math.max(0,1-x*x-y*y)));return face(d).addScaledVector(d,lift)};
function warp(geo,f){const p=geo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const q=f(v,i);p.setXYZ(i,q.x,q.y,q.z)}geo.computeVertexNormals();
 return geo}
function grid(nu,nv,f){const pos=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);pos.push(p.x,p.y,p.z);uv.push(i/nu,j/nv);if(i<nu&&j<nv){const a=j*(nu+1)+i,b=a+nu+1;ix.push(a,b,a+1,b,b+1,a+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
/* A tube whose thickness changes along its length. */
function limb(pts,radii,nu=20,nv=40,cap=true){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),fr=c.computeFrenetFrames(nv,false);
 const R=t=>{const s=t*(radii.length-1),i=Math.min(radii.length-2,Math.floor(s)),k=s-i;return mixn(radii[i],radii[i+1],k*k*(3-2*k))};
 return grid(nu,nv,(u,v)=>{const j=Math.round(v*nv),a=u*Math.PI*2,p=c.getPointAt(v),e=cap?Math.sqrt(Math.min(1,Math.min(v,1-v)*nv/2.5)):1,r=R(v)*e;return p.addScaledVector(fr.normals[j],-Math.cos(a)*r).addScaledVector(fr.binormals[j],Math.sin(a)*r)})}
/* Stacked ovals: [height, half-width, half-depth]. gap leaves the front open, for the shirt. */
function loft(rings,grow=0,gap=()=>0,nu=72,nv=60){const c=[0,1,2].map(k=>new T.CatmullRomCurve3(rings.map((r,i)=>new T.Vector3(i,r[k],0))));
 return grid(nu,nv,(u,v)=>{const [y,a,b]=c.map(q=>q.getPoint(v).y),o=gap(v),t=o+u*(2*Math.PI-2*o);return new T.Vector3(Math.sin(t)*(a+grow),y,Math.cos(t)*(b+grow))})}

/* Joins many small shapes into one so they draw in a single pass. */
function join(list){const pos=[],nor=[],ix=[];let o=0;list.forEach(g=>{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}for(let i=0;i<g.index.count;i++)ix.push(g.index.getX(i)+o);o+=p.count});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);return g}

function build(){
 const all=new T.Group(),head=new T.Group(),M=(o)=>new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.55,...o});
 const add=(p,g,m,f)=>{const o=new T.Mesh(g,m);f&&f(o);p.add(o);return o};
 const SK='#a9694a',skin=M({color:SK,roughness:.52}),black=M({color:'#0d0a09',roughness:.68,envMapIntensity:.45});

 const beardAt=d=>{const jaw=.5*sm(0,.2,(-.52+.62*d.x*d.x)-d.y),tash=.95*g2(d,0,-.435,.25,.042),side=.8*pair(d,.36,-.56,.055,.13),chin=.95*g2(d,0,-.82,.3,.13)+.6*g2(d,0,-.675,.07,.04);return cl(Math.max(jaw,tash,side,chin)*(1-.95*g2(d,0,-.565,.27,.062))*sm(-1.05,-.86,d.y))};
 // Head, with stubble and warmth painted per vertex
 const hg=new T.SphereGeometry(1,220,170),cols=[],base=new T.Color(SK),beard=new T.Color('#33231c'),warm=new T.Color('#c8604a'),c=new T.Color();
 const src=hg.attributes.position.clone();warp(hg,face);const d=new T.Vector3();
 for(let i=0;i<src.count;i++){d.fromBufferAttribute(src,i).normalize();const f=sm(-.25,.15,d.z);
  const b=beardAt(d)*f;
  c.copy(base).lerp(warm,.2*sm(0,1,pair(d,.5,-.17,.17,.13)*f)+.18*g2(d,0,-.29,.13,.09)*f).lerp(beard,b*.74);cols.push(c.r,c.g,c.b)}
 hg.setAttribute('color',new T.Float32BufferAttribute(cols,3));add(head,hg,M({vertexColors:true,roughness:.62,envMapIntensity:.4}));

 // Short beard hairs over the painted shadow
 {const hs=[],v=new T.Vector3(),n=new T.Vector3(),o=new T.Object3D();for(let i=0;i<9000&&hs.length<2600;i++){v.set((rnd()-.5)*1.7,-.35-rnd()*.62,0);const k=1-v.x*v.x-v.y*v.y;if(k<.02)continue;v.z=Math.sqrt(k);if(rnd()>beardAt(v)*sm(0,.3,v.z)*1.1)continue;const p=face(v);n.copy(v).multiplyScalar(.75);n.y-=.75;o.position.copy(p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n.normalize());o.scale.setScalar(.7+rnd()*.7);o.updateMatrix();hs.push(o.matrix.clone())}
  const im=new T.InstancedMesh(new T.ConeGeometry(.0045,.045,4),black,hs.length);hs.forEach((m,i)=>im.setMatrixAt(i,m));head.add(im)}

 // Closed, relaxed smile
 const W=.34,mid=t=>-.572+.06*t*t-.008*Math.cos(t*5),lip=(c)=>M({color:c,roughness:.42,side:2});
 const lips=(edge,lift)=>grid(44,12,(u,v)=>{const t=u*2-1,e=Math.pow(Math.max(0,1-t*t),.7);return at(t*W,mid(t)+edge(t,e)*v,.004+lift*Math.sin(Math.PI*Math.min(1,v*.92+.08))*e)});
 add(head,lips((t,e)=>0.055*e*(1-.24*Math.exp(-((t/.16)**2))),.034),lip('#7f4239'));
 add(head,lips((t,e)=>-.078*e,.042),lip('#97534a'));
 add(head,limb(Array.from({length:13},(_,i)=>{const t=(i/6-1)*1.05,p=at(t*W,mid(cl(t,-1,1)),.012);return[p.x,p.y,p.z]}),[.004,.009,.009,.004],8,40),M({color:'#3b1a17',roughness:.8}));

 // Eyes with lids that blink
 const eyes=[],lids=[];
 [-1,1].forEach(s=>{const e=new T.Group(),p=at(.385*s,.0);e.position.set(p.x,p.y,p.z-.095);e.rotation.y=s*.16;e.scale.set(1.16,1.02,1.02);head.add(e);
  const ball=new T.Group();e.add(ball);eyes.push(ball);add(ball,new T.SphereGeometry(.155,32,24),M({color:'#f7f1ea',roughness:.2}));
  const cap=(r,a,m)=>add(ball,new T.SphereGeometry(r,32,12,0,Math.PI*2,0,a),m,o=>o.rotation.x=Math.PI/2);
  cap(.1575,.52,M({color:'#4a2814',roughness:.15}));cap(.159,.26,M({color:'#080505',roughness:.1}));
  add(e,new T.SphereGeometry(.017,10,8),new T.MeshBasicMaterial({color:'#fff'}),o=>o.position.set(-.045,.05,.15));
  const lidm=M({color:'#96593d',roughness:.55,side:2}),half=(u)=>new T.SphereGeometry(.17,36,16,0,Math.PI*2,u?0:Math.PI/2,Math.PI/2);
  const u=new T.Group();add(u,half(1),lidm);add(u,new T.TorusGeometry(.17,.012,8,48),black,o=>o.rotation.x=Math.PI/2);e.add(u);lids.push(u);
  add(e,half(0),lidm,o=>o.rotation.x=.33);
  // Brows, stroke by stroke
  const bh=[];for(let i=0;i<120;i++){const t=(i%60)/59,x=s*(.135+.46*t),y=.205+.032*Math.sin(t*2.6)-.05*t*t+(rnd()-.5)*.055*(1-t*.65),q=at(x,y,.012),g=new T.ConeGeometry(.013,.12,5);g.rotateZ(-s*(1.2+.5*t+(rnd()-.5)*.35));g.translate(q.x,q.y,q.z);bh.push(g)}add(head,join(bh),black);
  // Ears
  const ear=new T.Group();ear.position.set(.735*s,-.1,-.06);ear.rotation.set(.1,s*.35,-s*.12);head.add(ear);
  add(ear,new T.SphereGeometry(1,24,18),skin,o=>o.scale.set(.065,.21,.135));add(ear,new T.TorusGeometry(.14,.034,10,32),skin,o=>{o.rotation.y=Math.PI/2;o.scale.set(.85,1.35,1);o.position.x=.035*s});
  if(s<0)add(ear,new T.SphereGeometry(.026,14,10),M({color:'#e8eef2',metalness:1,roughness:.15}),o=>o.position.set(-.05,-.2,.06))});

 // Hair: a second skin that dives under the scalp at the hairline
 const line=d=>d.z>0?-.02+.555*sm(.04,.42,d.z)-.03*g2(d,0,.6,.3,.4):-.02-.5*sm(0,-.75,d.z);
 const hair=d=>{const m=sm(-.02,.07,d.y-line(d)),top=sm(.35,.85,d.y);return face(d).addScaledVector(d,-.06+(.09+.1*top+.01*Math.sin(d.x*40+d.z*17)*top)*m)};
 add(head,warp(new T.SphereGeometry(1,220,170),hair),new T.MeshLambertMaterial({map:tex(1024,1024,(x,w,h)=>{x.fillStyle='#1d1714';x.fillRect(0,0,w,h);x.lineWidth=1.6;for(let i=0;i<15000;i++){const a=rnd()*w,c=rnd()*h,l=8+rnd()*12;x.strokeStyle=['#0d0a09','#2c231e','#3d322b'][i%3];x.beginPath();x.moveTo(a,c);x.lineTo(a+(rnd()-.5)*7,c+l);x.stroke()}})}));
 {const t=[];for(let i=0;i<520;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*.86,dir=new T.Vector3(Math.sin(a)*q,0,Math.cos(a)*q);dir.y=Math.sqrt(1-q*q);if(dir.y<line(dir)+.03||dir.y<.42)continue;
  const p=hair(dir).addScaledVector(dir,-.05),fr=sm(-.2,.7,dir.z),L=(.2+.13*fr)*(.7+rnd()*.6)*mixn(.6,1,sm(.42,.75,dir.y)),up=dir.clone().multiplyScalar(.7).add(new T.Vector3(.18+(rnd()-.5)*.7,.75,.42*fr-.22+(rnd()-.5)*.5)).normalize();
  const e=up.clone().add(new T.Vector3(.5+(rnd()-.5)*.5,-.35,-.15)).normalize();const A=p.clone().addScaledVector(up,L*.55),B=A.clone().addScaledVector(e,L*.5);
  t.push(limb([p.toArray(),A.toArray(),B.toArray()],[.042,.036,.004],6,8,false))}add(head,join(t),black)}

 const neck=new T.Group();neck.position.set(0,-.85,-.08);head.position.set(0,.98,.08);neck.add(head);all.add(neck);
 add(all,limb([[0,-.55,-.12],[0,-1,-.1],[0,-1.5,-.06]],[.39,.4,.5],36,20,false),skin);

 // White tee, open plaid overshirt
 const rings=[[-1.18,.42,.4],[-1.32,.62,.46],[-1.52,1.02,.54],[-1.8,1.2,.62],[-2.3,1.18,.68],[-3.1,1.06,.66],[-4.15,1.02,.68]];
 add(all,loft(rings),M({color:'#f1ece4',roughness:.9,side:2}));add(all,new T.TorusGeometry(.43,.04,10,60),M({color:'#e6dfd4',roughness:.9}),o=>{o.rotation.x=Math.PI/2-.1;o.position.set(0,-1.19,.0);o.scale.y=.95});
 const plaid=(nx,ny)=>{const t=tex(256,256,(x,w)=>{x.fillStyle='#dcc4a6';x.fillRect(0,0,w,w);const bar=(p,b,f)=>{x.fillStyle=f;x.fillRect(p,0,b,w);x.fillRect(0,p,w,b)};bar(18,74,'rgba(150,18,22,.78)');bar(48,14,'rgba(60,22,26,.55)');bar(138,16,'rgba(52,30,34,.62)');bar(176,34,'rgba(160,28,28,.6)');bar(228,6,'rgba(52,30,34,.5)');
  x.globalAlpha=.07;for(let i=0;i<w;i+=2){x.fillStyle=i%4?'#000':'#fff';x.fillRect(0,i,w,1);x.fillRect(i,0,1,w)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(nx,ny);return M({map:t,roughness:.92,side:2,envMapIntensity:.4})};
 const cloth=plaid(6,3.4);add(all,loft(rings.slice(1),.075,v=>.36+.16*v),cloth);
 const edge=[-1,1].map(s=>limb(Array.from({length:9},(_,i)=>{const v=i/8,r=rings.slice(1),k=v*(r.length-1),j=Math.min(r.length-2,Math.floor(k)),q=r[j].map((n,m)=>mixn(n,r[j+1][m],k-j)),t=s*(.36+.16*v);return[Math.sin(t)*(q[1]+.085),q[0],Math.cos(t)*(q[2]+.085)]}),[.035,.035],8,40));edge.forEach(e=>add(all,e,plaid(.4,6)));
 add(all,loft([[-1.42,.8,.66],[-1.27,.68,.6],[-1.08,.5,.47],[-1.05,.45,.43],[-1.2,.47,.45]],0,v=>.42+.1*Math.sin(v*3)),plaid(5,.8));
 const cuff=plaid(1,.4),hands=[];
 [-1,1].forEach(s=>{add(all,limb([[.8*s,-1.6,-.02],[1.2*s,-2,0],[1.5*s,-2.75,.12],[1.36*s,-3.2,.7],[.86*s,-3.14,1.5]],[.2,.37,.33,.29,.21],28,60),plaid(2,5));
  const h=new T.Group();h.position.set(.78*s,-3.13,1.66);h.rotation.y=-s*.42;all.add(h);hands.push(h);
  add(h,new T.SphereGeometry(1,24,18),skin,o=>{o.scale.set(.19,.095,.24);o.position.z=.1});
  for(let i=0;i<4;i++){const x=(i-1.5)*.092;add(h,limb([[x,.02,.24],[x*1.08,.045,.4],[x*1.1,-.06,.53]],[.05,.047,.036],10,14),skin)}
  add(h,limb([[-s*.14,0,.08],[-s*.25,-.01,.22],[-s*.24,-.05,.35]],[.055,.05,.038],10,14),skin)});

 // Desk scene, which arrives as you scroll
 const desk=new T.Group(),navy=M({color:'#1d2a3d',roughness:.45}),metal=M({color:'#8ea2b5',roughness:.3,metalness:.7}),wood=M({color:'#6b4330',roughness:.55}),box=(x,y,z)=>new T.BoxGeometry(x,y,z);
 add(desk,box(5.6,.14,2.7),wood,o=>o.position.set(0,-3.4,2.45));[[-2.6,1.3],[2.6,1.3],[-2.6,3.6],[2.6,3.6]].forEach(([x,z])=>add(desk,box(.12,2.9,.12),metal,o=>o.position.set(x,-4.9,z)));
 add(desk,box(1.7,.06,.6),M({color:'#dfe7ec',roughness:.5}),o=>o.position.set(0,-3.3,2.05));
 for(let r=0;r<4;r++)for(let k=0;k<13;k++)add(desk,box(.1,.04,.1),navy,o=>o.position.set((k-6)*.125,-3.26,1.84+r*.135));
 const shot=tex(640,380,(x,w,h)=>{x.fillStyle='#0b1a24';x.fillRect(0,0,w,h);const n=[[90,80],[90,190],[90,300],[320,130],[320,255],[540,190]];x.lineWidth=5;x.strokeStyle='#5eead4';[[0,3],[1,3],[1,4],[2,4],[3,5],[4,5]].forEach(([a,b])=>{x.beginPath();x.moveTo(...n[a]);x.bezierCurveTo((n[a][0]+n[b][0])/2,n[a][1],(n[a][0]+n[b][0])/2,n[b][1],...n[b]);x.stroke()});n.forEach(([a,b],i)=>{x.fillStyle=i<3?'#ef6a5b':i<5?'#f1ece4':'#5eead4';x.fillRect(a-46,b-26,92,52)})});
 add(desk,box(2.9,1.75,.1),navy,o=>o.position.set(0,-2.05,3.25));add(desk,new T.PlaneGeometry(2.76,1.6),new T.MeshBasicMaterial({map:shot,toneMapped:false}),o=>{o.position.set(0,-2.05,3.19);o.rotation.y=Math.PI});
 add(desk,box(.16,.7,.1),metal,o=>o.position.set(0,-3.05,3.33));add(desk,box(.9,.05,.5),metal,o=>o.position.set(0,-3.31,3.33));
 const mug=M({color:'#c23b34',roughness:.35});add(desk,new T.CylinderGeometry(.17,.15,.38,28),mug,o=>o.position.set(-1.6,-3.14,2.1));add(desk,new T.TorusGeometry(.11,.03,10,24),mug,o=>o.position.set(-1.8,-3.13,2.1));
 const glow=new T.PointLight('#8ff5e4',0,9,1.6);glow.position.set(0,-1.7,2.5);desk.add(glow);
 // Chair and legs
 const jean=M({color:'#26364d',roughness:.9}),shoe=M({color:'#efe7dc',roughness:.6});
 add(desk,box(2,.28,1.8),navy,o=>o.position.set(0,-4.72,.2));add(desk,limb([[0,-4.6,-1],[0,-3.4,-1.12],[0,-2.2,-1.2]],[.1,.1,.1]),metal);add(desk,new T.SphereGeometry(1,32,24),navy,o=>{o.scale.set(1.05,1.15,.14);o.position.set(0,-2.95,-1)});
 add(desk,new T.CylinderGeometry(.09,.09,1.5,16),metal,o=>o.position.set(0,-5.6,.1));for(let i=0;i<5;i++){const a=i/5*6.283;add(desk,limb([[0,-6.2,.1],[Math.sin(a)*1.05,-6.38,.1+Math.cos(a)*1.05]],[.09,.06],10,8),metal)}
 [-1,1].forEach(s=>{add(desk,limb([[.45*s,-4.2,-.1],[.55*s,-4.18,1],[.6*s,-4.22,1.85],[.6*s,-5.1,2.02],[.6*s,-6.15,2]],[.52,.47,.38,.32,.25],26,50),jean);add(desk,limb([[.6*s,-6.32,1.75],[.61*s,-6.3,2.15],[.63*s,-6.36,2.6]],[.2,.22,.17],20,20),shoe)});
 add(desk,new T.CircleGeometry(4.3,64),M({color:'#132433',roughness:.95}),o=>{o.rotation.x=-Math.PI/2;o.position.set(0,-6.5,1.2)});
 all.add(desk);

 // Records streaming into the screen
 const N=90,cubes=new T.InstancedMesh(box(.11,.11,.11),M({roughness:.35}),N),path=new T.CatmullRomCurve3([[-5.5,1.6,-3],[-3.4,2.4,-.6],[-1.7,2.2,2.6],[-.2,.9,4.6],[0,-1.9,3.7]].map(p=>new T.Vector3(...p)));
 const cc=['#5eead4','#ef6a5b','#f1ece4'].map(h=>new T.Color(h)),jit=[];for(let i=0;i<N;i++){cubes.setColorAt(i,cc[i%3]);jit.push([rnd()*6.28,rnd()*.42,rnd()])}cubes.frustumCulled=false;desk.add(cubes);
 return{all,neck,eyes,lids,hands,desk,glow,cubes,path,jit}}

async function avatar(){
 const cv=document.getElementById('me3d'),r=makeRenderer(cv),scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100);studio(r,scene);
 const b=build(),root=new T.Group();root.add(b.all);scene.add(root);
 const light=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)};
 light('#fff0dc',2.1,-3.5,3.5,6);light('#5eead4',2.4,4.5,3,-7);light('#5eead4',1.9,-5,2,-7);light('#ffd9b8',.55,5,1,5);scene.add(new T.HemisphereLight('#dfeaf5','#2a1a18',.35));
 const secs=['top','about','what'].map(i=>document.getElementById(i)),rim=document.querySelector('.rim');
 let spin=0,sv=0,drag=null,moved=0,hop=-9,mx=0,my=0,last=-99,yaw=0,pit=0,prog=0,first=true;const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),one=new T.Vector3(),pt=new T.Vector3();
 const goal=()=>{const H=innerHeight,tops=secs.map(s=>s.getBoundingClientRect().top),a=cl(1-tops[1]/H),w=cl(1-tops[2]/H);return a+w};
 const kick=onScreen(cv,t=>{
  const [w,h]=size(r,cam,cv),small=innerWidth<=900;prog=first||still?goal():prog+(goal()-prog)*.12;first=false;
  const a=sm(0,1,cl(prog)),k=sm(0,1,cl(prog-1)),D=mixn(mixn(9.4,8.6,a),small?22:21.5,k),ly=mixn(mixn(-.5,-.42,a),-2.35,k);
  cam.position.set(0,ly+mixn(.12,3.6,k),D);cam.lookAt(0,ly,0);
  const vis=2*D*Math.tan(14*Math.PI/180)*cam.aspect;root.position.x=small?-.5*k:-vis*mixn(.24*a,.27,k);
  if(drag===null&&!still){const home=Math.round(spin/6.2832)*6.2832;sv=(sv+(home-spin)*.012)*.93;spin+=sv}
  const hp=cl((t-hop)/.7),up=hp<1&&!still?Math.sin(hp*Math.PI):0;b.all.position.y=up*.32;
  b.all.rotation.y=mixn(.42*a,.86,k)+spin;b.desk.position.y=-9*(1-k);b.desk.visible=k>.02;b.glow.intensity=k*(2.1+(still?0:.35*Math.sin(t*9)+.2*Math.sin(t*23)));
  const idle=t-last>3||still,tl=window.TILT||{x:0,y:0},tx=idle?Math.sin(t*.5)*.35*(1-Math.abs(tl.x))+tl.x:mx,ty=idle?Math.sin(t*.37)*.15+tl.y*.8:my,s=still?1:.09;
  yaw+=(mixn(tx*.62-.3*a,Math.sin(t*.6)*.05,k)-yaw)*s;pit+=(mixn(ty*.34,.2+Math.sin(t*.8)*.03,k)-pit)*s;
  b.neck.rotation.set(pit,yaw,-yaw*.12);b.eyes.forEach(o=>o.rotation.set(cl(pit*.8,-.3,.3),cl(yaw*.75,-.4,.4),0));
  const br=still?0:Math.sin(t*1.5)*.012;b.neck.position.y=-.85+br;
  const bt=(t+.4)%4.3,bl=still?0:Math.max(0,1-Math.abs(bt-.1)/.1);b.lids.forEach((o,i)=>o.rotation.x=mixn(-.3,.36,i===1?Math.max(bl,up>.25?1:0):bl)); // a tap gets a hop and a wink
  b.hands.forEach((o,i)=>{o.rotation.x=still?0:k*.13*Math.sin(t*11+i*2.1);o.position.y=-3.13+(still?0:k*.02*Math.sin(t*13+i*1.7))});
  if(b.desk.visible)for(let i=0;i<b.jit.length;i++){const[j,o,z]=b.jit[i],u=((still?0:t*.09)+i/b.jit.length)%1;b.path.getPointAt(u,pt);const f=1-u;pt.x+=Math.cos(j)*o*f;pt.y+=Math.sin(j)*o*f;e.set(t*.7+j,t*.5+z*6,0);q.setFromEuler(e);one.setScalar((.6+z*.8)*sm(0,.08,u)*sm(1,.93,u));b.cubes.setMatrixAt(i,m4.compose(pt,q,one))}
  b.cubes.instanceMatrix.needsUpdate=true;
  rim.style.opacity=1-.75*k;rim.style.transform=`translate(-50%,-50%) translateX(${small?0:-w*mixn(.24*a,.27,k)}px)`;
  r.render(scene,cam)});
 addEventListener('pointermove',v=>{if(v.pointerType==='touch')return;mx=v.clientX/innerWidth*2-1;my=v.clientY/innerHeight*2-1;last=performance.now()/1000});
 // Fingers: he watches your touch anywhere on the page. Drag him sideways to spin him, tap him for a wink.
 ['touchstart','touchmove'].forEach(n=>addEventListener(n,v=>{const f=v.touches[0];if(!f||drag!==null)return;mx=f.clientX/innerWidth*2-1;my=f.clientY/innerHeight*2-1;last=performance.now()/1000},{passive:true}));
 cv.addEventListener('pointerdown',v=>{drag=v.clientX;moved=0;sv=0;cv.setPointerCapture?.(v.pointerId)});
 cv.addEventListener('pointermove',v=>{if(drag===null)return;const d=v.clientX-drag;drag=v.clientX;moved+=Math.abs(d);sv=d/Math.min(innerWidth,700)*4.2;spin+=sv;if(still)kick()});
 ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null}));
 cv.addEventListener('click',()=>{if(moved<8){hop=performance.now()/1000;document.getElementById('hint')?.classList.add('done')}});
 if(still)addEventListener('scroll',kick,{passive:true});cv.classList.add('ready')}

/* ---------- Tech stack: balls you can push ---------- */
async function balls(){
 const cv=document.getElementById('balls');if(document.fonts)await document.fonts.load('600 60px Geist').catch(()=>{});
 const r=makeRenderer(cv),scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,100);cam.position.z=24;studio(r,scene);
 const l=new T.DirectionalLight('#fff',1.15);l.position.set(-5,8,10);scene.add(l,new T.AmbientLight('#fff',.3));
 const names=window.STACK,pics=await Promise.all(names.map(n=>new Promise(ok=>{const u=window.LOGOS?.[n];if(!u)return ok(null);const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u}))),geo=new T.SphereGeometry(1,48,32);
 const bs=names.map((n,i)=>{const im=pics[i],rad=1.12+.34*((i*7)%5)/4,m=new T.Mesh(geo,new T.MeshPhysicalMaterial({roughness:.6,clearcoat:.25,envMapIntensity:.4,map:tex(1024,512,(x,w,h)=>{x.fillStyle='#f6f3ee';x.fillRect(0,0,w,h);x.fillStyle='#0a0e17';x.textAlign='center';x.textBaseline='middle';
   let f=im?44:104;x.font=`600 ${f}px Geist,Arial`;f*=Math.min(1,215/x.measureText(n).width);x.font=`600 ${f}px Geist,Arial`;
   const k=im&&Math.min(190/im.width,140/im.height);[.25,.75].forEach(u=>{if(im)x.drawImage(im,u*w-im.width*k/2,h/2-26-im.height*k/2,im.width*k,im.height*k);x.fillText(n,u*w,h/2+(im?80:0))})})}));
  m.scale.setScalar(rad);scene.add(m);return{m,rad,p:new T.Vector3((rnd()-.5)*18,(rnd()-.5)*12,(rnd()-.5)*4),v:new T.Vector3(),z:rnd()*6}});
 const mouse=new T.Vector3(99,99,0),dl=new T.Vector3();let prev=0;
 const camZ=a=>a>1.2?26:Math.min(46,30/Math.max(.6,a));
 const step=(dt,asp)=>{const ax=asp>1.2?.7:2.6,ay=asp>1.2?2.8:.8;
  const g=window.TILT||{x:0,y:0};
  bs.forEach(o=>{o.v.x+=(g.x*22-o.p.x*ax)*dt;o.v.y-=(g.y*14+o.p.y*ay)*dt;o.p.z*=.86;o.v.z*=.8;o.v.multiplyScalar(Math.exp(-1.5*dt));dl.copy(o.p).sub(mouse);dl.z*=.4;const n=dl.length();if(n<o.rad+1.9)o.v.addScaledVector(dl.normalize(),(o.rad+1.9-n)*26*dt);o.p.addScaledVector(o.v,dt)});
  for(let n=0;n<3;n++)for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];dl.copy(b.p).sub(a.p);const n=dl.length()||.01,o=a.rad+b.rad+.03-n;if(o>0){dl.divideScalar(n);a.p.addScaledVector(dl,-o/2);b.p.addScaledVector(dl,o/2);const rv=(b.v.x-a.v.x)*dl.x+(b.v.y-a.v.y)*dl.y+(b.v.z-a.v.z)*dl.z;if(rv<0){a.v.addScaledVector(dl,rv*.6);b.v.addScaledVector(dl,-rv*.6)}}}
  const hy=camZ(asp)*Math.tan(15*Math.PI/180)*.94,hx=hy*asp;bs.forEach(o=>{o.p.x=cl(o.p.x,-hx+o.rad,hx-o.rad);o.p.y=cl(o.p.y,-hy+o.rad,hy-o.rad)})};
 for(let i=0;i<260;i++)step(1/60,cv.clientWidth/cv.clientHeight);
 onScreen(cv,t=>{size(r,cam,cv);cam.position.z=camZ(cam.aspect);const dt=Math.min(.033,t-prev||.016);prev=t;if(!still)step(dt,cam.aspect);
  bs.forEach(o=>{o.m.position.copy(o.p);const f=cam.position.z;o.m.rotation.set(Math.atan(o.p.y/f)+cl(-o.v.y*.09,-.7,.7)+(still?0:.1*Math.sin(t*.7+o.z)),Math.atan(-o.p.x/f)+cl(o.v.x*.09,-.7,.7)+(still?0:.14*Math.sin(t*.5+o.z*2)),0)});r.render(scene,cam)});
 const at=e=>{const b=cv.getBoundingClientRect(),H=2*cam.position.z*Math.tan(15*Math.PI/180);mouse.set(((e.clientX-b.left)/b.width-.5)*H*cam.aspect,(.5-(e.clientY-b.top)/b.height)*H,1)},away=()=>mouse.set(99,99,0);
 cv.addEventListener('pointermove',at);['touchstart','touchmove'].forEach(n=>cv.addEventListener(n,e=>at(e.touches[0]),{passive:true}));['touchend','touchcancel'].forEach(n=>cv.addEventListener(n,away));
 // Tap or click: the balls burst away from that spot
 cv.addEventListener('click',e=>{if(still)return;at(e);bs.forEach(o=>{dl.copy(o.p).sub(mouse);dl.z=0;const n=dl.length()||1;o.v.addScaledVector(dl,34/n/(1+n*.22))});if(e.pointerType!=='mouse')away()});
 cv.addEventListener('pointerleave',away)}

if(T){T.ColorManagement.legacyMode=false; // correct colour handling for this three.js version
 avatar().catch(e=>{console.warn('3D character unavailable:',e.message);document.body.classList.add('no3d')});
 balls().catch(e=>{console.warn('Tech stack scene unavailable:',e.message);document.getElementById('balls').remove()});
}else document.body.classList.add('no3d');
}
