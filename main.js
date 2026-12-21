{
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Content you will want to edit ---------- */
window.STACK=['Python','SQL','PySpark','dbt','Airflow','Kafka','Flink','Beam','Dagster','Snowflake','Databricks','AWS Glue','Redshift','S3','Fivetran','Airbyte','Great Expectations','Monte Carlo','PostgreSQL','MongoDB','Tableau','Power BI','Docker','Kubernetes','Terraform','TensorFlow'];
const jobs=[ // role, company, when, big figure, what it measures, summary
 ['Data and AI','Zetaris','Now','','','Working on data federation: answering questions across streams, files, databases and business apps where the data already lives, with governance intact.'],
 ['Data Engineer','Keck Medicine of USC, Los Angeles','Previously, from Dec 2024','5M+','records ingested daily','Built pipelines from Epic, Cerner and Allscripts with lineage tracking. Set up monitoring in Airflow and Great Expectations, and automated CMS and HCAI compliance reporting so it stays ready for audit.'],
 ['Data Engineer','Honest Health, Denver','Feb to Dec 2024','99.5%','uptime, up from 92%','Moved 20+ legacy pipelines, about 5 TB of protected health data a month, to AWS Glue and Redshift with Fivetran and dbt. Rebuilt the ETL for 10M+ monthly claims with zero downtime, and led incident response.'],
 ['Undergraduate Data Intern','Intel Corporation, Folsom','Aug 2022 to Dec 2023','20+ TB','of wafer data weekly','Built PySpark pipelines for wafer yield and supply chain analytics, tuned cluster cost and performance, and delivered dashboards to 500+ users. Also built a yield comparison tool that supported sales.']];
const skills=[['Languages','Python, SQL, Bash, Java, C'],['Transformation','dbt, PySpark, pandas, NumPy'],['Streaming and pipelines','Airflow, Flink, Beam, Kafka, Dagster'],['Cloud and platforms','AWS Glue, S3, Redshift, EC2, CloudWatch, Snowflake, Databricks'],['Ingestion','Fivetran, Airbyte'],['Data quality','Great Expectations, Monte Carlo'],['Databases','PostgreSQL, Oracle, MySQL, MongoDB'],['Reporting','Tableau, Power BI'],['Infrastructure','Docker, Kubernetes, Terraform, Git'],['Healthcare systems','Epic, Cerner, Allscripts'],['Machine learning','TensorFlow, PyTorch, YOLO, LSTM, SVM']];
const pro=[['Databricks Certified Data Engineer Associate','Databricks'],['AWS Solutions Architect','AWS'],['AWS Cloud Practitioner','AWS'],['Azure Data Engineer Associate','Azure'],['Confluent Apache Kafka Developer (CCDAK)','Kafka'],['Tableau Certified Consultant','Tableau']]; // name, logo
/* Logos live in logos.js, stored by name. Anything without one just shows its name. */
const logo=(n,k)=>window.LOGOS?.[n]?`<span class="${k}"><img src="${LOGOS[n]}" alt=""></span>`:'';
const certs=[
 ['AI Enterprise Workflow: Creation and Deployment of ML Models','IBM','January 2024','https://learn.ibm.com/mod/certificate/view.php?id=204470&action=get'],
 ['Generative AI: Introduction and Applications','IBM','January 2024','https://www.coursera.org/account/accomplishments/records/F6ZGYR3XP495'],
 ['Introduction to Large Language Models','Google Cloud','December 2023','https://www.coursera.org/account/accomplishments/records/WPTAUMHDZDQH'],
 ['Software Engineering Job Simulation, Wells Fargo','Forage','December 2023'],
 ['Machine Learning with Apache Spark','Coursera','October 2023','https://www.credly.com/badges/16f136dc-1357-4894-b6f8-e528b1a4d2a5'],
 ['Prompt Engineering for ChatGPT','Vanderbilt University','July 2023','https://coursera.org/share/dba4439503b0ac700f4461f2a1120d27'],
 ['Python for Data Science and AI','Coursera','July 2023','https://www.credly.com/badges/70abfa52-f6d7-4fa1-8416-af9441013902'],
 ['Python','HackerRank','March 2022','https://www.hackerrank.com/certificates/cef5db64067f'],
 ['React','HackerRank','March 2022','https://www.hackerrank.com/certificates/c51f98252b61']];

$('jobs').innerHTML=jobs.map(([r,c,w,n,l,t])=>`<li><div>${logo(Object.keys(window.LOGOS||{}).find(k=>c.startsWith(k)),'plate')}<h3>${r}</h3><p class="co">${c}</p><p class="when">${w}</p></div><div>${n?`<p class="fig"><b>${n}</b> ${l}</p>`:''}<p>${t}</p></div></li>`).join('');
$('edu').insertAdjacentHTML('afterbegin',logo('Sacramento State','plate'));
$('skills').innerHTML=skills.map(([a,b])=>`<div><dt>${a}</dt><dd>${b.split(', ').map(n=>`<span class="chip">${logo(n,'tile')}${n}</span>`).join('')}</dd></div>`).join('');
$('pro').innerHTML=pro.map(([p,k])=>`<li>${logo(k,'tile')}${p}</li>`).join('');
$('certs').innerHTML=certs.map(([n,o,d,u])=>`<li><b>${n}</b>${u?`<a href="${u.replace(/&/g,'&amp;')}" aria-label="View credential: ${n}">View</a>`:'<span></span>'}<span>${o}</span><span>${d}</span></li>`).join('');

/* Career line grows as you scroll past it. */
{const L=$('jobs'),grow=()=>{const b=L.getBoundingClientRect();L.style.setProperty('--p',still?1:Math.max(.04,Math.min(1,(innerHeight*.6-b.top)/b.height)))};addEventListener('scroll',grow,{passive:true});addEventListener('resize',grow);grow()}

/* Work carousel: swipe, buttons or arrow keys. */
{const t=$('track'),s=[...t.children],at=()=>Math.round(t.scrollLeft/t.clientWidth),go=i=>t.scrollTo({left:(i+s.length)%s.length*t.clientWidth,behavior:still?'auto':'smooth'}),mark=()=>$('where').textContent=`${at()+1} of ${s.length}`;
 $('prev').onclick=()=>go(at()-1);$('next').onclick=()=>go(at()+1);t.addEventListener('scroll',mark,{passive:true});
 t.addEventListener('keydown',e=>{if(e.target===t&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();go(at()+(e.key==='ArrowLeft'?-1:1))}});mark()}

/* Soft light that trails the cursor. */
if(matchMedia('(pointer:fine)').matches&&!still){const c=document.createElement('div');c.className='cursor';c.setAttribute('aria-hidden','true');document.body.append(c);let x=-99,y=-99,a=x,b=y,run=0;const f=()=>{a+=(x-a)*.18;b+=(y-b)*.18;c.style.transform=`translate(${a}px,${b}px)`;run=Math.hypot(x-a,y-b)>.3?requestAnimationFrame(f):0};
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.toggle('on',!!e.target.closest?.('a,button,input'));if(!run)run=requestAnimationFrame(f)})}

$('fed').innerHTML=[['Gameplay events','#ef6a5b'],['Crash reports','#f1ece4'],['Purchases','#5eead4'],['Player accounts','#e0a48f']].map(([t,c],i)=>{const y=48+i*78;
 return `<rect x="24" y="${y-24}" width="184" height="48" rx="4" fill="#1b2839"/><rect x="24" y="${y-24}" width="184" height="6" fill="${c}"/><text x="40" y="${y+10}">${t}</text><path class="flow" stroke="${c}" d="M216 ${y}C340 ${y} 330 165 440 165"/>`}).join('')+
 `<circle cx="516" cy="165" r="74" fill="#b93631"/><path d="M516 91a74 74 0 0 1 0 148a92 92 0 0 0 0-148" fill="#8c2422"/><text x="512" y="171" text-anchor="middle">One query</text>`;

/* Runs draw(t) only while the element is on screen; draws once under reduced motion. */
function loop(el,draw){let on=false,raf=0;const tick=t=>{raf=0;draw(t/1000);if(on&&!still)raf=requestAnimationFrame(tick)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const seen=new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;if(on)kick()});seen.observe(el);
 const sized=new ResizeObserver(kick);sized.observe(el);return kick}
function fit(c,cap=2){const d=Math.min(devicePixelRatio||1,cap),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return d}

/* ---------- Living portrait ---------- */
const load=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
$('shot').src=window.PORTRAIT;
async function portrait(){
 const cv=$('face'),gl=cv.getContext('webgl',{antialias:false,alpha:false});
 if(!gl)throw Error('no webgl');
 const [im,mk]=await Promise.all([load(PORTRAIT),load(MASK)]);
 const k=innerWidth<760?.72:1,W=Math.round(im.width*k),H=Math.round(im.height*k);
 const px=i=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(i,0,0,W,H);return x.getImageData(0,0,W,H).data};
 const col=px(im),ms=px(mk);
 // Depth: a blurred cutout gives a rounded body; the face adds its own curve; brightness adds fine relief.
 let a=new Float32Array(W*H),b=new Float32Array(W*H);for(let i=0;i<a.length;i++)a[i]=ms[i*4]/255;
 const blur=(s,d,n,m,st,sm,r)=>{for(let j=0;j<m;j++){let q=0;const at=i=>s[j*sm+Math.max(0,Math.min(n-1,i))*st];for(let i=-r;i<=r;i++)q+=at(i);for(let i=0;i<n;i++){d[j*sm+i*st]=q/(2*r+1);q+=at(i+r+1)-at(i-r)}}};
 const R=Math.round(W*.06);for(let n=0;n<3;n++){blur(a,b,W,H,1,W,R);blur(b,a,H,W,W,1,R)}
 const out=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,m=ms[i*4]/255,u=x/W,v=y/H,rnd=Math.random();
  if(m>.08&&m<.86)continue; // skip the blended rim around hair and shoulders
  if(m<.45&&rnd>.3)continue;
  const l=(col[i*4]*.3+col[i*4+1]*.59+col[i*4+2]*.11)/255;
  const ex=(u-.44)/.19,ey=(v-.32)/.2,f=Math.max(0,1-ex*ex-ey*ey);
  const z=m<.45?-.42-rnd*.5:Math.sqrt(a[i])*.24-.2+Math.sqrt(f)*.17+l*.035;
  out.push(u,v,z,m<.45?0:1,col[i*4]/255,col[i*4+1]/255,col[i*4+2]/255,Math.random())}
 const N=out.length/8;const note=p=>$('count').textContent=p?'Choose Live, Scan or Depth to see this photo in 3D.':`The same photo as ${N.toLocaleString('en-US')} live points. Move across it to turn it.`;note(true);
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const P=gl.createProgram();
 gl.attachShader(P,sh(gl.VERTEX_SHADER,`
 attribute vec4 p;attribute vec4 c;uniform vec2 rot,off,scl;uniform float t,ps,H;uniform vec4 md;varying vec3 k;
 void main(){
  float r=c.a,person=p.w;vec2 uv=p.xy;
  vec2 e=(uv-vec2(.44,.32))/vec2(.24,.26);float face=exp(-dot(e,e)*.8);
  float edge=min(min(uv.x*7.,(1.-uv.x)*7.),min(uv.y*5.,(.98-uv.y)*5.));
  float loose=(1.-smoothstep(0.,1.,edge))*(1.-md.y*.75);
  float row=step(mod(floor(uv.y*H+.5),4.),.5);
  float dens=person>.5?mix(.12+face*1.3,1.,md.y):mix(.35,.9,md.y);
  dens=mix(dens,0.,md.z);dens=mix(dens,.75,md.w*person);
  bool keep=r<dens||(person>.5&&row>.5);
  if(fract(r*37.7)<loose*loose*.93)keep=false;
  if(person<.5&&md.z+md.w>.5)keep=false;
  float z=p.z*mix(1.,.35,md.y);
  vec3 q=vec3(uv.x-.5,(.5-uv.y)*1.1875,z);
  float drift=loose*(1.-md.y)*.1+(person<.5?.03:0.);
  q+=drift*vec3(sin(t*.5+r*40.),cos(t*.4+r*71.),sin(t*.3+r*23.));
  q.y+=.004*sin(t*1.3)*smoothstep(.4,.9,uv.y);
  float a=rot.x,b=rot.y;
  q=vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a));
  q=vec3(q.x,q.y*cos(b)-q.z*sin(b),q.y*sin(b)+q.z*cos(b));
  float s=1./(1.-q.z*.42);
  gl_Position=vec4(off+q.xy*s*scl,-q.z*.5,1.);
  gl_PointSize=max(1.,ps*s*(person>.5?mix(.95,1.75,max(md.y,face*(1.-md.z)*(1.-md.w))):1.1));
  if(!keep)gl_Position=vec4(3.,3.,3.,1.);
  vec3 base=person>.5?c.rgb*(.82+.18*max(face,md.y)):c.rgb*mix(.3,.55,md.y);
  float l=dot(c.rgb,vec3(.3,.59,.11));
  base=mix(base,mix(vec3(.45,.12,.12),vec3(1.,.93,.86),l),md.z);
  float d=clamp((p.z+.2)/.44,0.,1.);
  vec3 dp=d<.55?mix(vec3(.18,.30,.40),vec3(.72,.18,.17),d/.55):mix(vec3(.72,.18,.17),vec3(1.,.92,.84),(d-.55)/.45);
  k=mix(base,dp,md.w);
 }`));
 gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 k;void main(){gl_FragColor=vec4(k,1.);}`));
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.STATIC_DRAW);
 [['p',0],['c',16]].forEach(([n,o])=>{const l=gl.getAttribLocation(P,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)});
 const U=n=>gl.getUniformLocation(P,n),u={};['rot','off','scl','t','ps','H','md'].forEach(n=>u[n]=U(n));
 gl.enable(gl.DEPTH_TEST);gl.clearColor(10/255,14/255,23/255,1);gl.uniform1f(u.H,H);
 let want=[0,1,0,0],now=[0,1,0,0],aim=[0,0],rot=[0,0],last=-9;
 const kick=loop(cv,t=>{
  if(want[1]&&now[1]>.99)return; // the real photo covers the points
  const d=fit(cv),w=cv.clientWidth,h=cv.clientHeight,ease=still?1:.08;
  now=now.map((v,i)=>v+(want[i]-v)*ease);
  const idle=!still&&t-last>2.5,to=idle?[Math.sin(t*.55)*.24,Math.sin(t*.4)*.05]:aim;
  rot=rot.map((v,i)=>v+(to[i]-v)*(still?1:.06));
  const s=Math.min(h/1.1875,w)*.96; // scaled so the whole portrait always fits
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform2f(u.rot,rot[0],rot[1]);gl.uniform2f(u.off,0,0);
  gl.uniform2f(u.scl,2*s/w,2*s/h);gl.uniform1f(u.t,still?0:t);gl.uniform1f(u.ps,Math.max(1,s/W*d));gl.uniform4fv(u.md,now);
  gl.drawArrays(gl.POINTS,0,N)});
 const hero=cv.parentElement;
 hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();aim=[((e.clientX-r.left)/r.width-.5)*.95,((e.clientY-r.top)/r.height-.5)*.4];last=performance.now()/1000;if(still)kick()});
 const names=['live','photo','scan','depth'];
 names.forEach((n,i)=>$('m-'+n).addEventListener('click',()=>{want=names.map((_,j)=>+(i===j));$('shot').classList.toggle('off',i!==1);note(i===1);names.forEach((o,j)=>$('m-'+o).setAttribute('aria-pressed',i===j));kick()}));
}
portrait().catch(e=>{console.warn('Portrait fallback:',e.message);$('face').remove();document.querySelector('.modes').remove();$('count').textContent=''});

/* ---------- Wildfire: a drawn satellite scene ---------- */
{const c=$('fire'),x=c.getContext('2d');
 const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
 const noise=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),f=a-i,g=b-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};
 const fbm=(a,b,n=5)=>{let s=0,m=.5;for(let i=0;i<n;i++){s+=m*noise(a,b);a=a*2.03+7;b=b*2.03+3;m*=.5}return s};
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cl=v=>Math.max(0,Math.min(1,v));
 const S=document.createElement('canvas');S.width=840;S.height=360;const g=S.getContext('2d'),I=g.createImageData(840,360);
 const hgt=(u,v)=>{const w=fbm(u*3+4,v*3+9,3);return 1-Math.abs(2*fbm(u*5+w*1.4,v*5+w,6)-1)};
 for(let j=0;j<360;j++)for(let i=0;i<840;i++){const u=i/360,v=j/360,h=hgt(u,v),sun=(h-hgt(u+.006,v+.006))*9;
  let k=mix([38,66,44],[150,122,84],cl((h-.7)*2.6));k=k.map(q=>q*cl(.72+sun)*1.05);
  const river=Math.abs(v-.78-.1*Math.sin(u*3.1)-.12*(fbm(u*3,2,3)-.5));k=mix(k,[58,92,104],cl((.0125-river)*260));
  const dx=u-.86,dy=v-.63,along=dx*.93-dy*.36,across=dx*.36+dy*.93; // plume blows up and to the right
  const front=Math.hypot(dx*1.1,dy*1.7)+.09*(fbm(u*14,v*14,3)-.5);
  if(front<.1)k=mix(k,[30,20,20],.85);if(front>.082&&front<.108)k=[255,120+90*hash(i,j),84];
  if(along>-.03){const wd=.035+along*.24,den=Math.exp(-(across*across)/(wd*wd))*cl(1.25-along*.62)*cl(.15+1.5*fbm(u*7-along*2,v*9,5))*cl((along+.03)*14);k=mix(k,mix([206,190,180],[240,226,214],fbm(u*9,v*9,3)),cl(den))}
  I.data.set([k[0],k[1],k[2],255],(j*840+i)*4)}
 g.putImageData(I,0,0);
 loop(c,t=>{const d=fit(c),w=c.width,h=c.height,s=Math.max(w/840,h/360),narrow=w/h<1.8,ox=narrow?-Math.min(840*s-w,150*s):(w-840*s)/2,oy=(h-360*s)/2;
  x.imageSmoothingQuality='high';x.drawImage(S,ox,oy,840*s,360*s);
  const X=v=>ox+v*360*s,Y=v=>oy+v*360*s,p=still?1:cl((t%7)/1.6),bx=X(.72),by=Y(.52),bw=.28*360*s,bh=.21*360*s;
  if(p<1){const sx=w*p;const q=x.createLinearGradient(sx-90*d,0,sx,0);q.addColorStop(0,'#a9d3ea00');q.addColorStop(1,'#a9d3ea88');x.fillStyle=q;x.fillRect(sx-90*d,0,90*d,h)}
  if(w*p>bx+bw){x.strokeStyle='#fff';x.lineWidth=2.5*d;x.strokeRect(bx,by,bw,bh);x.font=`650 ${15*d}px Archivo,Arial`;const tw=x.measureText('Fire front').width+18*d;x.fillStyle='#fff';x.fillRect(bx-1.25*d,by-27*d,tw,27*d);x.fillStyle='#160e10';x.fillText('Fire front',bx+8*d,by-8.5*d)}
 })}

/* ---------- Airfoil: ideal flow around a Joukowski section ---------- */
{const c=$('foil'),x=c.getContext('2d'),A=$('aoa');let lines=[],body=[];
 const cx=-.1,cy=.08,R=Math.hypot(1-cx,cy),beta=Math.asin(cy/R);
 const J=(a,b)=>{const q=a*a+b*b;return[a+a/q,b-b/q]};
 const calc=()=>{const al=A.value*Math.PI/180;lines=[];body=[];
  const turn=([a,b])=>[a*Math.cos(al)+b*Math.sin(al),b*Math.cos(al)-a*Math.sin(al)];
  for(let i=0;i<=160;i++){const h=i/160*2*Math.PI;body.push(turn(J(cx+R*Math.cos(h),cy+R*Math.sin(h))))}
  const G=2*R*Math.sin(al+beta); // circulation that lets flow leave the trailing edge cleanly
  const vel=(a,b)=>{const X=a-cx,Y=b-cy,q=X*X+Y*Y,q2=q*q,C=Math.cos(al),S=Math.sin(al);
   const re=(X*X-Y*Y)/q2,im=-2*X*Y/q2; // 1/z^2
   const wr=C-R*R*(re*C-im*S)+G*Y/q,wi=-S-R*R*(re*S+im*C)+G*X/q;return[wr,-wi]};
  for(let n=-13;n<=13;n++){const o=n*.2+.02;let a=-4.6*Math.cos(al)-o*Math.sin(al),b=-4.6*Math.sin(al)+o*Math.cos(al);const L=[];
   for(let i=0;i<460;i++){L.push(turn(J(a,b)));const v=vel(a,b),m=Math.hypot(...v)||1,h=.022,v2=vel(a+v[0]/m*h/2,b+v[1]/m*h/2),m2=Math.hypot(...v2)||1;a+=v2[0]/m2*h;b+=v2[1]/m2*h}
   lines.push(L)}
  $('aoaOut').textContent=A.value+'°'};
 calc();
 const kick=loop(c,t=>{const d=fit(c),w=c.width,h=c.height,s=w/6.2;x.fillStyle='#22313b';x.fillRect(0,0,w,h);
  const path=L=>{x.beginPath();L.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](w/2+a*s,h/2-b*s))};
  x.lineCap='round';lines.forEach((L,i)=>{path(L);x.setLineDash([]);x.strokeStyle='#a9d3ea33';x.lineWidth=1.5*d;x.stroke();x.setLineDash([16*d,46*d]);x.lineDashOffset=-(still?0:t)*70*d+i*23*d;x.strokeStyle='#a9d3ea';x.lineWidth=2*d;x.stroke()});
  x.setLineDash([]);path(body);const q=x.createLinearGradient(0,h/2-s*.5,0,h/2+s*.4);q.addColorStop(0,'#f6ebdf');q.addColorStop(1,'#c98f7f');x.fillStyle=q;x.fill()});
 A.addEventListener('input',()=>{calc();kick()})}

/* ---------- Bounded buffer: a working ring ---------- */
{const c=$('ring'),x=c.getContext('2d'),n=8;let head=0,tail=0,size=0,touched=-99,next=0,lvl=Array(n).fill(0),phase=1;
 const say=m=>$('ringOut').textContent=m||`${size} of ${n} full`;
 const put=()=>{if(size===n)return say('Full, producer waits');head=(head+1)%n;size++;say()},take=()=>{if(!size)return say('Empty, consumer waits');tail=(tail+1)%n;size--;say()};
 for(let i=0;i<5;i++)put();
 const full=i=>(i-tail+n)%n<size;
 const kick=loop(c,t=>{const d=fit(c),w=c.width,h=c.height,X=w/2,Y=h/2,r=h*.36,ri=h*.2;
  if(!still&&t-touched>6&&t>next){if(size>=7)phase=-1;if(size<=1)phase=1;Math.random()<(phase>0?.8:.2)?put():take();next=t+.75}
  x.fillStyle='#7d2426';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<n;i++){lvl[i]+=((full(i)?1:0)-lvl[i])*(still?1:.14);const a=i/n*2*Math.PI-Math.PI/2-Math.PI/n,b=a+2*Math.PI/n-.05;
   const seg=(p,q,f)=>{x.beginPath();x.arc(X,Y,q,a,b);x.arc(X,Y,p,b,a,true);x.closePath();x.fillStyle=f;x.fill()};
   seg(ri,r,'#4f1719');if(lvl[i]>.02)seg(ri,ri+(r-ri)*lvl[i],i%2?'#f6ebdf':'#ecd3c2')}
  x.font=`650 ${15*d}px Archivo,Arial`;
  const same=head===tail,tag=(i,s,f,dy)=>{const a=(i+.5)/n*2*Math.PI-Math.PI/2-Math.PI/n,cs=Math.cos(a),px=X+cs*(r+13*d),py=Y+Math.sin(a)*(r+13*d),mid=Math.abs(cs)<.1;x.beginPath();x.arc(px,py,6*d,0,7);x.fillStyle=f;x.fill();
   x.textAlign=mid||cs>0?'left':'right';x.fillText(s,px+(mid||cs>0?14:-14)*d,py+dy*d)};
  tag(tail,'Consumer','#a9d3ea',same?12:0);tag(head,'Producer','#fff',same?-9:0);x.textAlign='center';
  x.fillStyle='#fff';x.font=`700 ${h*.1}px Archivo,Arial`;x.fillText(size,X,Y)});
 const hit=f=>()=>{touched=performance.now()/1000;f();kick()};$('put').addEventListener('click',hit(put));$('take').addEventListener('click',hit(take))}
}
