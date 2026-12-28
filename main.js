{
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Content you will want to edit ---------- */
window.STACK=['Python','SQL','PySpark','dbt','Airflow','Kafka','Flink','Beam','Dagster','Snowflake','Databricks','AWS Glue','Redshift','S3','Fivetran','Airbyte','Great Expectations','Monte Carlo','PostgreSQL','MongoDB','Tableau','Power BI','Docker','Kubernetes','Terraform','TensorFlow','LangChain','OpenAI','Azure'];
const jobs=[ // role, company, when, big figure, what it measures, points (the first three show, the rest open on request)
 ['Solutions Engineer','Zetaris, remote','Jul 2026 to now','About 18','live product demos in the first six months',[
  'Lead presales end to end for data lakehouse and AI-ready data platform deals: technical discovery, solution design, proof of value deployments and technical win strategy.',
  'Design and present architectures that unify structured, unstructured and streaming sources across a customer’s existing systems without moving the data.',
  'Translate complex architectures, EHR integrations and cloud pipelines into business value for C-level executives, data engineers and IT decision-makers.',
  'Connect platform capabilities in each demo to the audience’s business priorities and technical requirements.',
  'Build RFP/RFI responses, solution blueprints and demo environments that are reused across deals to move the sales pipeline faster.',
  'Lead technical onboarding and enablement for two partner organizations, guiding setup in each partner’s own environment as their technical point of contact.',
  'Support partner-led sales through partner portals and accounts, adding technical expertise to joint integration engagements.',
  'Serve as the trusted technical contact for enterprise customers in healthcare, financial services and manufacturing, drawing on hands-on Snowflake, Databricks and Spark experience.',
  'Bring customer feedback to Product and Engineering to help shape roadmap priorities.']],
 ['Data Engineer','2DOT2INC','Dec 2024 to Jun 2026','5M+','HL7/FHIR records a day',[
  'Integrated Epic, Cerner Millennium and Allscripts into a Snowflake cloud platform.',
  'Built an internal AI assistant (LLM, RAG, LangChain, pgvector) that shows engineers system dependencies, data owners and downstream impact during incidents.',
  'Automated the compliance audit trail for CMS and HCAI regulatory requirements, reducing manual reporting work.',
  'Set data security policies for row-level access, PHI masking and access classification in support of HIPAA audit readiness.',
  'Added automated data quality checks and service-level monitoring to keep clinical reporting accurate.']],
 ['Data Engineer','CloudData Technology LLC','Mar to Dec 2024','99.5%','system uptime, up from 92%',[
  'Moved 20 legacy pipelines, about 5 TB of PHI a month, to AWS Glue and Redshift with no data loss during cutover.',
  'Rebuilt the EDI 837 claims integration, which handles 10M records a month, with blue/green deployment and backward-compatible versioning.',
  'Helped raise uptime through better monitoring and failure handling.',
  'Introduced CI/CD with automated tests and rollback, cutting releases from several days to same day.']],
 ['Undergraduate Technical Intern','Intel Corporation','Aug 2022 to Dec 2023','20+ TB','of manufacturing and supply chain data a week',[
  'Built a wafer yield comparison tool that sales teams used to show enterprise clients the advantages of Intel testers.',
  'Ran workshops and wrote technical guides for foundry engineers and sales teams.',
  'Analyzed the data and presented findings to stakeholders ranging from executives to engineering teams.',
  'Delivered reporting dashboards to 500+ users with Docker and Kubernetes on Intel Cloud Foundry.']]];
const skills=[
 ['Presales and solution consulting','Technical discovery, Solution design, Live demos, Proof of concept (POC), Proof of value (POV), RFP/RFI responses, Solution blueprints, Technical win strategy, Partner enablement, Partner sales support, Partner portals, Executive presentations, Technical workshops'],
 ['Cloud and data platforms','Snowflake, Databricks, AWS Glue, S3, Redshift, EC2, CloudWatch, Azure Data Lake (ADLS), Azure Synapse, Data virtualization, Data lakehouse'],
 ['Integration and streaming','Kafka, Airflow, Fivetran, Airbyte, Flink, Beam, Dagster, REST APIs, HL7/FHIR, EDI 837, ETL/ELT'],
 ['AI and machine learning','LLMs, Retrieval-augmented generation (RAG), LangChain, OpenAI, Vector search, TensorFlow, PyTorch, YOLO, LSTM, SVM'],
 ['Security and governance','HIPAA, Row-level security, Data masking, Data governance, Data lineage'],
 ['Languages','Python, SQL, Bash, Java, C'],['Transformation','dbt, PySpark, pandas, NumPy'],['Data quality','Great Expectations, Monte Carlo'],['Databases','PostgreSQL, Oracle, MySQL, MongoDB'],['Reporting','Tableau, Power BI'],['Infrastructure','Docker, Kubernetes, Terraform, Git'],['Healthcare systems','Epic, Cerner Millennium, Allscripts']];
const pro=[['AWS Solutions Architect, Associate','AWS',2024],['Databricks Certified Data Engineer Associate','Databricks',2024],['Microsoft Azure Data Engineer Associate','Azure',2024],['Confluent Certified Developer for Apache Kafka (CCDAK)','Kafka',2024],['AWS Cloud Practitioner','AWS',2023],['Tableau Certified Consultant','Tableau',2023]]; // name, logo, year
/* Logos live in logos.js, stored by name. Anything without one just shows its name. */
for(const n of ['Azure Data Lake (ADLS)','Azure Synapse'])if(window.LOGOS)LOGOS[n]=LOGOS.Azure;
const logo=(n,k)=>window.LOGOS?.[n]?`<span class="${k}"><img src="${LOGOS[n]}" alt=""></span>`:'';
const certs=[
 ['Prompt Engineering for Developers','','2024'],
 ['AI Enterprise Workflow: Creation and Deployment of ML Models','IBM','January 2024','https://learn.ibm.com/mod/certificate/view.php?id=204470&action=get'],
 ['Generative AI: Introduction and Applications','IBM','January 2024','https://www.coursera.org/account/accomplishments/records/F6ZGYR3XP495'],
 ['Introduction to Large Language Models','Google Cloud','December 2023','https://www.coursera.org/account/accomplishments/records/WPTAUMHDZDQH'],
 ['Software Engineering Job Simulation, Wells Fargo','Forage','December 2023'],
 ['Machine Learning with Apache Spark','Coursera','October 2023','https://www.credly.com/badges/16f136dc-1357-4894-b6f8-e528b1a4d2a5'],
 ['Prompt Engineering for ChatGPT','Vanderbilt University','July 2023','https://coursera.org/share/dba4439503b0ac700f4461f2a1120d27'],
 ['Python for Data Science and AI','Coursera','July 2023','https://www.credly.com/badges/70abfa52-f6d7-4fa1-8416-af9441013902'],
 ['Python','HackerRank','March 2022','https://www.hackerrank.com/certificates/cef5db64067f'],
 ['React','HackerRank','March 2022','https://www.hackerrank.com/certificates/c51f98252b61']];

const li=a=>a.map(x=>`<li>${x}</li>`).join('');
$('jobs').innerHTML=jobs.map(([r,c,w,n,l,t])=>`<li><div>${logo(Object.keys(window.LOGOS||{}).find(k=>c.startsWith(k)),'plate')}<h3>${r}</h3><p class="co">${c}</p><p class="when">${w}</p></div><div>${n?`<p class="fig"><b>${n}</b> ${l}</p>`:''}<ul class="did">${li(t.slice(0,3))}</ul>${t.length>3?`<details><summary><span class="a">Show ${t.length-3} more</span><span class="z">Show less</span><span class="vh"> about ${c}</span></summary><ul class="did">${li(t.slice(3))}</ul></details>`:''}</div></li>`).join('');
$('edu').insertAdjacentHTML('afterbegin',logo('Sacramento State','plate'));
$('skills').innerHTML=skills.map(([a,b])=>`<div><dt>${a}</dt><dd>${b.split(', ').map(n=>`<span class="chip">${logo(n,'tile')}${n}</span>`).join('')}</dd></div>`).join('');
$('pro').innerHTML=pro.map(([p,k,y])=>`<li>${logo(k,'tile')}<span>${p}<small>${y}</small></span></li>`).join('');
$('certs').innerHTML=certs.map(([n,o,d,u])=>`<li><b>${n}</b>${u?`<a href="${u.replace(/&/g,'&amp;')}" aria-label="View credential: ${n}">View</a>`:'<span></span>'}<span>${o}</span><span>${d}</span></li>`).join('');

/* Career line grows as you scroll past it. */
{const L=$('jobs'),grow=()=>{const b=L.getBoundingClientRect();L.style.setProperty('--p',still?1:Math.max(.04,Math.min(1,(innerHeight*.6-b.top)/b.height)))};addEventListener('scroll',grow,{passive:true});addEventListener('resize',grow);L.addEventListener('toggle',grow,true);grow()}

/* Work carousel: swipe, buttons or arrow keys. */
{const t=$('track'),s=[...t.children],at=()=>Math.round(t.scrollLeft/t.clientWidth),go=i=>t.scrollTo({left:(i+s.length)%s.length*t.clientWidth,behavior:still?'auto':'smooth'}),mark=()=>$('where').textContent=`${at()+1} of ${s.length}`;
 $('prev').onclick=()=>go(at()-1);$('next').onclick=()=>go(at()+1);t.addEventListener('scroll',mark,{passive:true});
 t.addEventListener('keydown',e=>{if(e.target===t&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();go(at()+(e.key==='ArrowLeft'?-1:1))}});mark()}

/* Phone tilt, shared by the character and the balls. x and y run from -1 to 1.
   It recentres slowly, so any comfortable way of holding the phone works. iPhones ask permission first. */
const TILT=window.TILT={x:0,y:0,on:false};
if(!still&&matchMedia('(pointer:coarse)').matches){const D=window.DeviceOrientationEvent,b=$('tilt'),say=m=>$('hint').textContent=m;let g0=null,b0=0;
 const c1=v=>Math.max(-1,Math.min(1,v)),read=e=>{if(e.gamma===null||e.beta===null)return;
  const a=screen.orientation?.angle??window.orientation??0,[g,v]=a===90?[e.beta,-e.gamma]:a===270||a===-90?[-e.beta,e.gamma]:[e.gamma,e.beta];
  if(g0===null||Math.abs(g-g0)>90||Math.abs(v-b0)>90){g0=g;b0=v}g0+=(g-g0)*.006;b0+=(v-b0)*.006;TILT.x=c1((g-g0)/24);TILT.y=c1((v-b0)/24);
  if(!TILT.on){TILT.on=true;b.hidden=true;say('Tap me, drag me, or tilt your phone')}},listen=()=>{removeEventListener('deviceorientation',read);addEventListener('deviceorientation',read)};
 listen();
 if(D?.requestPermission){b.hidden=false;b.onclick=async()=>{let ok=false;try{ok=await D.requestPermission()==='granted'}catch{}b.hidden=true;if(ok)listen();else say('Tilt is off. Tap me or drag me instead')}}}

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
