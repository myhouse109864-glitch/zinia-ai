/* Study and Exam section (for students in Bangladesh) */
const COMMON9=["বাংলা ১ম পত্র","বাংলা ২য় পত্র","English 1st Paper","English 2nd Paper","গণিত","তথ্য ও যোগাযোগ প্রযুক্তি","ধর্ম ও নৈতিক শিক্ষা"];
const COMMON11=["বাংলা ১ম পত্র","বাংলা ২য় পত্র","English 1st Paper","English 2nd Paper","তথ্য ও যোগাযোগ প্রযুক্তি"];
const PRIMARY=["আমার বাংলা বই","English For Today","প্রাথমিক গণিত","প্রাথমিক বিজ্ঞান","বাংলাদেশ ও বিশ্বপরিচয়","ধর্ম ও নৈতিক শিক্ষা"];
const JUNIOR=["English For Today","English Grammar and Composition","বাংলা ব্যাকরণ ও নির্মিতি","আনন্দপাঠ","গণিত","বিজ্ঞান","বাংলাদেশ ও বিশ্বপরিচয়","তথ্য ও যোগাযোগ প্রযুক্তি","ধর্ম ও নৈতিক শিক্ষা","কৃষিশিক্ষা","গার্হস্থ্য বিজ্ঞান","চারু ও কারুকলা"];
const DEGREE=["বাংলা","ইংরেজি","ইতিহাস","ইসলামের ইতিহাস ও সংস্কৃতি","দর্শন","রাষ্ট্রবিজ্ঞান","অর্থনীতি","সমাজবিজ্ঞান","সমাজকর্ম","ইসলামিক স্টাডিজ"];
const GROUPS=["বিজ্ঞান (Science)","মানবিক (Arts)","ব্যবসায় শিক্ষা (Commerce)"];
const SSC=[["পদার্থবিজ্ঞান","রসায়ন","জীববিজ্ঞান","উচ্চতর গণিত","বাংলাদেশ ও বিশ্বপরিচয়","কৃষিশিক্ষা","গার্হস্থ্য বিজ্ঞান"],["বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা","ভূগোল ও পরিবেশ","পৌরনীতি ও নাগরিকতা","অর্থনীতি","বিজ্ঞান","কৃষিশিক্ষা","গার্হস্থ্য বিজ্ঞান"],["হিসাববিজ্ঞান","ফিন্যান্স ও ব্যাংকিং","ব্যবসায় উদ্যোগ","বিজ্ঞান","কৃষিশিক্ষা","গার্হস্থ্য বিজ্ঞান"]];
const HSC=[["পদার্থবিজ্ঞান","রসায়ন","জীববিজ্ঞান","উচ্চতর গণিত"],["ইতিহাস","ইসলামের ইতিহাস ও সংস্কৃতি","পৌরনীতি ও সুশাসন","অর্থনীতি","যুক্তিবিদ্যা","সমাজবিজ্ঞান","সমাজকর্ম","ভূগোল"],["হিসাববিজ্ঞান","ব্যবসায় সংগঠন ও ব্যবস্থাপনা","ফিন্যান্স, ব্যাংকিং ও বিমা","উৎপাদন ব্যবস্থাপনা ও বিপণন"]];
const CLASSES=[["১ম শ্রেণি",PRIMARY.slice(0,3)],["২য় শ্রেণি",PRIMARY.slice(0,3)],["৩য় শ্রেণি",PRIMARY],["৪র্থ শ্রেণি",[...PRIMARY,"বাংলাদেশের সংস্কৃতি","খেলাধুলা"]],["৫ম শ্রেণি",PRIMARY],
["৬ষ্ঠ শ্রেণি",["চারুপাঠ",...JUNIOR,"Learning with Happiness","My Technical Education"]],["৭ম শ্রেণি",["সপ্তবর্ণা",...JUNIOR]],["৮ম শ্রেণি",["সাহিত্য কণিকা",...JUNIOR]],
["৯ম শ্রেণি",COMMON9,SSC],["১০ম শ্রেণি",COMMON9,SSC],["একাদশ শ্রেণি",COMMON11,HSC],["দ্বাদশ শ্রেণি",COMMON11,HSC],["BA",DEGREE],["MA",DEGREE]];

document.head.append(el("style","",`
.sbody>*{width:100%;max-width:560px;margin:0 auto;flex-shrink:0}
/* Tablet and desktop: use the whole width */
@media (min-width:768px){.sbody>*{max-width:none}.sbody .sgrid{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}}
.shero{background:var(--panel);border:1px solid var(--line);border-left:6px solid #f59e0b;border-radius:14px;padding:14px}.shero h2{margin:0 0 4px;font-size:19px}.shero p{margin:0;color:var(--muted);font-size:13px;line-height:1.6}
.sgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.book{min-height:86px;text-align:left;padding:12px;border:0;border-left:8px solid #0005;border-radius:4px 14px 14px 4px;color:#fff;font-weight:700;line-height:1.4;box-shadow:0 4px 10px #0004;background:var(--c)}
.pick{display:flex;flex-direction:column;gap:8px}.pick button{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:13px;text-align:left}.pick button.on{background:var(--purple);border-color:var(--purple2);color:#fff}
.sheet{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px;line-height:1.65}
.tag{display:inline-block;font-size:12px;font-weight:700;border-radius:20px;padding:2px 10px;margin-bottom:6px;color:#fff;background:#3b82f6}.tag.a{background:#10b981}.tag.no{background:#ef4444}
.sheet .msg{max-width:100%;background:none;border:0;padding:0}
.ask{position:sticky;bottom:-15px;background:var(--bg);padding:10px 0;display:flex;gap:8px}.ask textarea{flex:1;min-width:0;resize:none;height:50px;background:var(--card);border:2px solid var(--purple2);border-radius:14px;padding:12px}
.form{display:flex;flex-direction:column;gap:6px;width:min(380px,100%);max-height:88vh;overflow-y:auto;background:var(--panel);border:1px solid var(--purple2);border-radius:18px;padding:16px}
.form>*{flex-shrink:0}.form label{font-size:13px;color:var(--muted);margin-top:6px}.form .field{height:44px}.form .row .seg{flex:1}.form .seg:disabled{opacity:.35}
.clock{position:sticky;top:-15px;z-index:2;display:flex;justify-content:space-between;gap:8px;align-items:center;background:var(--panel);border:2px solid var(--line);border-radius:14px;padding:10px 14px;font-weight:700}
.lamp{width:18px;height:18px;border-radius:50%;background:#64748b55}.clock.hot{border-color:#ef4444}.clock.hot .lamp{background:#ef4444;box-shadow:0 0 16px #ef4444;animation:blink .6s infinite alternate}@keyframes blink{to{opacity:.25}}
.opt{display:block;width:100%;text-align:left;margin-top:8px;padding:11px 14px;background:var(--card);border:2px solid var(--line);border-radius:12px}
.opt.on{border-color:var(--purple2);background:var(--purple);color:#fff}.opt.right,.good{border-color:#10b981!important;background:#10b98133!important;color:var(--text)!important}.opt.wrong,.bad{border-color:#ef4444!important;background:#ef444433!important;color:var(--text)!important}
.sheet textarea{width:100%;min-height:90px;margin-top:8px;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:10px}.reply{border:2px solid;border-radius:12px;padding:10px;margin-top:8px;white-space:pre-wrap}
.score{font-size:34px;font-weight:800;text-align:center}.spinwrap{display:flex;flex-direction:column;align-items:center;gap:12px;padding:30px;text-align:center}`));

const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const clockText=s=>bn(Math.floor(s/60)+":"+String(s%60).padStart(2,"0"));
const spoken=s=>(s>=60?bn(Math.floor(s/60))+" মিনিট ":"")+(s%60||s<60?bn(s%60)+" সেকেন্ড":"");
const rich=(box,text)=>{String(text).split("\n").forEach((line,i)=>{if(i)box.append(el("br"));inline(box,math(line))});return box};
const colour=i=>["#6d28d9","#0369a1","#047857","#b45309","#be123c","#4338ca"][i%6];
let exam=null;
function stopExam(){if(exam){clearInterval(exam.timer);exam=null}}

async function call(url,data){await wake();const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
 const d=await r.json();if(!r.ok)throw new Error(d.error||"সার্ভারে সমস্যা হয়েছে।");return d}
const why=e=>e instanceof TypeError||e instanceof SyntaxError?"সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না। ইন্টারনেট দেখে আবার চেষ্টা করুন।":e.message;

function studyPage(title,level,back){
 const body=openPage(title);body.classList.add("sbody");pageLevel=level;pageBack=back;return body}
function hero(body,title,text){const h=el("div","shero");h.append(el("h2","",title),el("p","",text));body.append(h)}
function popup(title,build,closeText="বাতিল"){const m=el("div","modal"),box=el("div","form"),close=()=>m.remove();box.append(el("strong","",title));build(box,close);box.append(btn("mini",closeText,close));m.append(box);document.body.append(m)}

function classPage(){
 if(store.country&&store.country!=="BD")return alert("এই অংশটি শুধু বাংলাদেশের জন্য।");
 if(!store.country){closeMenu();alert("প্রথমে প্রোফাইলে দেশ হিসেবে Bangladesh সিলেক্ট করে সেভ করুন।");return profilePage(true)}
 const body=studyPage("📚 Study & Exam",0,null);hero(body,"আপনার শ্রেণি বেছে নিন","পড়ুন, প্রশ্ন করুন আর নিজেকে যাচাই করুন।");
 const g=el("div","sgrid");CLASSES.forEach((c,i)=>{const b=btn("book",c[0],()=>{
  if(!c[2])return subjectPage(c,c[1],"");
  popup(c[0]+" — বিভাগ বেছে নিন",(box,close)=>GROUPS.forEach((name,n)=>box.append(btn("item",name,()=>{close();subjectPage(c,[...c[1],...c[2][n]],name)}))))});
  b.style.setProperty("--c",colour(i));g.append(b)});body.append(g)}

function subjectPage(c,subjects,group){
 const body=studyPage(c[0],1,classPage);hero(body,"বই বেছে নিন",group||c[0]+"-এর বিষয়সমূহ");
 const g=el("div","sgrid");subjects.forEach((name,i)=>{const b=btn("book","📖 "+name,()=>{
  const book={name,label:[c[0],group,name].filter(Boolean).join(" · "),back:()=>subjectPage(c,subjects,group)};
  popup(book.label,(box,close)=>box.append(btn("primary","📘 Study — পড়ব",()=>{close();readPage(book)}),btn("primary","📝 Exam — পরীক্ষা দেব",()=>{close();examForm(book)})))});
  b.style.setProperty("--c",colour(i));g.append(b)});body.append(g)}

/* Study: questions about this book only */
function readPage(book,busyNow){
 const body=studyPage("📘 "+book.name,2,book.back);store.study=store.study||{};
 const chat=store.study[book.label]=store.study[book.label]||[];
 hero(body,book.label,"এই বইয়ের যেকোনো প্রশ্ন করুন। উত্তরের সাথে বইয়ের কোন অধ্যায়ে আছে তা-ও জানানো হবে। অধ্যায় বা তথ্য বইয়ের সাথে একবার মিলিয়ে নেবেন।");
 chat.forEach(m=>{const s=el("div","sheet"),q=m.role==="user",off=!q&&m.content.includes("[[offbook]]");
  s.append(el("span","tag"+(q?"":off?" no":" a"),q?"প্রশ্ন":off?"অন্য বিষয়":"উত্তর"));
  s.append(off?el("div","",`এটি “${book.name}” বইয়ের প্রশ্ন নয়। এখানে শুধু এই বইয়ের প্রশ্নের উত্তর দেওয়া হয়। অন্য প্রশ্নের জন্য সাধারণ চ্যাট বা সঠিক বইটি বেছে নিন।`):bubble(m));body.append(s)});
 if(busyNow)body.append(el("div","sheet","✍️ উত্তর তৈরি হচ্ছে…"));
 const row=el("div","ask"),f=el("textarea");f.placeholder="এই বই থেকে প্রশ্ন লিখুন…";
 const go=btn("primary","জিজ্ঞাসা",async()=>{const q=f.value.trim();if(!q||book.busy)return;
  book.busy=true;chat.push({role:"user",content:q});save();readPage(book,true);const here=$("pageBody").firstChild;
  try{const d=await call("/api/study",{book:book.label,messages:chat.slice(-9).map(m=>({role:m.role,content:m.content.slice(0,4000)}))});chat.push({role:"assistant",content:d.reply})}
  catch(e){chat.pop();alert("⚠️ "+why(e))}
  book.busy=false;chat.splice(0,chat.length-20);save();
  if(here.isConnected){readPage(book);const all=$("pageBody").querySelectorAll(".sheet");all[all.length-1]?.scrollIntoView({block:"start"})}});
 row.append(f,go);body.append(row)}

/* Exam: settings */
function examForm(book){popup("📝 পরীক্ষার প্রস্তুতি — "+book.name,(box,close)=>{
 const set={type:"mcq",layout:"one",alert:"once"};
 const choice=(label,key,list)=>{box.append(el("label","",label));const row=el("div","row");const bs=list.map(([v,text])=>{const b=btn("seg",text,()=>{set[key]=v;update()});b.dataset.v=v;row.append(b);return b});box.append(row);return()=>bs.forEach(b=>b.classList.toggle("on",b.dataset.v===set[key]))};
 const number=(label,value)=>{const l=el("label","",label),f=el("input","field");f.type="number";f.inputMode="numeric";f.value=value;f.oninput=()=>update();box.append(l,f);return{l,f}};
 const t1=choice("কোন ধরনের প্রশ্নে পরীক্ষা দেবেন?","type",[["mcq","MCQ"],["short","সংক্ষিপ্ত প্রশ্ন"]]);
 const count=number("কয়টি প্রশ্ন চান?",10);
 const t2=choice("প্রশ্নগুলো কীভাবে দেখতে চান?","layout",[["one","একটি করে"],["all","সব একসাথে"]]);
 const per=number("",30);
 box.append(el("label","","কখন সতর্ক সংকেত (Alert) চান?"));const row=el("div","row"),alerts=[["each","প্রতি প্রশ্নে"],["once","শেষের দিকে"],["off","বন্ধ"]].map(([v,text])=>{const b=btn("seg",text,()=>{set.alert=v;update()});b.dataset.v=v;row.append(b);return b});box.append(row);
 box.append(el("label","","বিশেষ কোনো নির্দেশনা? (ঐচ্ছিক)"));const note=el("input","field");note.placeholder="যেমন: শুধু ৫ম অধ্যায় থেকে প্রশ্ন করবেন";note.maxLength=200;box.append(note);
 const total=el("div","shero"),start=btn("primary","▶ পরীক্ষা শুরু করুন",()=>{const v=read();close();beepReady();startExam(book,{...set,...v,note:note.value.trim()})});box.append(total,start);
 const limits=()=>set.type==="mcq"?{max:30,lo:1,hi:60}:{max:15,lo:10,hi:300};
 const read=()=>{const l=limits(),fit=(v,a,b)=>Math.min(b,Math.max(a,Math.round(+v)||a));return{count:fit(count.f.value,1,l.max),per:fit(per.f.value,l.lo,l.hi)}};
 let last="mcq";
 function update(){if(set.type!==last){last=set.type;per.f.value=set.type==="mcq"?30:120}
  const l=limits(),{count:n,per:p}=read();t1();t2();
  count.l.textContent=`কয়টি প্রশ্ন চান? (১–${bn(l.max)})`;per.l.textContent=`প্রতি প্রশ্নে কত সেকেন্ড? (${spoken(l.lo)} থেকে ${spoken(l.hi)})`;
  const can={each:set.layout==="one"&&p>3,once:n*p>10,off:true};if(!can[set.alert])set.alert=can.once?"once":"off";
  alerts.forEach(b=>{b.disabled=!can[b.dataset.v];b.classList.toggle("on",b.dataset.v===set.alert)});
  total.textContent=`মোট সময়: ${spoken(n*p)} (${bn(n)}টি প্রশ্ন × ${spoken(p)})`}
 [count.f,per.f].forEach(f=>f.onchange=()=>{const v=read();count.f.value=v.count;per.f.value=v.per;update()});
 update()})}

/* Warning sound */
let audio=null;
function beepReady(){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume()}catch(e){}}
function beep(){if(!audio)return;[0,.25].forEach(at=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+at;o.frequency.value=880;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.2)})}

function waiting(book,text){const body=studyPage("📝 "+book.name,2,()=>{book.cancel=true;book.back()}),w=el("div","sheet spinwrap");w.append(el("div","spin"),el("div","",text));body.append(w);return w}

async function startExam(book,set){
 const w=waiting(book,"Zinia আপনার জন্য নতুন প্রশ্ন তৈরি করছে…");
 store.asked=store.asked||{};const old=store.asked[book.label]||[];
 try{const d=await call("/api/exam/create",{book:book.label,type:set.type,count:set.count,note:set.note,avoid:old.slice(-25)});
  if(!w.isConnected)return;
  const qs=d.questions.slice(0,set.count).map(q=>{if(set.type!=="mcq")return q;const right=q.options[q.answer],options=[...q.options].sort(()=>Math.random()-.5);return{q:q.q,options,answer:options.indexOf(right)}});
  store.asked[book.label]=[...old,...qs.map(q=>q.q.slice(0,100))].slice(-25);save();
  run(book,set,qs)}
 catch(e){if(!w.isConnected)return;w.innerHTML="";w.append(el("div","","⚠️ "+why(e)),btn("primary","আবার চেষ্টা করুন",()=>startExam(book,set)))}}

function run(book,set,qs){
 const quit=async()=>{if(await dialog({title:"পরীক্ষা বন্ধ করে বের হবেন?"})){stopExam();book.back()}};
 const body=studyPage("📝 "+book.name,2,quit);
 const me=exam={answers:qs.map(()=>null),at:0};
 const clock=el("div","clock"),label=el("span"),left=el("span");clock.append(label,el("i","lamp"),left);body.append(clock);
 const area=el("div");area.style.cssText="display:flex;flex-direction:column;gap:12px";body.append(area);
 const card=i=>{const q=qs[i],s=el("div","sheet");s.append(el("span","tag",`প্রশ্ন ${bn(i+1)}`),rich(el("div"),q.q));
  if(set.type==="mcq")q.options.forEach((o,n)=>{const b=rich(btn("opt","",()=>{if(exam!==me)return;me.answers[i]=n;s.querySelectorAll(".opt").forEach((x,k)=>x.classList.toggle("on",k===n))}),"কখগঘ"[n]+") "+o);s.append(b)});
  else{const f=el("textarea");f.placeholder="আপনার উত্তর লিখুন…";f.maxLength=2000;f.oninput=()=>me.answers[i]=f.value;s.append(f)}
  return s};
 const one=set.layout==="one",total=qs.length*set.per;let begin=Date.now();let shown=-1,warned=-1;
 if(!one)qs.forEach((q,i)=>area.append(card(i)));
 const send=()=>{if(exam!==me)return;stopExam();finish(book,set,qs,me.answers)};
 if(!one)body.append(btn("primary","✅ উত্তর জমা দিন",async()=>{const empty=me.answers.filter(a=>a===null||a==="").length;
  if(await dialog({title:empty?`${bn(empty)}টি প্রশ্নের উত্তর বাকি আছে। তবুও জমা দেবেন?`:"উত্তর জমা দেবেন?"}))send()}));
 /* One at a time: move on (or finish) before the time is over */
 const next=btn("primary","",async()=>{const i=shown;
  if((me.answers[i]===null||me.answers[i]==="")&&!await dialog({title:"উত্তর না দিয়েই এগিয়ে যাবেন?"}))return;
  if(exam!==me||shown!==i)return;
  if(i===qs.length-1)return send();
  begin-=Math.max(0,(i+1)*set.per*1000-(Date.now()-begin));tick()});
 if(one)body.append(next);
 const tick=()=>{if(exam!==me)return;
  const gone=(Date.now()-begin)/1000,all=Math.max(0,Math.ceil(total-gone));
  if(all<=0){stopExam();return finish(book,set,qs,me.answers)}
  let show=all,hot=false,key=-1;
  if(one){const i=Math.floor(gone/set.per);show=Math.ceil((i+1)*set.per-gone);
   if(i!==shown){shown=i;area.innerHTML="";area.append(card(i));next.textContent=i===qs.length-1?"✅ উত্তর জমা দিন":"পরের প্রশ্ন ➜"}
   if(set.alert==="each"){const warn=Math.min(10,Math.max(2,Math.round(set.per*.2)));hot=show<=warn;key=i}}
  if(set.alert==="once"){const warn=Math.min(60,Math.max(5,Math.round(total*.1)));hot=all<=warn;key=0}
  clock.classList.toggle("hot",hot);if(hot&&warned!==key){warned=key;beep();navigator.vibrate?.(200)}
  label.textContent=one?`প্রশ্ন ${bn(shown+1)}/${bn(qs.length)}`:`মোট ${bn(qs.length)}টি প্রশ্ন`;
  left.textContent=one?`${clockText(show)} (মোট ${clockText(all)})`:`⏱ ${clockText(all)}`};
 me.timer=setInterval(tick,200);tick()}

async function finish(book,set,qs,answers){
 let marks;
 if(set.type==="mcq")marks=qs.map((q,i)=>({score:answers[i]===q.answer?1:0}));
 else{const w=waiting(book,"সময় শেষ! Zinia আপনার উত্তর যাচাই করছে…");
  try{const d=await call("/api/exam/check",{book:book.label,items:qs.map((q,i)=>({q:q.q,model:q.answer,given:(answers[i]||"").slice(0,2000)}))});if(!w.isConnected)return;marks=d.results}
  catch(e){if(!w.isConnected)return;w.innerHTML="";w.append(el("div","","⚠️ "+why(e)+" আপনার উত্তর রাখা আছে।"),btn("primary","আবার যাচাই করুন",()=>finish(book,set,qs,answers)));return}}
 results(book,set,qs,answers,marks)}

function results(book,set,qs,answers,marks){
 document.querySelectorAll(".modal").forEach(m=>m.remove());
 const got=marks.reduce((n,m)=>n+m.score,0),pct=Math.round(got/qs.length*100),pass=got/qs.length>=.33;
 const title=!pass?"ফেল — মন খারাপ করবেন না 🤍":pct>=80?"পাস — চমৎকার ফলাফল! 🏆":"পাস — অভিনন্দন! 🎉";
 const words=!pass?"ভুল থেকেই শেখা শুরু হয়। উত্তরগুলো দেখে আবার চেষ্টা করুন, আপনি পারবেন।":pct>=80?"স্বাগতম! আপনার প্রস্তুতি খুবই ভালো।":"স্বাগতম! ৮০% পেতে আরেকটু অনুশীলন করুন।";
 const score=`${bn(Math.round(got*100)/100)} / ${bn(qs.length)} (${bn(pct)}%)`;
 const body=studyPage("📊 ফলাফল",2,book.back);
 const again=()=>btn("primary","🔁 আবার পরীক্ষা দিন",()=>examForm(book));
 hero(body,title,score);body.append(again());
 qs.forEach((q,i)=>{const s=el("div","sheet"),m=marks[i],full=m.score>=1;s.append(el("span","tag"+(full?" a":" no"),`প্রশ্ন ${bn(i+1)} — ${full?"সঠিক":answers[i]===null||answers[i]===""?"উত্তর দেননি":m.score>0?"আংশিক সঠিক":"ভুল"}`),rich(el("div"),q.q));
  if(set.type==="mcq")q.options.forEach((o,n)=>s.append(rich(el("div","opt"+(n===q.answer?" right":n===answers[i]?" wrong":"")),"কখগঘ"[n]+") "+o+(n===answers[i]?"  ← আপনার উত্তর":""))));
  else{s.append(el("div","reply "+(full?"good":"bad"),"আপনার উত্তর: "+(answers[i]||"—")),rich(el("div","reply good"),"সঠিক উত্তর: "+(m.correct||q.answer)));if(m.comment)s.append(rich(el("p","hint"),m.comment))}
  body.append(s)});
 body.append(again());
 popup(title,box=>box.append(el("div","score",score),el("p","hint",words)),"📖 সব উত্তর দেখুন")}

$("studyPage").onclick=classPage;
const studyButton=()=>$("studyPage").classList.toggle("hidden",!!store.country&&store.country!=="BD");
new MutationObserver(studyButton).observe($("historyList"),{childList:true});studyButton();
