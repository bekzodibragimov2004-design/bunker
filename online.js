// Onlayn qism: profil, xonalar ro'yxati, kod bilan kirish.
// Xona egasining telefoni o'yinni boshqaradi, qolganlar unga xabar yuboradi.
// Xabarlar xona kodidan yasalgan kalit bilan shifrlanadi. Ochiq ko'rinadigani: xona nomi, egasi, nechta odam.
const MAX_P=5,MIN_P=4,PFX="bkr5uz-7c1e/",BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const uid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>(x%36).toString(36)).join("");
const store={get(k){try{return JSON.parse(localStorage.getItem(k+SK))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k+SK):localStorage.setItem(k+SK,JSON.stringify(v))}catch{}}};
let me=store.get("bunker-me"),R=null,P=null,my=null,sSeq=0,pSeq=0,hideMine=false,story=true,lastPub="",sentTo={},gone=null,want="",draftAv=0,after="";
const rooms={},subs=new Set(),dup=new Set();
const hosting=()=>!!(R&&R.host&&S.room);

/* ---- shifr ---- */
const enc8=new TextEncoder(),b64=u=>{let s="";for(const x of u)s+=String.fromCharCode(x);return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function mkKey(code,rid){const k=await crypto.subtle.importKey("raw",enc8.encode(code),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:enc8.encode(rid),iterations:150000,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function seal(key,o){const iv=crypto.getRandomValues(new Uint8Array(12));return b64(iv)+"."+b64(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,enc8.encode(JSON.stringify(o)))))}
async function unseal(key,s){const[a,b]=s.split(".");return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un64(a)},key,un64(b))))}
const cleanCode=c=>c.trim().toUpperCase().replace(/\s+/g,"");

/* ---- aloqa ---- */
let cl=[];
const up=()=>cl.some(c=>c.connected);
function connect(){if(!window.mqtt)return;
 cl=BROKERS.map(u=>{const c=mqtt.connect(u,{protocolVersion:5,clean:true,clientId:"b"+uid(14),reconnectPeriod:3000,connectTimeout:9000,keepalive:30,resubscribe:false});
  c.on("connect",()=>{if(subs.size)c.subscribe([...subs],{qos:1});if(hosting()){lastPub="";sentTo={};push()}else if(R)hello();paintNet()});
  c.on("close",paintNet);c.on("error",()=>{});c.on("message",(t,b,p)=>onMsg(t,b,p.retain));return c})}
function sub(t){if(subs.has(t))return;subs.add(t);cl.forEach(c=>c.connected&&c.subscribe(t,{qos:1}))}
function unsub(t){if(subs.delete(t))cl.forEach(c=>c.connected&&c.unsubscribe(t))}
function send(t,o,retain,exp){const b=o===null?"":JSON.stringify({...o,m:uid(10)});cl.forEach(c=>{if(c.connected)c.publish(t,b,{qos:1,retain:!!retain,properties:exp?{messageExpiryInterval:exp}:undefined})})}
const paintNet=()=>{const e=$("#net");if(e)e.textContent=netText()};
const netText=()=>!window.mqtt?"Aloqa kutubxonasi yuklanmadi. Internetni tekshirib, sahifani yangilang.":up()?R&&!R.host&&R.hostAt&&Date.now()-R.hostAt>50000?"Xona egasi aloqadan uzildi. U sahifani ochsa, o'yin davom etadi.":"":"Aloqa o'rnatilmoqda...";
async function onMsg(t,b,ret){if(!t.startsWith(PFX)||b.length>120000)return;const p=t.slice(PFX.length).split("/");
 if(p[0]==="l"){if(!b.length){if(ret)return;delete rooms[p[1]];paintRooms();return}}
 let o;try{o=JSON.parse(b.toString())}catch{return}
 if(!o||typeof o!=="object"||dup.has(o.m))return;dup.add(o.m);if(dup.size>3000)dup.delete(dup.values().next().value);
 if(p[0]==="l"){if(typeof o.name!=="string"||typeof o.chk!=="string")return;const old=rooms[p[1]];if(old&&old.t>o.t)return;if(!old&&Object.keys(rooms).length>60)return;
  rooms[p[1]]={name:o.name.slice(0,24),host:String(o.host).slice(0,14),av:(o.av|0)%16,n:o.n|0,st:o.st|0,t:+o.t||0,chk:o.chk,at:Date.now(),live:!ret};
  if(R&&R.rid===p[1]&&!ret)R.hostAt=Date.now();paintRooms();paintNet();return}
 if(!R||p[1]!==R.rid||typeof o.e!=="string")return;const key=R.key;let d;try{d=await unseal(key,o.e)}catch{return}
 if(!R||R.key!==key)return;
 if(p[2]==="i"){if(hosting())fromPlayer(d);return}
 if(R.host)return;
 if(p[2]==="s"){if(d.seq<=sSeq)return;sSeq=d.seq;if(!ret)R.hostAt=Date.now();if(d.closed){leaveLocal();gone="Xona egasi xonani yopdi.";render(true);return}const was=P&&P.pl.filter(x=>x.x).length;P=d;if(P.pl.filter(x=>x.x).length>(was??99))slam();T={left:0,end:P.te>Date.now()?P.te:0};safeRender(jump())}
 else if(p[2]==="p"&&p[3]===me.id){if(d.seq<=pSeq)return;pSeq=d.seq;if(d.i===-1){leaveLocal();gone="Xona egasi sizni xonadan chiqardi.";render(true);return}my=d;safeRender()}}
function safeRender(top){if(S.scr!=="room")return;try{render(top)}catch(e){console.warn(e)}}

/* ---- xona egasi ---- */
async function advert(){if(!hosting()||S.room.demo)return;const r=S.room;send(PFX+"l/"+r.rid,{name:r.name,host:me.name,av:me.av,n:r.pl.length,st:S.phase?1:0,t:Date.now(),chk:R.chk},true,120)}
const ph=()=>S.room?.on?S.phase:"";
function pub(){const r=S.room,b={name:r.name,ph:ph(),rd:S.round,te:T.end};
 b.pl=r.pl.map((p,i)=>({n:p.name,av:p.av,on:i===0||Date.now()-(p.at||0)<32000?1:0}));
 if(!b.ph)return{...b,te:0};const g=G();
 b.pl.forEach((p,i)=>{p.o=CAT.map((_,k)=>S.open[i][k]||S.phase==="end"?txt(i,k):null);p.x=S.out.indexOf(i)+1});
 Object.assign(b,{turn:S.phase==="turn"&&S.did?S.cur:-1,wait:S.phase==="turn"?waiting():[],did:!!S.did,need:need(),pv:pv(),dis:[g.dis[0],g.dis[1],g.dis[2],DAV[g.di]],ev:event(),brk:broken(),add:added(),radio:S.round>1?g.dis[3][S.round-2]:"",bun:g.bun.map((x,i)=>i<S.bun?x:null),topic:S.phase==="talk"?topic():null,re:!!S.re,cand:S.cand||[],vt:S.phase==="vote"?voters():[],vd:Object.keys(S.votes||{}).map(Number),tal:S.phase==="tally"?S.tal:null,lot:!!S.lot,fate:S.phase==="out"?g.taq[S.out.length-1]:"",tale:S.phase==="end"?tale():null});
 return b}
let chain=Promise.resolve();
function push(){if(!hosting())return;P=pub();const r=S.room,j=JSON.stringify(P);
 const mine=i=>({i,c:ph()?CAT.map((_,k)=>txt(i,k)):null});my=mine(0);
 if(!up()||r.demo)return;const key=R.key,jobs=[];
 if(j!==lastPub){lastPub=j;const seq=stamp();jobs.push([PFX+"r/"+r.rid+"/s",{...P,seq}])}
 r.pl.forEach((p,i)=>{if(!i)return;const m=mine(i),q=JSON.stringify(m);if(sentTo[p.id]!==q){sentTo[p.id]=q;jobs.push([PFX+"r/"+r.rid+"/p/"+p.id,{...m,seq:stamp()}])}});
 if(jobs.length){chain=chain.then(async()=>{for(const[t,o]of jobs)send(t,{e:await seal(key,o)},true,21600)}).catch(()=>{});advert()}}
let st0=0;const stamp=()=>st0=Math.max(st0+1,Date.now());
// har chizishdan oldin: vaqtni yuritish, ovozlarni tekshirish, hammaga yuborish
function roomTick(){if(!hosting())return;const p=ph();
 if(p==="vote"&&voters().every(i=>S.votes[i]!==undefined))closeVote();
 if(!(p==="talk"||p==="tie"||p==="turn"&&S.did))T={left:0,end:0};else if(T.left&&!T.end)T={left:0,end:Date.now()+T.left*1000};
 push()}
function closeVote(){S.tal={};Object.values(S.votes).forEach(c=>S.tal[c]=(S.tal[c]||0)+1);S.phase="tally"}
function fromPlayer(d){if(!d||typeof d.id!=="string"||d.id===me.id)return;const r=S.room;let i=r.pl.findIndex(p=>p.id===d.id);
 if(d.a==="bye"){if(i>0){if(!ph())r.pl.splice(i,1);else r.pl[i].at=0;render()}return}
 if(i<0){if(ph()||r.pl.length>=MAX_P||(r.ban||[]).includes(d.id))return;const used=r.pl.map(p=>p.av);let av=Math.abs(d.av|0)%16;while(used.includes(av))av=(av+1)%16;r.pl.push({id:d.id,name:String(d.name||"Kimdir").slice(0,14),av,at:Date.now()});beep();render();return}
 const was=Date.now()-(r.pl[i].at||0)<32000;r.pl[i].at=Date.now();
 if(d.a==="hi"){if(!was)render();return}
 if(play1(i,d.a,d.v))moved()}
// sahifa har safar tepaga sakramasin: faqat yangi bosqichda yoki navbat sizga kelganda
let lastStage="";
function jump(){if(!P||!P.ph)return false;const say=P.ph==="turn"&&!!P.did&&!!my&&P.turn===my.i,k=[P.ph,P.rd,P.pl.filter(p=>p.x).length,P.re,say].join(),j=k!==lastStage&&!(P.ph==="turn"&&!say&&lastStage.endsWith("true"));lastStage=k;return j}
function moved(){render();if(jump())scrollTo(0,0)}
// sinov: 4 ta bot, xabar tashqariga yuborilmaydi
let botAt=0,botKey="";
setInterval(()=>{if(!hosting()||!S.room.demo||S.scr!=="room")return;const r=S.room,now=Date.now();r.pl.forEach(p=>p.at=now);if(!ph()||dlg.open)return;
 // yangi holatda biroz kutadi, toki siz ham birinchi bo'lib ocha olasiz
 const key=[S.phase,S.round,S.turn,S.did,S.re].join();if(key!==botKey){botKey=key;botAt=now+(S.phase!=="turn"?900:S.did?5000:waiting().includes(0)?6000:1500);return}
 if(now<botAt)return;const pick=a=>a[Math.floor(Math.random()*a.length)];let ok=false;
 if(S.phase==="turn"){if(S.did){if(S.cur>0)ok=play1(S.cur,"next")}else{const i=pick(waiting().filter(i=>i>0));if(i)ok=play1(i,"open",pick([0,1,2,3,4,5,6].filter(k=>!S.open[i][k])))}}
 else if(S.phase==="vote"){const i=voters().find(i=>i>0&&S.votes[i]===undefined);if(i!==undefined){ok=play1(i,"vote",pick(S.cand.filter(c=>c!==i)));botAt=now+900}}
 if(ok)moved()},300);
// o'yinchining harakati (egasi ham shu yo'ldan o'tadi)
function play1(i,a,v){if(!ph())return false;const cur=S.phase==="turn"&&S.did&&S.cur===i;
 if(a==="open"&&S.phase==="turn"&&!S.did&&waiting().includes(i)&&Number.isInteger(v)&&v>=0&&v<7&&!S.open[i][v]){remember();A.open(i+"-"+v);return true}
 if(a==="joker"&&!S.open[i][6]&&!S.out.includes(i)&&S.phase!=="end"){remember();S.open[i][6]=true;return true}
 if(a==="next"&&cur){remember();A.next();return true}
 if(a==="vote"&&S.phase==="vote"&&voters().includes(i)&&S.cand.includes(v)&&v!==i){S.votes[i]=v;return true}
 return false}
const remember=()=>{H.push(JSON.stringify(S));if(H.length>40)H.shift()};
async function openRoom(name,code,demo){const rid=uid(9),key=await mkKey(code,rid);R={rid,code,key,host:true,chk:await seal(key,"bunker")};
 S=fresh();S.scr="room";S.room={rid,code,name,demo,on:false,ban:[],pl:[{id:me.id,name:me.name,av:me.av,at:Date.now()}]};lastPub="";sentTo={};H=[];
 store.set("bunker-room",{rid,code,host:true});sub(PFX+"r/"+rid+"/i");awake();render(true)}

/* ---- mehmon ---- */
async function act(a,v){if(R.host){if(play1(0,a,v))render(true);return}send(PFX+"r/"+R.rid+"/i",{e:await seal(R.key,{id:me.id,a,v,name:me.name,av:me.av})})}
const hello=()=>act("hi");
async function enter(rid,code,chk){const key=await mkKey(code,rid);if(chk)try{if(await unseal(key,chk)!=="bunker")return false}catch{return false}
 R={rid,code,key,host:false,hostAt:Date.now()};P=null;my=null;sSeq=pSeq=0;store.set("bunker-room",{rid,code,host:false});
 sub(PFX+"r/"+rid+"/s");sub(PFX+"r/"+rid+"/p/"+me.id);S.scr="room";awake();hello();render(true);return true}
function leaveLocal(){if(R)["s","i","p/"+me.id].forEach(x=>unsub(PFX+"r/"+R.rid+"/"+x));R=P=my=null;S=fresh();store.set("bunker-room",null);T={left:0,end:0};H=[];try{lock?.release()}catch{}}
let lock;async function awake(){try{lock=await navigator.wakeLock?.request("screen")}catch{}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&R){awake();cl.forEach(c=>!c.connected&&c.reconnect());R.host?advert():hello()}});
setInterval(()=>{if(hosting())advert();else if(R)hello()},12000);
setInterval(()=>{paintRooms();paintNet();if(hosting()&&up()){const j=JSON.stringify(pub());if(j!==lastPub)render()}},4000);

/* ---- ekranlar ---- */
const DOOR=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#4c564c"/><circle cx="32" cy="32" r="22" fill="#262d27"/><g stroke="#a5321f" stroke-width="4" fill="none"><circle cx="32" cy="32" r="13"/><path d="M15 32h34M23.500 17.300l17 29.400M40.500 17.300l-17 29.400"/></g><g fill="#8b9486"><circle cx="32" cy="6" r="2"/><circle cx="32" cy="58" r="2"/><circle cx="6" cy="32" r="2"/><circle cx="58" cy="32" r="2"/></g></svg>`;
const roomList=()=>{const l=Object.entries(rooms).filter(([,r])=>Date.now()-r.at<60000&&(r.live||Math.abs(Date.now()-r.t)<90000)).sort((a,b)=>a[1].st-b[1].st||b[1].t-a[1].t).slice(0,30);
 return l.length?`<div class="rooms">${l.map(([id,r])=>`<button data-a="tap" data-v="${esc(id)}">${DOOR}<h3>${esc(r.name)}</h3><span>${esc(r.host)} · ${r.n}/${MAX_P} kishi · ${r.st?"o'ynalyapti":r.n>=MAX_P?"to'la":"kutyapti"}</span></button>`).join("")}</div>`:`<p class="empty">${up()?"Hozir ochiq xona yo'q. O'zingiz oching yoki do'stingiz ochishini kuting, xona shu yerda o'zi chiqadi.":"Xonalar qidirilyapti..."}</p>`};
const paintRooms=()=>{const e=$("#rooms");if(!e)return;const h=roomList();if(e._h!==h){e._h=h;e.innerHTML=h}
 if(want&&S.scr==="code"&&rooms[want]&&!$("#rcode"))render()};
const homeBtns=()=>`<div class="row">${R?btn("back","Xonaga qaytish","go"):btn("create","Yangi o'yin yaratish","go")+btn("list","O'yinga qo'shilish","line")}</div>`;
const homeRooms=()=>`${gone?`<p class="sky" role="alert">${esc(gone)}</p>`:""}<div class="row sp"><h2 id="xonalar">Ochiq xonalar</h2>${me?btn("prof",esc(me.name)+" · o'zgartirish","line"):""}</div><p id="net" class="net" role="status">${netText()}</p><div id="rooms">${roomList()}</div>`;
const netLine=()=>`<p id="net" class="net" role="status">${netText()}</p>`;
Object.assign(V,{
prof:()=>`<div class="wrap">${langBtns()}<h2>Profil oching</h2><div class="fld"><label for="pname">Ismingiz yoki laqabingiz</label><input type="text" id="pname" maxlength="14" value="${esc(me?.name||"")}" autocomplete="off"></div><h3>Yuzingizni tanlang</h3><div class="faces">${Array.from({length:16},(_,k)=>`<button data-a="face" data-v="${k}" aria-pressed="${k===draftAv}" aria-label="${k+1}-yuz">${mugK(k)}</button>`).join("")}</div><p id="err" class="net" role="alert"></p><div class="row">${btn("psave","Saqlash","go")}${btn("home","Ortga","line")}</div><p class="soft">Parol kerak emas. Profil shu telefonda saqlanadi.</p></div>`,
create:()=>`<div class="wrap"><h2>Xona oching</h2><div class="fld"><label for="rname">Xona nomi</label><input type="text" id="rname" maxlength="24" value="${esc(tr(me.name+" bunkeri"))}" autocomplete="off"></div><div class="fld"><label for="rcode">Xona kodi. Uni do'stlaringizga o'zingiz aytasiz</label><input type="text" id="rcode" maxlength="12" placeholder="Kamida 4 ta harf yoki raqam" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase"></div><p id="err" class="net" role="alert"></p><div class="row">${btn("mkroom","Xonani ochish","go")}${btn("home","Ortga","line")}</div>${netLine()}</div>`,
code:()=>{const r=rooms[want];return`<div class="wrap">${langBtns()}${r?`<h2>${esc(r.name)}</h2><p>Xona egasi: ${esc(r.host)}</p><div class="fld"><label for="rcode">Xona kodi</label><input type="text" id="rcode" maxlength="12" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase"></div><p id="err" class="net" role="alert"></p><div class="row">${btn("rin","Kirish","go")}${btn("home","Ortga","line")}</div>`:`<h2>Xona qidirilyapti</h2><p>Xona egasi sahifani ochiq turgan bo'lsa, bir necha soniyada topiladi.</p><div>${btn("home","Ortga","line")}</div>`}${netLine()}</div>`},
room(){if(!P)return`<div class="wrap"><h2>Eshik taqillatilyapti</h2><p>Xona egasidan javob kutilmoqda.</p>${netLine()}<div>${btn("leave","Chiqish","line")}</div></div>`;return P.ph?gameView():lobby()}
});
function lobby(){const h=R.host,n=P.pl.length;return`<div class="wrap">${langBtns()}<div class="row sp"><h2>${esc(P.name)}</h2>${btn("leave",h?"Xonani yopish":"Chiqish","line")}</div>${netLine()}
${h?`<p>Do'stlaringiz saytda shu xonani bosib, kodni yozadi:</p><div class="code" style="overflow-wrap:anywhere">${esc(R.code)}</div><div class="row">${btn("rstart",n<MIN_P?`Yana ${MIN_P-n} kishi kerak`:"O'yinni boshlash","go","",n<MIN_P?"disabled":"")}${btn("invite","Havolani yuborish")}</div>`:my?"<p>Siz ichkaridasiz. Xona egasi o'yinni boshlashini kuting.</p>":`<p>${n>=MAX_P?"Xona to'la, joy bo'shashini kuting.":"Ro'yxatga qo'shilyapsiz..."}</p>`}
<h3>${n} / ${MAX_P} kishi</h3><div class="crew">${P.pl.map((p,i)=>`<div>${mugK(p.av)}<h3>${esc(p.n)}</h3><span>${i?p.on?"Shu yerda":"Aloqa yo'q":"Xona egasi"}</span>${h&&i?btn("kick","Chiqarish","",i,`aria-label="${esc(p.n)}ni chiqarish"`):""}</div>`).join("")}${Array.from({length:Math.max(0,MAX_P-n)},()=>`<div class="no">Bo'sh joy</div>`).join("")}</div></div>`}
const pn=i=>esc(P.pl[i]?.n??"?");
const clock=()=>`<div class="time" id="tm" role="timer">${fmt(leftT())}</div>`;
function stage(){const h=R.host,i=my?my.i:-1,c=P.turn,mineTurn=i>=0&&c===i,p=P.pl;
 switch(P.ph){
 case"bunker":return`<h3>${P.rd}-raund boshlandi</h3><p>${esc(P.pv)} Har kim xohlagan bitta kartasini ochadi.</p>${h?`<div>${btn("obun","Bunker sirini ochish","go")}</div>`:`<p class="soft">Xona egasi bunker sirini ochyapti...</p>`}`;
 case"turn":{const w=P.wait||[],rest=w.length?`<p class="soft">Hali ochmaganlar: ${w.map(pn).join(", ")}</p>`:"",skip=(a,t)=>h?`<div>${btn(a,t,"line")}</div>`:"";
  if(P.did)return mineTurn?`<h2>Gapiring!</h2><p>Nega bu karta bilan ham sizni ichkarida qoldirish kerak?</p>${clock()}<div>${btn("rnext","Gapirib bo'ldim","go")}</div>`:`<h3>Gapiryapti: ${pn(c)}</h3><p>U o'zini himoya qilyapti. Eshiting va xatosini toping.</p>${clock()}${rest}${skip("hskip","O'tkazib yuborish")}`;
  return w.includes(i)?`<h2>Xohlagan kartangizni oching</h2><p>Navbat yo'q: kim birinchi bossa, o'sha birinchi gapiradi.</p><div class="row">${CAT.map((c,k)=>p[i].o[k]?"":btn("ropen",c,"go",k)).join("")}</div>${rest}${skip("hskip","Kutmasdan bahsga o'tish")}`:`<h3>O'yinchilar karta tanlayapti...</h3>${rest}${skip("hskip","Kutmasdan bahsga o'tish")}`}
 case"talk":return`<h3>Umumiy bahs</h3><p>Kim qolsin, kim chiqsin? Hech qanday shart yo'q, xohlagan odamingizni qoldiring. ${esc(P.pv)}</p>${P.topic?`<p><b>${esc(P.topic[0])}.</b> ${esc(P.topic[1])} Kim hal qiladi?</p>`:""}${clock()}${h?talkBtns():""}`;
 case"vote":{const can=P.vt.includes(i),done=P.vd.includes(i);return`<h2>${P.re?"Qayta ovoz":"Kim tashqarida qolsin?"}</h2>${can&&!done?`<div class="pick">${P.cand.filter(x=>x!==i).map(x=>btn("rvote",pn(x),"go",x)).join("")}</div>`:`<p>${can?"Ovozingiz qabul qilindi, uni hech kim ko'rmaydi.":"Siz bu safar ovoz bermaysiz."}</p>`}<p class="soft">Ovoz berdi: ${P.vd.length} / ${P.vt.length}. Kutilmoqda: ${P.vt.filter(x=>!P.vd.includes(x)).map(pn).join(", ")}</p>${h&&P.vd.length?`<div>${btn("hforce","Kutmasdan sanash","line")}</div>`:""}`}
 case"tally":return`<h3>Ovozlar</h3><div class="list">${P.cand.map(x=>`<div><span>${pn(x)}</span><span class="step">${h?btn("vm","−","",x,`aria-label="${pn(x)}: kamaytirish"`):""}<b>${P.tal[x]|0}</b>${h?btn("vp","+","",x,`aria-label="${pn(x)}: ko'paytirish"`):""}</span></div>`).join("")}</div><p class="soft">${h?"Ovozga ta'sir qiladigan maxsus karta ochilgan bo'lsa, sonlarni to'g'rilang.":"Maxsus kartangiz bo'lsa, hozir oching. Xona egasi natijani tasdiqlaydi."}</p>${h?`<div>${btn("count","Natijani tasdiqlash","go","",P.cand.some(x=>P.tal[x])?"":"disabled")}</div>`:""}`;
 case"tie":return`<h3>Ovozlar teng: ${P.cand.map(pn).join(", ")}</h3><p>Har biriga 30 soniyadan oxirgi so'z.</p>${clock()}${h?`<div class="row">${btn("t30","Vaqtni yangilash")}${btn("revote","Qayta ovoz berish","go")}</div>`:""}`;
 case"out":{const o=p.findIndex(x=>x.x===Math.max(...p.map(y=>y.x)));return`<div class="row"><div style="width:110px">${mugK(p[o].av)}</div><h2>${o===i?"Siz tashqarida qoldingiz":pn(o)+" tashqarida qoldi"}</h2></div><p>${P.lot?"Ovoz yana teng chiqdi, qur'a hal qildi. ":""}${esc(P.fate)}</p>${h?outBtns():""}`}
 }return""}
function myCards(){if(!my?.c||!P.pl[my.i])return my?"":`<p class="empty">Siz tomoshabinsiz. Keyingi o'yinda joy bo'lsa, qo'shilasiz.</p>`;const q=P.pl[my.i],live=!q.x;
 return`<div class="row sp"><h2>Mening kartalarim</h2>${btn("rhide",hideMine?"Ko'rsatish":"Yashirish","line")}</div>${hideMine?"":`<div class="pl mine"><dl>${CAT.map((c,k)=>`<div><dt>${c}</dt><dd>${esc(my.c[k])}<small>${q.o[k]?"Hammaga ochiq":"Faqat siz ko'ryapsiz"}</small></dd>${k===6&&!q.o[6]&&live?btn("rjoker","Ishlatish"):""}</div>`).join("")}</dl></div>`}`}
const boardR=()=>`<div class="ppl">${P.pl.map((p,i)=>({p,i})).sort((a,b)=>a.p.x-b.p.x).map(({p,i})=>`<article class="pl ${p.x?"off":""} ${i===P.turn?"on":""}"><header>${mugK(p.av)}<div><h3>${esc(p.n)}</h3>${p.x?'<span class="stamp">Chiqarildi</span>':""}${p.on?"":"<span>Aloqa yo'q</span>"}${R.host&&!p.x&&P.ph!=="end"?btn("sheet","Boshqarish","",i,`aria-label="${esc(p.n)} kartalarini boshqarish"`):""}</div></header>${p.o.some(Boolean)?`<dl>${CAT.map((c,k)=>p.o[k]?`<div><dt>${c}</dt><dd>${esc(p.o[k])}</dd></div>`:"").join("")}</dl>`:`<div class="dots" role="img" aria-label="7 ta yopiq karta">${CAT.map(()=>"<i></i>").join("")}</div>`}</article>`).join("")}</div>`;
function gameView(){const h=R.host,e=P.ph==="end";return`<div class="wrap">${langBtns()}<div class="row sp"><h2>${e?"O'yin tugadi":P.rd+"-raund, jami 5"}</h2><div class="row">${h&&H.length&&!e?btn("undo","Bekor qilish","line"):""}${btn("leave",h?"Xonani yopish":"Chiqish","line")}</div></div>${netLine()}
${e?`<section class="sky ok"><h2>${P.pl.filter(p=>!p.x).map(p=>esc(p.n)).join(" va ")} yutdi</h2><p>${WIN}</p></section>${h?`<div>${btn("ragain","Yangi o'yin","go")}</div>`:`<p class="soft">Yangi o'yinni xona egasi boshlaydi.</p>`}<h2>Keyin nima bo'ldi</h2>${taleHtml(P.tale)}<h2>Hammaning kartalari</h2>${boardR()}`
:`<section class="now">${stage()}</section>${P.radio?`<div class="radio ${P.ph==="bunker"?"new":""}">${RAD}<p>${esc(P.radio)}</p></div>`:""}${evHtml(P.ev,P.ph==="bunker")}
<details class="sky" id="story" ${story?"open":""}><summary><h3>${esc(P.dis[0])}</h3></summary><p>${esc(P.dis[1])}</p><p>${esc(P.dis[3])}</p><p><b>Yashirinish muddati: ${esc(P.dis[2])}. Joy: ${seats(P.pl.length)} kishiga.</b></p></details>
${myCards()}<h2>Bunkerda nima bor</h2>${bunHtml(P.bun,P.brk,P.add)}<h2>O'yinchilar</h2>${boardR()}`}</div>`}

/* ---- tugmalar ---- */
const err=t=>{const e=$("#err");if(e)e.textContent=t;return 1};
const needMe=then=>{if(me)return false;after=then;draftAv=Math.floor(Math.random()*16);S.scr="prof";return true};
Object.assign(A,{
home(){S.scr="home";want="";gone=null},
prof(){after="";draftAv=me.av;S.scr="prof"},face(v){const n=$("#pname").value;draftAv=+v;setTimeout(()=>{$("#pname").value=n});return 2},
psave(){const n=$("#pname").value.trim();if(n.length<2)return err("Ism kamida 2 ta harf bo'lsin.");me={id:me?.id||uid(16),name:n,av:draftAv};store.set("bunker-me",me);S.scr=after||"home";after=""},
create(){if(!needMe("create"))S.scr="create"},
async demo(){if(R){S.scr="room";return}if(!me)me={id:uid(16),name:"Siz",av:3};await openRoom("Sinov xonasi","SINOV",true);const av=[...Array(16).keys()].filter(k=>k!==me.av);["Bot Akmal","Bot Lola","Bot Jin","Bot Tamada"].forEach((n,k)=>S.room.pl.push({id:"bot"+k,name:n,av:av[k*3],at:Date.now()}));A.rstart();render(true)},
list(){if(!needMe("home"))setTimeout(()=>$("#xonalar")?.scrollIntoView({behavior:"smooth"}))},
back(){S.scr="room"},
tap(v){want=v;if(R)S.scr="room";else if(!needMe("code"))S.scr="code"},
mkroom(){const c=cleanCode($("#rcode").value),n=$("#rname").value.trim()||tr(me.name+" bunkeri");if(c.length<4)return err("Kod kamida 4 ta harf yoki raqam bo'lsin.");if(!up())return err("Aloqa hali yo'q. Bir necha soniyadan keyin qayta bosing.");openRoom(n,c);return 1},
rin(){const c=cleanCode($("#rcode").value),r=rooms[want];if(!c)return err("Kodni yozing.");if(!r)return err("Xona yopilgan.");err("Tekshirilyapti...");enter(want,c,r.chk).then(ok=>{if(!ok)err("Kod noto'g'ri. Xona egasidan qayta so'rang.")});return 1},
leave(){pop(`<h2>${R.host?"Xona yopilsinmi?":"Xonadan chiqasizmi?"}</h2><p>${R.host?"O'yin hamma uchun tugaydi.":"O'yin ketayotgan bo'lsa, xonaga shu kod bilan qaytib kirsa bo'ladi."}</p><div class="row">${btn("leave2",R.host?"Ha, yopish":"Ha, chiqish","go")}${btn("close","Yo'q","line")}</div>`);return 1},
leave2(){A.close();const r=R;if(r.host&&S.room.demo){}else if(r.host){send(PFX+"l/"+r.rid,null,true);const q=stamp();seal(r.key,{closed:1,seq:q}).then(e=>send(PFX+"r/"+r.rid+"/s",{e},true,600));S.room.pl.slice(1).forEach(p=>send(PFX+"r/"+r.rid+"/p/"+p.id,null,true))}else act("bye");leaveLocal();me=store.get("bunker-me");S.scr="home"},
kick(v){const r=S.room,p=r.pl[v];if(!p||ph())return 1;r.pl.splice(v,1);r.ban.push(p.id);delete sentTo[p.id];seal(R.key,{i:-1,seq:stamp()}).then(e=>send(PFX+"r/"+r.rid+"/p/"+p.id,{e},true,600))},
rstart(){const r=S.room;if(r.pl.length<MIN_P)return 1;S.names=r.pl.map(p=>p.name);newGame();S.scr="room";r.on=true;startRound()},
ragain(){S.room.on=false;S.phase="";S.room.ban=[];H=[]},
invite(){const url=location.origin+location.pathname+"?xona="+R.rid,text=LANG==="ru"?`Играем в «Бункер»! Открывайте ссылку, код: ${R.code}`:`Bunker o'ynaymiz! Havolani bosing, kod: ${R.code}`;const copy=()=>navigator.clipboard.writeText(text+"\n"+url).then(()=>pop(`<h2>Nusxalandi</h2><p>Endi Telegram guruhga qo'ying.</p><div>${btn("close","Yopish","go")}</div>`)).catch(()=>pop(`<h2>Shuni yuboring</h2><p style="overflow-wrap:anywhere">${esc(url)}</p><p>Kod: ${esc(R.code)}</p><div>${btn("close","Yopish","go")}</div>`));
 if(navigator.share&&matchMedia("(pointer:coarse)").matches)navigator.share({text,url}).catch(e=>{if(e.name!=="AbortError")copy()});else copy();return 1},
ropen(v){act("open",+v);return 1},rnext(){act("next");return 1},rvote(v){act("vote",+v);return 1},
rjoker(){pop(`<h2>Maxsus karta</h2><p>${esc(my.c[6])}</p><p class="soft">Ochsangiz, hamma ko'radi va xona egasi uni bajaradi.</p><div class="row">${btn("rjoker2","Ishlatish","go")}${btn("close","Keyinroq","line")}</div>`);return 1},
rjoker2(){A.close();act("joker");return 1},
rhide(){hideMine=!hideMine;return 2},
hskip(){if(!R.host){act("next");return 1}remember();S.did?A.next():A.skipall()},hforce(){remember();closeVote()}
});
document.addEventListener("toggle",e=>{if(e.target.id==="story")story=e.target.open},true);
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const b={rcode:S.scr==="create"?"mkroom":"rin",rname:"mkroom",pname:"psave"}[e.target.id];if(b)$(`[data-a=${b}]`)?.click()});

// xabar yetib borguncha tugma ikki marta bosilmasin
document.addEventListener("click",e=>{const b=e.target.closest("[data-a=ropen],[data-a=rnext],[data-a=rvote]");if(b&&R&&!R.host){const all=b.parentElement.querySelectorAll("button");all.forEach(x=>x.disabled=true);setTimeout(()=>all.forEach(x=>x.disabled=false),3000)}});

/* ---- boshlash ---- */
function bootNet(){sub(PFX+"l/+");connect();const q=new URLSearchParams(location.search).get("xona"),s=store.get("bunker-room");
 if(s&&me){if(s.host&&S.room&&S.room.rid===s.rid){R={rid:s.rid,code:s.code,host:true};const w=S;S=fresh();mkKey(s.code,s.rid).then(async k=>{R.key=k;R.chk=await seal(k,"bunker");S=w;S.scr="room";sub(PFX+"r/"+s.rid+"/i");awake();render(true)})}
  else if(!s.host){S=fresh();enter(s.rid,s.code)}else store.set("bunker-room",null)}
 else if(S.room||S.scr==="room")S=fresh();
 if(!R&&["prof","create","code","room"].includes(S.scr))S.scr="home";
 if(q){history.replaceState(null,"",location.pathname+(SK?"?u="+SK:""));if(!(s&&s.rid===q)){want=q;if(!needMe("code"))S.scr="code"}}}
boot();

/* ---- yangi versiya chiqsa, sahifa o'zi yangilanadi (o'yin va yozish paytida tegmaydi) ---- */
const VER=/online\.js\?v=(\d+)/,myVer=VER.exec(document.documentElement.innerHTML)?.[1];
async function checkVer(){if(R||S.scr!=="home")return;try{const v=VER.exec(await(await fetch(location.href,{cache:"reload"})).text())?.[1];
 if(!v||v===myVer||R||S.scr!=="home"||sessionStorage.getItem("bunker-ver")===v)return;sessionStorage.setItem("bunker-ver",v);location.reload()}catch{}}
checkVer();document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&checkVer());
