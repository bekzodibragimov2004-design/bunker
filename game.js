/* ---- kod va tasodif: bir xil kod har telefonda bir xil kartalarni beradi ---- */
const AB="ABDEFGHKLMNPRSTUXYZ";
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mkCode=n=>AB[n-4]+Array.from({length:4},()=>AB[Math.floor(Math.random()*AB.length)]).join("");
const cache={};
function game(code){
  if(cache[code])return cache[code];
  const n=AB.indexOf(code[0])+4,r=rng([...code].reduce((h,x)=>h*31+AB.indexOf(x)+7|0,11));
  const g=shuf(GEN,r),m=Math.max(3,Math.ceil(n/2)),fert=shuf(g.slice(0,n).map((_,i)=>i<m),r);
  const bio=g.map((x,i)=>{const[t,a]=x.split("|"),f=i<n?fert[i]:r()<.5;return{f,t:t+", "+(a||18+Math.floor(r()*r()*62)+" yosh")+". Nasl: "+(f?"bor":"yo'q")}});
  const d=DECK.map((x,c)=>c===1?bio:shuf(x,r));
  const G0={n,d,di:DIS.indexOf(shuf(DIS,r)[0]),bun:shuf(BUN,r).slice(0,5),thr:shuf(THR,r).slice(0,3),taq:shuf(TAQ,r),hik:HIK.map(h=>[h[0],shuf(h[1],r)[0]]),mix:shuf(Array.from({length:16},(_,i)=>i),r)};
  G0.dis=DIS[G0.di];return cache[code]=G0;
}
// bunkerda har doim 2 kishi qoladi, qolganlarini istalgan raundda chiqarish mumkin
const seats=()=>2,need=()=>alive().length-2;

/* ---- holat ---- */
const SK=new URLSearchParams(location.search).get("u")||"";
const fresh=()=>({v:1,scr:"home",names:["","","","",""]});
let S=fresh(),H=[],T={left:0,end:0},shown=null;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt()+";");
const raw=i=>S.names[i]?.trim()||(i+1)+"-o'yinchi",nm=i=>esc(raw(i));
const G=()=>game(S.code);
const idx=(i,c)=>S.rep[i+"-"+c]??i;
const bio=i=>G().d[1][idx(i,1)];
const txt=(i,c)=>c===1?bio(i).t:G().d[c][idx(i,c)];
const alive=()=>S.names.map((_,i)=>i).filter(i=>!S.out.includes(i));
// bu raundda hali karta ochmaganlar: navbat yo'q, kim xohlasa o'sha ochadi
const waiting=()=>alive().filter(i=>!(S.done||[]).includes(i)&&S.open[i].some(o=>!o));
const save=()=>{try{localStorage.setItem("bunker3"+SK,JSON.stringify(S))}catch{}};
const btn=(a,t,c="",v="",x="")=>`<button class="${c}" data-a="${a}" data-v="${v}" ${x}>${t}</button>`;
const cards=(i,all)=>"<dl>"+CAT.map((c,k)=>all||S.open[i][k]?`<div><dt>${c}</dt><dd>${esc(txt(i,k))}</dd></div>`:"").join("")+"</dl>";

/* ---- taymer ---- */
function setT(s){T={left:s,end:0};}
const leftT=()=>T.end?Math.max(0,Math.ceil((T.end-Date.now())/1000)):T.left;
const fmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const timer=()=>`<div class="row"><div class="time" id="tm" role="timer">${fmt(leftT())}</div>${btn("tgo",T.end?"To'xtatish":"Vaqtni boshlash","","",'id="tb"')}</div>`;
let ac;const audio=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}};
function slam(){try{const t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*1.2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/ac.sampleRate*6);const n=ac.createBufferSource(),f=ac.createBiquadFilter(),o=ac.createOscillator(),g=ac.createGain();n.buffer=b;f.type="lowpass";f.frequency.value=420;o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(30,t+.5);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+1.1);n.connect(f).connect(g);o.connect(g);g.connect(ac.destination);n.start();o.start();o.stop(t+1.1)}catch{}}
function beep(){try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=520;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.7)}catch{}try{navigator.vibrate?.(300)}catch{}}
setInterval(()=>{const e=$("#tm");if(!T.end)return;const l=leftT();if(e){e.textContent=fmt(l);e.classList.toggle("end",l<=5)}if(!l){T={left:0,end:0};beep();const b=$("#tb");if(b)b.textContent="Vaqt tugadi"}},250);

/* ---- rasm ---- */
const SKIN=["#c98f6a","#e0b08a","#a86f4c","#d8a27c"],COL=["#5d6b4a","#7c2b20","#3f5563","#8a6a2c","#57435f","#39433a"];
const mug=i=>mugK(S.room?S.room.pl[i]?.av??i:S.code?G().mix[i]:i);
function mugK(k){const t=k%8,c=COL[k%6],sk=t===3?"#7fae6c":t===6?"#98a3a0":SKIN[k%4];
 const eyes='<circle cx="39" cy="49" r="3.4" fill="#17170f"/><circle cx="61" cy="49" r="3.4" fill="#17170f"/>',brow='<path d="M32 42l12 3M68 42l-12 3" stroke="#17170f" stroke-width="3"/>';
 const f=[
 `<path d="M27 40q0-22 23-22t23 22v22q-6 16-23 16T27 62z" fill="#2f362f"/><circle cx="38" cy="47" r="11" fill="#17170f"/><circle cx="62" cy="47" r="11" fill="#17170f"/><circle cx="38" cy="47" r="8" fill="#a8d8a0"/><circle cx="62" cy="47" r="8" fill="#a8d8a0"/><circle cx="50" cy="70" r="12" fill="#596258"/><path d="M44 66h12M44 70h12M44 74h12" stroke="#17170f" stroke-width="2"/>`,
 eyes+brow+`<path d="M27 54q4 34 23 34t23-34q-10 8-23 8t-23-8z" fill="#2a1d14"/><path d="M42 65q8 5 16 0" stroke="${sk}" stroke-width="3" fill="none"/><path d="M22 34q2-24 28-24t28 24z" fill="#17170f"/><path d="M20 30h60v9H20z" fill="#3b2c20"/>`,
 `<circle cx="39" cy="49" r="3.4" fill="#17170f"/><path d="M26 34l48 14" stroke="#17170f" stroke-width="3"/><path d="M52 42h18v12q-9 7-18 0z" fill="#17170f"/><path d="M40 66q10-6 20 1" stroke="#17170f" stroke-width="3" fill="none"/><path d="M27 36q-2-20 23-20t23 20q-20-10-46 0z" fill="#7c2b20"/><path d="M34 58l8 12" stroke="#7c2b20" stroke-width="2"/>`,
 `<ellipse cx="38" cy="50" rx="9" ry="12" fill="#17170f" transform="rotate(-18 38 50)"/><ellipse cx="62" cy="50" rx="9" ry="12" fill="#17170f" transform="rotate(18 62 50)"/><circle cx="41" cy="45" r="2.5" fill="#fff"/><circle cx="65" cy="45" r="2.5" fill="#fff"/><path d="M45 70h10" stroke="#17170f" stroke-width="3"/><path d="M38 22L30 6M62 22L70 6" stroke="#7fae6c" stroke-width="4"/><circle cx="30" cy="6" r="5" fill="#c62a1b"/><circle cx="70" cy="6" r="5" fill="#c62a1b"/>`,
 eyes+`<path d="M41 67h18" stroke="#17170f" stroke-width="3"/><path d="M22 36q2-26 28-26t28 26z" fill="#b98d1c"/><path d="M18 34h64v7H18z" fill="#8a6a2c"/><circle cx="50" cy="24" r="8" fill="#efe9d3"/><path d="M30 60l6 6m-6 0l6-6" stroke="#17170f" stroke-width="2"/>`,
 `<path d="M24 82q-6-68 26-68t26 68H66q8-40-4-46-20 0-28 2-4 12 0 44z" fill="#17170f"/>`+eyes+`<path d="M33 45l12-2M55 43l12 2" stroke="#17170f" stroke-width="2"/><path d="M42 66q8 6 16 0-8-5-16 0z" fill="#c62a1b"/><path d="M57 67l20 6" stroke="#efe9d3" stroke-width="3"/><circle cx="78" cy="73" r="2.5" fill="#c62a1b"/>`,
 `<path d="M30 42h40v14H30z" fill="#17170f"/><circle cx="40" cy="49" r="4" fill="#c62a1b"/><circle cx="60" cy="49" r="4" fill="#c62a1b"/><path d="M36 66h28v8H36zM43 66v8M50 66v8M57 66v8" stroke="#17170f" stroke-width="2" fill="none"/><path d="M50 20V8" stroke="#98a3a0" stroke-width="4"/><circle cx="50" cy="7" r="5" fill="#a8d8a0"/><circle cx="24" cy="50" r="5" fill="#596258"/><circle cx="76" cy="50" r="5" fill="#596258"/>`,
 `<path d="M22 44h56" stroke="#17170f" stroke-width="5"/><circle cx="38" cy="46" r="11" fill="#596258"/><circle cx="62" cy="46" r="11" fill="#596258"/><circle cx="38" cy="46" r="7" fill="#b98d1c"/><circle cx="62" cy="46" r="7" fill="#b98d1c"/><path d="M38 66q12 12 24 0z" fill="#17170f"/><path d="M42 67h5v5M55 67h-4v4" fill="#efe9d3"/><path d="M56 20l8 14m-9-6l7-3m-3 9l7-4" stroke="#7c2b20" stroke-width="2"/>`][t];
 return`<svg class="mug" viewBox="0 0 100 110" aria-hidden="true"><path d="M0 22h100M0 44h100M0 66h100M0 88h100" stroke="#17170f33" stroke-width="2"/><path d="M8 112q2-28 42-28t42 28z" fill="${c}"/><path d="M50 84q40 0 42 28H60z" fill="#0004"/><path d="M41 72h18v16q-9 7-18 0z" fill="${sk}"/><path d="M27 42q0-24 23-24t23 24v14q-3 24-23 24T27 56z" fill="${sk}"/><path d="M58 19q15 5 15 23v14q-2 20-16 23 6-30 1-60z" fill="#0003"/>${f}</svg>`}
const eye=(x,y,s,c="#e9e2b0")=>`<g class="ey" transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0q9-11 18 0-9 9-18 0zM4 0q9-11 18 0-9 9-18 0z" fill="${c}"/><circle cx="-12" r="3" fill="#0a0d0b"/><circle cx="14" r="3" fill="#0a0d0b"/></g>`;
const bolts=(n,R,q)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return`<circle cx="${(R*Math.cos(a)).toFixed(1)}" cy="${(R*Math.sin(a)).toFixed(1)}" r="${q}" fill="#7d877b"/><circle cx="${(R*Math.cos(a)+1.5).toFixed(1)}" cy="${(R*Math.sin(a)+2).toFixed(1)}" r="${q*.6}" fill="#39423a"/>`}).join("");
const ART=`<svg viewBox="0 0 720 640" role="img" aria-label="Qorong'i yo'lakdagi yarim ochiq bunker eshigi, ichkaridan ko'zlar qarab turibdi">
<defs><linearGradient id="st" x2="1" y2="1"><stop stop-color="#5b665b"/><stop offset="1" stop-color="#2a322b"/></linearGradient><radialGradient id="rd"><stop stop-color="#ff5a40"/><stop offset=".25" stop-color="#c62a1b" stop-opacity=".55"/><stop offset="1" stop-color="#c62a1b" stop-opacity="0"/></radialGradient><radialGradient id="in"><stop stop-color="#4a120b"/><stop offset="1" stop-color="#060807"/></radialGradient></defs>
<path d="M0 0h720v560H0z" fill="#1b211c"/><path d="M0 130h720M0 290h720M0 440h720M180 0v130M470 0v130M90 130v160M640 130v160M50 440v120" stroke="#0d100e" stroke-width="4"/>
<path d="M0 560h720v80H0z" fill="#0f1310"/><path d="M0 556h720v16H0z" fill="#b98d1c"/><path d="${Array.from({length:19},(_,i)=>`M${i*40} 572l16-16h18l-16 16z`).join("")}" fill="#0d100e"/>
<path d="M0 36h720v26H0z" fill="#4c564c"/><path d="M0 52h720v10H0z" fill="#262d27"/><path d="M0 78h250v16H0z" fill="#7c2b20"/><path d="M236 78h16v60h-16z" fill="#5c1f17"/><path d="M130 28h18v42h-18zM560 28h18v42h-18z" fill="#6b766a"/>
<circle class="al" cx="360" cy="84" r="190" fill="url(#rd)"/><path d="M334 96q0-34 26-34t26 34z" fill="#ff6a50"/><path d="M326 94h68v12h-68z" fill="#4c564c"/>
<g transform="translate(330 340)"><circle r="214" fill="#0a0d0b"/><circle r="206" fill="url(#st)"/><circle r="166" fill="#0a0d0b"/>${bolts(18,186,8)}<circle r="158" fill="url(#in)"/>
${eye(-70,-30,1.2)}${eye(-98,34,.8,"#c9e6b0")}${eye(-20,-86,.7)}${eye(-50,84,1,"#ff8a70")}${eye(4,20,.75,"#c9e6b0")}
<path d="M-128 150q-14-60 10-76M-112 152q-6-54 16-72" stroke="#060807" stroke-width="7" fill="none"/></g>
<g transform="translate(498 346)"><ellipse rx="150" ry="176" cx="14" cy="6" fill="#060807"/><ellipse rx="142" ry="170" fill="url(#st)"/><ellipse rx="118" ry="144" fill="#39433a"/><path d="M0-144a118 144 0 0 1 0 288 150 150 0 0 0 0-288z" fill="#0003"/>
<path d="M-80-62h118v34h-118z" fill="#cbc3a7" transform="rotate(-6)"/><text x="-68" y="-37" transform="rotate(-6)" font-family="Saira Stencil One,Impact" font-size="22" fill="#8d170b">JOY YO'Q</text>
<g transform="translate(6 40)"><circle r="66" fill="none" stroke="#0d100e" stroke-width="20"/><circle r="66" fill="none" stroke="#a5321f" stroke-width="13"/><path d="M-60 0H60M-30-52L30 52M30-52L-30 52" stroke="#a5321f" stroke-width="11"/><circle r="20" fill="#7d877b"/><circle r="9" fill="#262d27"/></g>
<path d="M-60 96l8 26m6-28l6 26m8-28l4 26m-40-8l44-14" stroke="#cbc3a7" stroke-width="3" opacity=".6"/></g>
<g stroke="#8b9486" stroke-width="4" opacity=".7"><path d="M34 190v44m12-44v44m12-44v44m12-44v44M26 226l54-28M100 190v44m12-44v44m12-44v44"/></g>
<text x="60" y="494" font-family="Saira Stencil One,Impact" font-size="25" fill="#a5321f" transform="rotate(-9 60 494)">U YOLG'ON</text><text x="62" y="524" font-family="Saira Stencil One,Impact" font-size="25" fill="#a5321f" transform="rotate(-9 62 524)">GAPIRDI</text>
<path d="M566 560q4-30 40-28 30 2 40 28zM640 552q34 6 56-14" fill="#5a5148"/><path d="M640 552q34 6 56-14" stroke="#8a6a5c" stroke-width="4" fill="none"/><path d="M572 560q-16-4-16-10 8-16 24-14z" fill="#5a5148"/><circle cx="586" cy="534" r="8" fill="#8a6a5c"/><circle cx="570" cy="546" r="3" fill="#ff5a40"/>
<path d="M60 600q0-34 30-34t30 34l-8 6v12H68v-12z" fill="#cbc3a7"/><circle cx="79" cy="594" r="7" fill="#0f1310"/><circle cx="101" cy="594" r="7" fill="#0f1310"/><path d="M84 608v10m6-10v10m6-10v10" stroke="#0f1310" stroke-width="3"/>
</svg>`;
const RAD=`<svg viewBox="0 0 44 40" aria-hidden="true"><path d="M10 12L32 2" stroke="#a8d8a0" stroke-width="3"/><rect y="11" width="44" height="28" rx="4" fill="#3b463b"/><circle cx="14" cy="25" r="8" fill="#0d100e"/><path d="M27 18h12M27 24h12" stroke="#a8d8a0" stroke-width="3"/><circle cx="33" cy="32" r="3" fill="#c62a1b"/></svg>`;

/* ---- ekranlar ---- */
const V={
home:()=>`<header class="hero"><div class="torch"></div><div class="in"><div class="t">${langBtns()}<h1>${LANG==="ru"?"Бункер":"Bunker"}</h1><p>Tashqarida dunyo tugadi. Ichkarida faqat 2 kishiga joy bor. Yolg'on gapiring, qo'rqiting, yalining, faqat eshik ortida qolmang.</p>
${homeBtns()}<p class="soft" style="font-size:15px">18+. Qo'pol hazil bor, xafa bo'ladiganlar tashqarida qolsin.</p></div>${ART}</div></header><div class="haz"></div>
<div class="wrap">${homeRooms()}
<h2>Qanday o'ynaladi</h2><ol><li>Har kim 7 ta yashirin karta oladi: kasb, gen, sog'liq, hobbi, yuk, fakt va maxsus imkoniyat.</li><li>O'yin 5 raund. Har raundda bunkerdan yangi sir ochiladi va radiodan tashqaridagi xabar keladi.</li><li>Har raundda har kim xohlagan bitta kartasini ochadi va 30 soniyada o'zini himoya qiladi. Navbat yo'q: kim birinchi bossa, o'sha birinchi gapiradi.</li><li>Har 2 raundda falokat bunkerga ham yetib keladi: jihozlar buziladi, kimningdir kartasi o'zgaradi yoki bahs vaqti almashadi.</li><li>Keyin 1 daqiqa umumiy bahs. Istagan raundda ovoz berib, odam chiqarsa bo'ladi: eng ko'p ovoz olgan tashqarida qoladi. Hech kimni chiqarmasdan keyingi raundga o'tish ham mumkin.</li><li>Bunkerda qolish uchun hech qanday shart yo'q: kasb, gen yoki sog'liq muhim emas, kim qolishini ovozlar hal qiladi.</li><li>Bunkerda faqat 2 kishi qoladi va yutadi. 2 kishi qolishi bilan o'yin tugaydi, 5-raundda esa ortiqchalar albatta chiqariladi.</li><li>Ovoz teng bo'lsa, 30 soniyadan oxirgi so'z va qayta ovoz. Yana teng bo'lsa, qur'a tashlanadi.</li><li>Maxsus kartani istalgan paytda ochib ishlatish mumkin. Oxirgi chiqqan o'yinchi ham ovoz beradi.</li></ol><div class="row">${btn("demo","Botlar bilan sinab ko'rish")}${btn("setup","Bitta telefonda o'ynash","line")}</div></div>`,
setup:()=>`<div class="wrap"><div class="row sp"><h2>Kimlar o'ynaydi?</h2>${btn("home","Bosh sahifa","line")}</div>
<div class="names">${S.names.map((n,i)=>`<div><input type="text" id="n${i}" data-n="${i}" maxlength="18" value="${esc(n)}" placeholder="${i+1}-o'yinchi" aria-label="${i+1}-o'yinchi ismi" autocomplete="off">${S.names.length>4?btn("del","×","line",i,`aria-label="${i+1}-o'yinchini olib tashlash"`):""}</div>`).join("")}</div>
<div class="row">${btn("add","O'yinchi qo'shish","","",S.names.length>15?"disabled":"")}<span class="soft">${S.names.length} kishi: ${seats(S.names.length)} tasi bunkerga kiradi</span></div>
<div>${btn("deal","Kartalarni tarqatish","go")}</div></div>`,
deal:()=>`<div class="wrap"><h2>Kartalaringizni yashirincha ko'ring</h2><p>Ismingizni bosing, kartalaringizni o'qing, yashiring va telefonni keyingi odamga bering.</p>
<div class="list">${S.names.map((_,i)=>`<div><span>${nm(i)}</span>${btn("peek",S.seen[i]?"Yana ko'rish":"Kartalarni ko'rish",S.seen[i]?"line":"",i)}</div>`).join("")}</div>
<div class="row">${btn("begin","O'yinni boshlash","go")}${btn("setup","Ortga","line")}</div></div>`,
play:()=>{const P={bunker,turn,talk,vote,pass,tally,tie,out,end}[S.phase]();return S.phase==="pass"?P:`<div class="wrap"><div class="row sp"><h2>${S.phase==="end"?"O'yin tugadi":S.round+"-raund, jami 5"}</h2><div class="row">${H.length?btn("undo","Bekor qilish","line"):""}${btn("home","Chiqish","line")}</div></div>
${S.phase==="end"?P:disaster(G())+radio()+evHtml(event(),S.phase==="bunker")+bunHtml(G().bun.map((b,i)=>i<S.bun?b:null),broken(),added())+`<section class="now">${P}</section>`+board()}</div>`}
};
const radio=()=>S.round>1?`<div class="radio ${S.phase==="bunker"?"new":""}">${RAD}<p>${esc(G().dis[3][S.round-2])}</p></div>`:"";
const disaster=g=>`<details class="sky" ${S.scr!=="play"||S.phase==="bunker"&&S.round===1?"open":""}><summary><h3>${esc(g.dis[0])}</h3></summary><p>${esc(g.dis[1])}</p><p>${esc(DAV[g.di])}</p><p><b>Yashirinish muddati: ${g.dis[2]}. Joy: ${seats(g.n)} kishiga.</b></p></details>`;
const board=()=>{const cur=S.phase==="turn"?S.cur:-1;return`<div class="ppl">${[...alive(),...S.out].map(i=>{const o=S.out.includes(i);return`<article class="pl ${o?"off":""} ${i===cur?"on":""}"><header>${mug(i)}<div><h3>${nm(i)}</h3>${o?`<span class="stamp">Chiqarildi</span>`:btn("sheet","Kartalar","",i,`aria-label="${nm(i)} kartalari"`)}</div></header>${S.open[i].some(Boolean)?cards(i):`<div class="dots" role="img" aria-label="7 ta yopiq karta">${CAT.map(()=>"<i></i>").join("")}</div>`}</article>`}).join("")}</div>`};
const pv=()=>S.round<5?`Bunkerda 2 kishi qoladi, yana ${need()} kishi chiqishi kerak.`:`Oxirgi raund: yana ${need()} kishi chiqishi kerak.`;
// bahsdan keyin: ovoz berish yoki odam chiqarmasdan keyingi raund (5-raundda faqat ovoz)
const talkBtns=()=>`<div class="row">${btn("tovote","Ovoz berish","go")}${S.round<5?btn("nextr","Hech kimni chiqarmasdan keyingi raund","line"):""}</div>`;
const outBtns=()=>`<div class="row">${need()<1?btn("after","Natijani ko'rish","go"):(S.round<5?btn("nextr","Keyingi raund","go"):"")+btn("after","Yana bir kishini chiqarish",S.round<5?"line":"go")}</div>`;
function bunker(){return`<h3>Bunker haqida yangi ma'lumot</h3><p>${pv()} Har kim xohlagan bitta kartasini ochadi.</p><div>${btn("obun","Bunker kartasini ochish","go")}</div>`}
function turn(){const w=waiting(),i=S.cur;
 if(S.did)return`<h3>Gapiryapti: ${nm(i)}</h3><p>30 soniyada tushuntiring: nega bu karta bilan ham sizni ichkarida qoldirish kerak?</p>${timer()}<div>${btn("next",w.length?"Keyingi o'yinchi":"Umumiy bahsga o'tish","go")}</div>`;
 if(i>=0)return`<h3>Navbat: ${nm(i)}</h3><p>Qaysi kartani ochasiz?</p><div class="row">${CAT.map((c,k)=>S.open[i][k]?"":btn("open",c,"go",i+"-"+k)).join("")}</div><div>${btn("who","Boshqa o'yinchi","line",-1)}</div>`;
 return`<h3>Kim karta ochadi?</h3><p>Navbat yo'q: kim xohlasa, o'sha birinchi ochadi.</p><div class="row">${w.map(x=>btn("who",nm(x),"go",x)).join("")}</div><div>${btn("skipall","Kutmasdan bahsga o'tish","line")}</div>`}
const topic=()=>S.round>2?G().thr[S.round-3]:null;
function talk(){const q=topic();return`<h3>Umumiy bahs</h3><p>Kim qolsin, kim chiqsin? Hech qanday shart yo'q, xohlagan odamingizni qoldiring. ${pv()}</p>${q?`<p><b>${esc(q[0])}.</b> ${esc(q[1])} Kim hal qiladi?</p>`:""}${timer()}${talkBtns()}`}
function vote(){return`<h3>${S.re?"Qayta ovoz: "+S.cand.map(nm).join(", "):"Ovoz berish"}</h3><p>Yashirin usulda telefon qo'ldan qo'lga o'tadi. Ochiq usulda hamma birdan barmog'i bilan ko'rsatadi, siz sanaysiz.</p><div class="row">${btn("secret","Yashirin ovoz","go")}${btn("hand","O'zimiz sanaymiz")}</div>`}
const voters=()=>[...alive(),...S.out.slice(-1)];
function pass(){const w=voters()[S.k];return`<div class="wrap"><div class="big">${shown==="v"?`<h2>${nm(w)}, kim tashqarida qolsin?</h2><div class="pick">${S.cand.filter(c=>c!==w).map(c=>btn("cast",nm(c),"",c)).join("")}</div>`:`<p class="soft">Ovoz ${S.k+1} / ${voters().length}</p><h2>Telefonni ${nm(w)}ga bering</h2>${btn("vshow","Men "+nm(w)+"man","go")}`}</div></div>`}
function tally(){return`<h3>Ovozlar</h3><p>Maxsus karta ishlatilgan bo'lsa, sonlarni shu yerda to'g'rilang.</p><div class="list">${S.cand.map(c=>`<div><span>${nm(c)}</span><span class="step">${btn("vm","−","",c,`aria-label="${nm(c)}: kamaytirish"`)}<b>${S.tal[c]||0}</b>${btn("vp","+","",c,`aria-label="${nm(c)}: ko'paytirish"`)}</span></div>`).join("")}</div><div>${btn("count","Natijani tasdiqlash","red","",S.cand.some(c=>S.tal[c])?"":"disabled")}</div>`}
function tie(){return`<h3>Ovozlar teng: ${S.cand.map(nm).join(", ")}</h3><p>Har biriga 30 soniyadan oxirgi so'z.</p>${timer()}<div class="row">${btn("t30","Vaqtni yangilash")}${btn("revote","Qayta ovoz berish","go")}</div>`}
function out(){const i=S.out.at(-1);return`<div class="row"><div style="width:110px">${mug(i)}</div><h2>${nm(i)} tashqarida qoldi</h2></div><p>${S.lot?"Ovoz yana teng chiqdi, qur'a hal qildi. ":""}${esc(G().taq[S.out.length-1])}</p><p class="soft">Endi kartalarini ochmaydi, lekin bahsga qo'shiladi${need()?" va keyingi ovozda qatnashadi":""}.</p>${outBtns()}`}
const WIN="Eshik yopildi. Ichkaridagilar yutdi, garchi bir-biriga qarab, bunga ishonchi komil bo'lmasa ham.";
function tale(){const a=[...alive()],m=G().mix;a.sort((x,y)=>m[x]-m[y]);const x=S.out[m[0]%S.out.length];
 return G().hik.filter((_,k)=>k<4).map(([h,t],k)=>{const A=a[k%a.length],B=a[(k+1)%a.length];const m={};for(const[k,q,c]of t.matchAll(/\{([ABX])(\d?)\}/g)){const i=q==="A"?A:q==="B"?B:x;m[k]=c?txt(i,+c):raw(i)}return[h.split(",")[0],t,m]})}
const taleHtml=t=>`<div class="tale">${t.map(([h,p,m])=>`<div><h3>${esc(h)}</h3><p>${esc(tr(p)).replace(/\{[ABX]\d?\}/g,k=>k.length===3?`<b>${esc(tr(m[k]))}</b>`:esc(tr(m[k])))}</p></div>`).join("")}</div>`;
function end(){return`<section class="sky ok"><h2>${alive().map(nm).join(" va ")} yutdi</h2><p>${WIN}</p></section><h2>Keyin nima bo'ldi</h2>${taleHtml(tale())}<h2>Ichkarida</h2><div class="ppl">${alive().map(i=>`<article class="pl"><header>${mug(i)}<h3>${nm(i)}</h3></header>${cards(i,1)}</article>`).join("")}</div><h2>Tashqarida</h2><div class="ppl">${S.out.map(i=>`<article class="pl off"><header>${mug(i)}<h3>${nm(i)}</h3></header>${cards(i,1)}</article>`).join("")}</div><div class="row">${btn("again","Shu odamlar bilan yana","go")}${btn("setup","Sozlamalar","line")}</div>`}

/* ---- oynalar ---- */
const dlg=$("#dlg");
function pop(h){dlg.innerHTML=`<div>${h}</div>`;if(!dlg.open)dlg.showModal()}
const peekCover=i=>pop(`<h2>Faqat ${nm(i)} ko'rsin</h2><p>Boshqalar ekranga qaramasin.</p><div class="row">${btn("peek2","Ko'rsatish","go",i)}${btn("close","Yopish","line")}</div>`);
const sheet=i=>pop(`<h2>${nm(i)}</h2><div class="list">${CAT.map((c,k)=>`<div><span><span class="soft">${c}</span><br>${S.open[i][k]?esc(txt(i,k)):"Yopiq"}</span>${S.open[i][k]?(k<6?btn("rep","Almashtirish","line",i+"-"+k):""):btn("open2","Hammaga ochish","",i+"-"+k)}</div>`).join("")}</div><div class="row">${S.room?"":btn("peek","Yashirincha ko'rish","",i)}${btn("close","Yopish","line")}</div>`);

/* ---- amallar ---- */
const swapCard=(i,k)=>{const n=S.names.length,len=G().d[k].length;S.rep[i+"-"+k]=n+S.repN%(len-n);S.repN++};
const startRound=()=>{S.phase="bunker";S.turn=0;S.did=false;S.cur=-1;S.done=[];
 // har 2 raundda (3 va 5-raund boshida) falokat bunkerga yetib keladi
 if(S.round===3||S.round===5){const e=HOL[G().di][S.round===3?0:1],a=alive(),w=a[Math.floor(Math.random()*a.length)],k={sog:2,gen:1,yuk:4}[e[2]];if(k){swapCard(w,k);S.open[w][k]=true}S.ev={r:S.round,w}}};
const HOLN={sog:"sog'liq",gen:"gen",yuk:"yuk"};
// hozirgi holat: [matn, {A}, ta'sir]
const event=()=>{if(!S.ev||S.ev.r!==S.round)return null;const e=HOL[G().di][S.round===3?0:1],n=raw(S.ev.w);return[e[0],n,HOLN[e[2]]?n+": "+HOLN[e[2]]+" kartasi o'zgardi va hammaga ochildi.":e[2]==="t30"?"Bu raundda bahs faqat 30 soniya.":"Bu raundda bahs 90 soniya."]};
const talkS=()=>{const e=S.ev&&S.ev.r===S.round?HOL[G().di][S.round===3?0:1][2]:"";return e==="t30"?30:e==="t90"?90:60};
const broken=()=>S.round>=5?2:S.round>=3?1:0,added=()=>S.round<3?[]:HOL[G().di].slice(0,S.round>=5?2:1).map(e=>e[1]);
const evHtml=(e,fresh)=>e?`<div class="ev ${fresh?"new":""}"><h3>Bunkerda holat o'zgardi</h3><p>${esc(tr(e[0])).replace("{A}",`<b>${esc(tr(e[1]))}</b>`)}</p><p class="ef">${esc(e[2])}</p></div>`:"";
const bunHtml=(b,x,add)=>`<div class="bk">${b.map((t,i)=>t?i<x?`<span class="brk"><s>${esc(t)}</s> <em>yo'q bo'ldi</em></span>`:`<span>${esc(t)}</span>`:`<span class="q">Yopiq</span>`).join("")}${(add||[]).map(t=>`<span class="add">${esc(t)}</span>`).join("")}</div>`;
const toVote=c=>{S.votes={};S.phase="vote";S.cand=c;S.tal={};S.k=0;shown=null};
const eject=(i,lot)=>{slam();S.out.push(i);S.lot=lot;S.phase="out"};
const sig=c=>{const g=game(c);return[g.dis[0],...g.bun,...g.d.flatMap((d,k)=>d.slice(0,g.n).map(x=>k===1?x.t.split(",").slice(0,2).join():x))]};
function newCode(n){let old=[];try{old=JSON.parse(localStorage.getItem("bunker-old"))||[]}catch{}const seen=new Set(old.flat());let best,bs=1e9;
 for(let k=0;k<150;k++){const c=mkCode(n),q=sig(c),v=q.filter(x=>seen.has(x)).length+(seen.has(q[0])?20:0);if(v<bs){bs=v;best=c}if(c!==best)delete cache[c]}
 try{localStorage.setItem("bunker-old",JSON.stringify([sig(best),...old].slice(0,3)))}catch{}return best}
const newGame=()=>{const n=S.names.length;Object.assign(S,{code:newCode(n),scr:"deal",phase:"",open:S.names.map(()=>Array(7).fill(false)),seen:S.names.map(()=>false),rep:{},repN:0,out:[],ev:null,round:1,bun:0,res:[],re:false});H=[]};
const doOpen=v=>{const[i,k]=v.split("-");S.open[i][k]=true};
const A={
til(v){const o=[...document.querySelectorAll("#app input")].map(e=>[e.id,e.value]);setLang(v);setTimeout(()=>o.forEach(([i,x])=>{const e=document.getElementById(i);if(e)e.value=x}));return 2},
home(){S.scr="home"},setup(){S.scr=typeof R!=="undefined"&&R?"room":"setup"},resume(){S.scr="play"},
add(){if(S.names.length<16)S.names.push("");S.phase=""},del(v){S.names.splice(v,1);S.phase=""},
deal(){newGame()},again(){newGame()},begin(){S.scr="play";startRound()},
peek(v){peekCover(+v);return 1},peek2(v){pop(`<h2>${nm(+v)}</h2><div class="pl">${cards(+v,1)}</div><div>${btn("close","Yashirish","red")}</div>`);if(S.scr==="deal"){S.seen[v]=true;return 2}return 1},
close(){dlg.close();dlg.innerHTML="";return 1},sheet(v){sheet(+v);return 1},
open2(v){doOpen(v);sheet(+v.split("-")[0]);return 2},
rep(v){const[i,k]=v.split("-");swapCard(+i,+k);sheet(+i);return 2},
obun(){S.bun=S.round;S.phase="turn";if(!waiting().length)A.skipall()},
who(v){S.cur=+v},skipall(){S.did=false;S.cur=-1;S.phase="talk";setT(talkS())},
open(v){doOpen(v);S.cur=+v.split("-")[0];S.done.push(S.cur);S.did=true;setT(30)},
next(){S.did=false;S.cur=-1;S.turn++;if(!waiting().length)A.skipall()},
nextr(){if(S.round<5&&need()){S.round++;startRound()}},
tovote(){S.re=false;toVote(alive())},secret(){S.phase="pass";S.k=0;S.tal={};shown=null},hand(){S.phase="tally"},
vshow(){shown="v"},cast(v){S.tal[v]=(S.tal[v]||0)+1;shown=null;if(++S.k>=voters().length)S.phase="tally"},
vp(v){S.tal[v]=(S.tal[v]||0)+1;return 2},vm(v){S.tal[v]=Math.max(0,(S.tal[v]||0)-1);return 2},
count(){const m=Math.max(...S.cand.map(c=>S.tal[c]||0)),t=S.cand.filter(c=>(S.tal[c]||0)===m);if(t.length===1)eject(t[0],false);else if(S.re)eject(t[Math.floor(Math.random()*t.length)],true);else{S.cand=t;S.phase="tie";setT(30)}},
t30(){setT(30)},revote(){S.re=true;toVote(S.cand)},
after(){if(need()){S.phase="talk";setT(talkS())}else S.phase="end"},
undo(){S=JSON.parse(H.pop());shown=null;setT(S.phase==="turn"||S.phase==="tie"?30:talkS())},
tgo(){if(T.end)T={left:leftT(),end:0};else T={left:0,end:Date.now()+(T.left||30)*1000};$("#tb").textContent=T.end?"To'xtatish":"Vaqtni boshlash";$("#tm").textContent=fmt(leftT());$("#tm").classList.remove("end");return 1}
};
const TRACK=new Set("obun open open2 rep next skipall nextr tovote secret hand count revote after".split(" "));
function render(top){if(S.room)roomTick();$("#app").innerHTML=V[S.scr]();if(top)scrollTo(0,0);save()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const a=b.dataset.a,key=S.scr+S.phase+S.k+S.turn+S.round;
 if(TRACK.has(a)){H.push(JSON.stringify(S));if(H.length>40)H.shift()}
 audio();const r=A[a](b.dataset.v);if(r===1||r instanceof Promise)return;render(r!==2&&key!==S.scr+S.phase+S.k+S.turn+S.round)});
addEventListener("pointermove",e=>{const h=$(".hero");if(!h||e.pointerType==="touch")return;const q=h.getBoundingClientRect(),t=$(".torch").style;t.setProperty("--x",e.clientX-q.left-q.width/2+"px");t.setProperty("--y",e.clientY-q.top-q.height/2+"px")});
document.addEventListener("input",e=>{const n=e.target.dataset?.n;if(n!==undefined){S.names[n]=e.target.value;save()}});
function boot(){let s;try{s=JSON.parse(localStorage.getItem("bunker3"+SK))}catch{}
 if(s?.v===1&&V[s.scr])S=s;
 setT(S.phase==="talk"?talkS():30);bootNet();render(true)}
