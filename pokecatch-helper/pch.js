(()=>{var V=`:root {
  --bg: #f6f5f2; --card: #fff; --ink: #1d1d1f; --mute: #6b6b70; --line: #e4e2dc;
  --red: #e3353b; --red-soft: #fde8e8; --warn: #fff4d6; --warn-ink: #7a5200; --ok: #1f7a4d;
  font: 13px/1.45 system-ui, "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); }
header { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: var(--card); border-bottom: 1px solid var(--line); }
.brand { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.brand img { width: 22px; height: 22px; }
button { font: inherit; cursor: pointer; border: 1px solid var(--line); background: var(--card); border-radius: 8px; padding: 5px 10px; color: var(--ink); }
button:hover { border-color: #c9c6bd; }
button.primary { background: var(--red); border-color: var(--red); color: #fff; }
nav { display: flex; gap: 4px; padding: 8px 12px 0; background: var(--card); border-bottom: 1px solid var(--line); }
nav button { border: 0; border-bottom: 2px solid transparent; border-radius: 0; padding: 6px 10px 8px; color: var(--mute); background: none; }
nav button.on { color: var(--ink); border-bottom-color: var(--red); font-weight: 600; }
.status { margin: 10px 12px 0; padding: 8px 10px; border-radius: 8px; background: var(--warn); color: var(--warn-ink); }
main { padding: 12px; display: grid; gap: 12px; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; }
h2 { font-size: 12px; text-transform: uppercase; letter-spacing: .04em; color: var(--mute); margin: 0 0 8px; font-weight: 600; }
.row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.big { font-size: 22px; font-weight: 700; }
.mute { color: var(--mute); }
.bar { height: 6px; background: var(--line); border-radius: 3px; overflow: hidden; margin-top: 6px; }
.bar i { display: block; height: 100%; background: var(--red); }
.sugg { display: grid; gap: 8px; }
.sugg .card { padding: 8px 10px; }
.sugg b { font-size: 14px; }
.badge { display: inline-block; min-width: 22px; text-align: center; padding: 1px 6px; border-radius: 10px; background: var(--red-soft); color: var(--red); font-weight: 700; }
.chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.chip { border: 1px solid var(--line); border-radius: 12px; padding: 2px 8px; background: #fafaf8; font-size: 12px; }
button.chip:hover, button.chip.on { border-color: var(--red); color: var(--red); }
.where { margin-top: 8px; padding: 8px; border-radius: 8px; background: #fafaf8; border: 1px dashed var(--line); }
.where li { margin: 2px 0; }
.where ul { margin: 4px 0 0; padding-left: 18px; }
input, select, textarea { font: inherit; border: 1px solid var(--line); border-radius: 8px; padding: 5px 8px; background: #fff; color: var(--ink); }
input[type=search], textarea, .grow { width: 100%; }
textarea { min-height: 54px; resize: vertical; }
label { display: grid; gap: 4px; font-weight: 600; font-size: 12px; }
.form { display: grid; gap: 8px; }
.err { color: var(--red); }
.empty { text-align: center; padding: 24px 12px; color: var(--mute); }
.team { display: grid; gap: 4px; }
.team .head { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
.x { border: 0; background: none; color: var(--mute); padding: 0 2px; }
.shiny { color: #c58a00; }
.when { margin-top: 4px; }
.badge { white-space: nowrap; }
.warn { margin-top: 6px; padding: 6px 8px; border-radius: 8px; background: var(--warn); color: var(--warn-ink); }
.team-list { display: grid; gap: 6px; margin-top: 8px; }
.pick { border: 1px solid var(--line); border-radius: 8px; padding: 6px 8px; }
.good { color: var(--ok); }
.bad { color: var(--red); }
`;var W=(t,n=()=>!0)=>new Set(Object.entries(t||{}).filter(([,o])=>n(o)).map(([o])=>Number(o)).filter(Number.isFinite));function X(t){if(!t)return null;let n;try{n=JSON.parse(t)}catch{return null}if(!n||typeof n!="object")return null;let o=Array.isArray(n.mons)?n.mons:[];return{caught:W(n.dex,a=>(a?.caught||0)>0),caughtShiny:new Set(o.filter(a=>a?.shiny).map(a=>a.id)),seen:W(n.seen,Boolean),team:Array.isArray(n.team)?n.team:[],mons:o,items:n.items&&typeof n.items=="object"?n.items:{},mega:n.mega&&typeof n.mega=="object"?n.mega:{},adv:n.adv&&typeof n.adv=="object"?n.adv:{},regions:Object.keys(n.stats?.byReg??{}),updatedAt:Number(n.updatedAt)||0}}var Q={base:"Bình thường",day:"Ban ngày",night:"Ban đêm",morning:"Buổi sáng",rain:"Trời mưa",storm:"Giông bão",snow:"Tuyết",sun:"Nắng gắt",sand:"Bão cát",fog:"Sương mù",blizzard:"Bão tuyết",ash:"Tro núi lửa",breeze:"Gió nhẹ",gale:"Gió mạnh",spring:"Mùa xuân",summer:"Mùa hè",autumn:"Mùa thu",winter:"Mùa đông"};function P(t,n="base"){let o=t.habitat??{},a={...o.base??{},...n!=="base"?o[n]??{}:{}},s=Object.entries(a).filter(([,d])=>d>0),r=s.reduce((d,[,p])=>d+p,0);return new Map(s.map(([d,p])=>[Number(d),p/r*100]))}function q(t,n){let o={cond:"base",pct:0};for(let a of["base",...Object.keys(t.habitat??{}).filter(s=>s!=="base")]){let s=0;for(let[r,d]of P(t,a))n.has(r)&&(s+=d);s>o.pct+1e-9&&(o={cond:a,pct:s})}return o}function Z(t,n){let o=new Set;for(let a of t)for(let s of a.species)n.has(s)||o.add(s);return[...o].sort((a,s)=>a-s)}function ee(t,n){return n.filter(o=>o.species.includes(t))}function te(t,n,o=3){return t.map(a=>{let s=a.species.filter(r=>!n.has(r));return{route:a,missing:s,...q(a,new Set(s))}}).filter(a=>a.missing.length&&a.pct>0).sort((a,s)=>s.pct-a.pct||s.missing.length-a.missing.length).slice(0,o)}var D="teams";function ne(t){let n=async()=>await t.get(D)??[];return{list:n,async save(o){let a=String(o.boss??"").trim();if(!a)throw new Error("Chưa nhập tên boss");let s=Array.isArray(o.mons)?o.mons:[];if(s.length>6)throw new Error("Tối đa 6 Pokémon");let r=await n(),d={id:o.id||crypto.randomUUID(),boss:a,mons:s,note:String(o.note??""),updatedAt:Date.now()},p=r.findIndex(u=>u.id===d.id);return p>=0?r[p]=d:r.push(d),await t.set(D,r),d},async remove(o){await t.set(D,(await n()).filter(a=>a.id!==o))}}}function B(t,n){let o={"{":"}","[":"]"},a=[];for(let s=n;s<t.length;s++){let r=t[s];if(r==='"'||r==="'")for(s++;s<t.length&&t[s]!==r;s++)t[s]==="\\"&&s++;else if(o[r])a.push(o[r]);else if(r==="}"||r==="]"){if(a.pop()!==r)return-1;if(!a.length)return s+1}}return-1}function G(t,n){let o=[],a=new RegExp(`(?:\\b${n}=|Object\\.assign\\([\\w$.]*\\b${n},)\\{`,"g"),s;for(;s=a.exec(t);){let r=s.index+s[0].length-1,d=B(t,r);d>0&&o.push(t.slice(r,d))}return o}function*H(t){let n=/"((?:[^"\\]|\\.)*)":([\[{])/g,o;for(;o=n.exec(t);){let a=o.index+o[0].length-1,s=B(t,a);if(s<0)return;yield[F(o[1]),t.slice(a,s)],n.lastIndex=s}}var ae=(t,n,o)=>{let a=t.get(n)??new Set;o.forEach(s=>a.add(s)),t.set(n,a)};function U(t){let n=new Map;for(let o of G(t,"ENCOUNTERS"))for(let[a,s]of H(o))ae(n,a,[...s.matchAll(/(?:^\[|\],)\[(\d+),/g)].map(r=>Number(r[1])));for(let o of G(t,"HABITATS"))for(let[a,s]of H(o)){let r=a.includes("|")?a.slice(a.indexOf("|")+1):a,d=[...s.matchAll(/[{,](\d+):(\d*\.?\d+)/g)].filter(p=>Number(p[2])>0).map(p=>Number(p[1]));ae(n,r,d)}return new Map([...n].map(([o,a])=>[o,[...a]]))}var F=t=>t.replace(/\\(.)/g,"$1"),xe=new Set(["lv"]);function ye(t){let n=new Map;for(let o of G(t,"HABITATS"))for(let[a,s]of H(o)){let r={};for(let d of s.matchAll(/(\w+):\{([^{}]*)\}/g)){if(xe.has(d[1]))continue;let p={};for(let u of d[2].matchAll(/(\d+):(\d*\.?\d+)/g))p[Number(u[1])]=Number(u[2]);Object.keys(p).length&&(r[d[1]]=p)}r.base&&n.set(a,r)}return n}function we(t){let n=new Map;for(let o of G(t,"ENCOUNTERS"))for(let[a,s]of H(o)){let r={};for(let d of s.matchAll(/(?:^\[|\],)\[(\d+),\d+,\d+,(\d*\.?\d+),/g))r[d[1]]=(r[d[1]]??0)+Number(d[2]);n.set(a,r)}return n}function se(t){if(!t)return[];let n=U(t),o=ye(t),a=we(t),s=new Map;for(let[x,$]of o){let y=x.slice(x.indexOf("|")+1);s.has(y)||s.set(y,$)}let r=[],d=/\{name:"((?:[^"\\]|\\.)*)",(?:reg:"(\w+)",)?[^\[\]]{0,400}?steps:\[/g,p;for(;p=d.exec(t);)r.push({at:p.index,chapter:F(p[1]),region:p[2]||"kanto"});let u=/\{kind:"route",name:"((?:[^"\\]|\\.)*)"/g;for(;p=u.exec(t);)r.push({at:p.index,route:F(p[1])});r.sort((x,$)=>x.at-$.at);let i=[],l=new Set,S=null;for(let x of r){if(x.chapter){S=x;continue}let $=B(t,x.at);if($<0)continue;let y=t.slice(x.at,$),g=[...(y.match(/areas:\[([^\]]*)\]/)?.[1]??"").matchAll(/"([^"]+)"/g)].map(E=>E[1]),k=(y.match(/species:\[([^\]]*)\]/)?.[1]??"").split(",").map(E=>E.trim()).filter(E=>/^\d+$/.test(E)).map(Number),w=[...new Set([...g.flatMap(E=>n.get(E)??[]),...k])];if(!w.length)continue;let T=S?.region??null,j=`${T}|${x.route}|${w.join(",")}`;if(l.has(j))continue;l.add(j);let b=g.length?g.join("+"):"species",v=o.get(`${x.route}|${b}`)??(g.length?s.get(b):void 0);if(!v){let E={};for(let O of g)for(let[I,z]of Object.entries(a.get(O)??{}))E[I]=(E[I]??0)+z;v={base:Object.keys(E).length?E:Object.fromEntries(k.map(O=>[O,1]))}}i.push({key:`${T??"?"}|${x.route}|${i.length}`,name:x.route,region:T,chapter:S?.chapter??null,areas:g,species:w,habitat:v})}return i}function oe(t){let n=new Map;for(let o of(t||"").matchAll(/\{id:(\d+),name:"(?:[^"\\]|\\.)*",key:"([a-z0-9-]+)"/g))n.has(Number(o[1]))||n.set(Number(o[1]),o[2].split("-").map(a=>a[0].toUpperCase()+a.slice(1)).join(" "));return n}var ke={normal:{rock:.5,ghost:0,steel:.5},fire:{fire:.5,water:.5,grass:2,ice:2,bug:2,rock:.5,dragon:.5,steel:2},water:{fire:2,water:.5,grass:.5,ground:2,rock:2,dragon:.5},electric:{water:2,electric:.5,grass:.5,ground:0,flying:2,dragon:.5},grass:{fire:.5,water:2,grass:.5,poison:.5,ground:2,flying:.5,bug:.5,rock:2,dragon:.5,steel:.5},ice:{fire:.5,water:.5,grass:2,ice:.5,ground:2,flying:2,dragon:2,steel:.5},fighting:{normal:2,ice:2,poison:.5,flying:.5,psychic:.5,bug:.5,rock:2,ghost:0,dark:2,steel:2,fairy:.5},poison:{grass:2,poison:.5,ground:.5,rock:.5,ghost:.5,steel:0,fairy:2},ground:{fire:2,electric:2,grass:.5,poison:2,flying:0,bug:.5,rock:2,steel:2},flying:{electric:.5,grass:2,fighting:2,bug:2,rock:.5,steel:.5},psychic:{fighting:2,poison:2,psychic:.5,dark:0,steel:.5},bug:{fire:.5,grass:2,fighting:.5,poison:.5,flying:.5,psychic:2,ghost:.5,dark:2,steel:.5,fairy:.5},rock:{fire:2,ice:2,fighting:.5,ground:.5,flying:2,bug:2,steel:.5},ghost:{normal:0,psychic:2,ghost:2,dark:.5},dragon:{dragon:2,steel:.5,fairy:0},dark:{fighting:.5,psychic:2,ghost:2,dark:.5,fairy:.5},steel:{fire:.5,water:.5,electric:.5,ice:2,rock:2,steel:.5,fairy:2},fairy:{fire:.5,fighting:2,poison:.5,dragon:2,dark:2,steel:.5}},ce={normal:"Thường",fire:"Lửa",water:"Nước",electric:"Điện",grass:"Cỏ",ice:"Băng",fighting:"Giác đấu",poison:"Độc",ground:"Đất",flying:"Bay",psychic:"Siêu linh",bug:"Bọ",rock:"Đá",ghost:"Ma",dragon:"Rồng",dark:"Bóng tối",steel:"Thép",fairy:"Tiên"};function ie(t,n){return n.reduce((o,a)=>o*(ke[t]?.[a]??1),1)}function de(t){let n=new Map,o=/\{id:(\d+),name:"(?:[^"\\]|\\.)*",key:"[a-z0-9-]+",types:\[([^\]]*)\],stats:\{([^}]*)\}/g;for(let a of(t||"").matchAll(o)){let s=Number(a[1]);if(n.has(s))continue;let r=[...a[2].matchAll(/"(\w+)"/g)].map(p=>p[1]),d=[...a[3].matchAll(/:(\d+)/g)].reduce((p,u)=>p+Number(u[1]),0);n.set(s,{types:r,bst:d})}return n}function le(t){if(!t)return[];let n=U(t),o=[],a={},s=/\{name:"((?:[^"\\]|\\.)*)",(?:reg:"(\w+)",)?([^\[\]]{0,400}?)steps:\[/g,r;for(;r=s.exec(t);){let d=r.index+r[0].length-1,p=B(t,d);if(p<0)continue;let u=r[2]||"kanto",i=r[3].match(/region:"((?:[^"\\]|\\.)*)"/)?.[1]??"",l=t.slice(d+1,p-1),S=[],x=/\{kind:"(\w+)",name:"((?:[^"\\]|\\.)*)"/g,$;for(;$=x.exec(l);){let y=B(l,$.index);if(y<0)break;let g=l.slice($.index,y);x.lastIndex=y;let k=$[1];if(k==="gym"||k==="trainer"){let w=g.match(/team:\[((?:\[\d+,\d+\],?)*)\]/)?.[1]??"",T=g.match(/(?:leader|trainer):"((?:[^"\\]|\\.)*)"/)?.[1]??$[2];for(let j of w.matchAll(/\[(\d+),(\d+)\]/g))S.push({id:Number(j[1]),lv:Number(j[2]),kind:k,who:T,step:$[2]})}else if(k==="route"){let w=g.match(/lv:\[(\d+),(\d+)\]/);if(!w)continue;let T=[...(g.match(/areas:\[([^\]]*)\]/)?.[1]??"").matchAll(/"([^"]+)"/g)].map(b=>b[1]),j=new Set(T.flatMap(b=>n.get(b)??[]));for(let b of j)S.push({id:b,lv:Number(w[2]),kind:"wild",who:$[2],step:$[2]})}}a[u]=(a[u]??-1)+1,o.push({index:a[u],name:r[1],region:u,place:i,enemies:S})}return o}var $e={gym:3,trainer:1.5,wild:.5},re=t=>Math.log2(Math.max(t,.25));function Se(t,n,o,a){let s=a.get(o.id);if(!n||!s)return{score:(t.level-o.lv)/10,off:1,def:1};let r=Math.max(...n.types.map(u=>ie(u,s.types))),d=Math.max(...s.types.map(u=>ie(u,n.types))),p=Math.max(-2,Math.min(1,(t.level-o.lv)/10));return{score:re(r)-.6*re(d)+p+(n.bst-300)/300,off:r,def:d}}function Y(t,n,o,a=6){let s=new Map;for(let g of t)(!s.has(g.id)||s.get(g.id).level<g.level)&&s.set(g.id,g);let r=[...s.values()],d=n.map(g=>({...g,w:$e[g.kind]??1})),p=new Map(r.map(g=>[g.uid,d.map(k=>Se(g,o.get(g.id),k,o))])),u=d.map(()=>-3),i=[];for(;i.length<a&&r.length;){let g=null,k=-1/0;for(let b of r){let v=p.get(b.uid).reduce((E,O,I)=>E+d[I].w*(Math.max(u[I],O.score)+.3*O.score),0);v>k&&(k=v,g=b)}r.splice(r.indexOf(g),1),p.get(g.uid).forEach((b,v)=>{u[v]=Math.max(u[v],b.score)});let w=p.get(g.uid),T=new Map,j=new Set;w.forEach((b,v)=>{d[v].kind!=="wild"&&(b.off>=2&&T.set(d[v].id,Math.max(T.get(d[v].id)??0,b.off)),b.def>=2&&j.add(d[v].id))}),i.push({mon:g,beats:[...T].map(([b,v])=>({id:b,mult:v})).sort((b,v)=>v.mult-b.mult),weakTo:[...j]})}let l=d.filter(g=>g.kind!=="wild"),S=new Set(i.flatMap(g=>g.beats.map(k=>k.id))),x=[...new Set(l.map(g=>g.id))].filter(g=>!S.has(g)),$=l.length?Math.max(...l.map(g=>g.lv)):Math.max(0,...d.map(g=>g.lv)),y=i.length?i.reduce((g,k)=>g+k.mon.level,0)/i.length:0;return{team:i,uncovered:x,levelGap:Math.round(y-$)}}function pe(t,{store:n,onRefresh:o}){let a=e=>t.querySelector("#"+e),s=ne({get:async e=>(await n.get([e]))[e],set:(e,c)=>n.set({[e]:c})}),r=a("view"),d=["kanto","johto","hoenn","sinnoh","unova","kalos"],p=e=>e?e[0].toUpperCase()+e.slice(1):"?",u=e=>String(e??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),i={tab:"dex",region:null,q:"",openId:null,draft:null,err:"",chapter:null},l={save:null,routes:[],names:new Map,routesOk:!0,routesAt:0,chapters:[],info:new Map},S=[],x=e=>(e>=10?Math.round(e):e>=1?e.toFixed(1):e.toFixed(2))+"%",$=e=>Q[e]??e,y=e=>l.names.get(e)??`#${e}`;async function g(){let e=await n.get(["save","routes","names","routesOk","routesAt","chapters","info"]);l={save:X(e.save??null),routes:e.routes??[],names:new Map(e.names??[]),routesOk:e.routesOk!==!1&&(e.routes??[]).length>0,routesAt:e.routesAt??0,chapters:e.chapters??[],info:new Map(e.info??[])},S=await s.list(),w()}function k(e){let c=a("status");c.hidden=!e,c.textContent=e||""}function w(){if(t.querySelectorAll("nav button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i.tab)),!l.routesOk&&l.routes.length?k("Game vừa cập nhật nên chưa đọc được bảng map mới. Đang dùng bảng map của lần trước."):l.routesOk?k(""):k("Chưa đọc được bảng map. Mở tab game rồi bấm Làm mới."),!l.save){r.innerHTML='<div class="empty">Chưa có dữ liệu.<br>Mở <b>pokecatch-online.app</b>, chơi một lúc rồi bấm <b>Làm mới</b>.</div>';return}r.innerHTML={dex:T,teams:I}[i.tab]()}function T(){let e=d.filter(h=>l.routes.some(A=>A.region===h));if(i.region===null&&e.length){let h=d.filter(A=>l.save.regions.includes(A)&&e.includes(A));i.region=h.length?h[h.length-1]:"all"}let c=!i.region||i.region==="all"?l.routes:l.routes.filter(h=>h.region===i.region),m=new Set(c.flatMap(h=>h.species)),C=l.save.caught,N=[...m].filter(h=>C.has(h)).length,f=Z(c,C),M=te(c,C,3),K=i.q.trim().toLowerCase(),he=K?f.filter(h=>y(h).toLowerCase().includes(K)||String(h)===K):f,me=m.size?Math.round(N/m.size*100):0;return`
  <div class="card">
    <div class="row" style="justify-content:space-between">
      <div><div class="big">${N} / ${m.size}</div><div class="mute">loài có trong map đã bắt · Shiny: ${l.save.caughtShiny.size}</div></div>
      <select id="region">
        <option value="all">Tất cả vùng</option>
        ${e.map(h=>`<option value="${h}" ${i.region===h?"selected":""}>${p(h)}</option>`).join("")}
      </select>
    </div>
    <div class="bar"><i style="width:${me}%"></i></div>
  </div>

  <div>
    <h2>Nên treo</h2>
    ${M.length?`<div class="sugg">${M.map(({route:h,missing:A,cond:J,pct:fe})=>{let R=P(h,J);return`
      <div class="card">
        <div class="row" style="justify-content:space-between"><b>${u(h.name)}</b><span class="badge" title="Số con còn thiếu ở map này">${A.length}</span></div>
        <div class="mute">${p(h.region)} · ${u(h.chapter??"")}</div>
        <div class="when">Treo lúc: <b>${$(J)}</b> · <span class="mute">${x(fe)} lượt gặp là con còn thiếu</span></div>
        <div class="chips">${A.filter(L=>R.has(L)).sort((L,be)=>R.get(be)-R.get(L)).map(L=>`<span class="chip">${u(y(L))} <span class="mute">${x(R.get(L))}</span></span>`).join("")}</div>
      </div>`}).join("")}</div>`:l.routes.length?f.length?'<div class="card empty">Các con còn thiếu không xuất hiện thường xuyên ở map nào (chỉ ra theo sự kiện hoặc rất hiếm).</div>':'<div class="card empty">Đã bắt đủ các loài có trong map 🎉</div>':'<div class="card empty">Chưa có bảng map. Mở tab game, đợi vài giây rồi bấm Làm mới.</div>'}
  </div>

  <div class="card">
    <h2>Còn thiếu (${f.length})</h2>
    <input type="search" id="q" placeholder="Tìm tên hoặc số…" value="${u(i.q)}">
    <div class="chips">${he.map(h=>`<button class="chip ${i.openId===h?"on":""}" data-id="${h}">${u(y(h))}</button>`).join("")}</div>
    ${i.openId!=null&&f.includes(i.openId)?`
      <div class="where"><b>${u(y(i.openId))}</b> có ở:
        <ul>${ee(i.openId,c).map(h=>({r:h,b:q(h,new Set([i.openId]))})).sort((h,A)=>A.b.pct-h.b.pct).map(({r:h,b:A})=>`<li>${u(h.name)} — <b>${A.pct>0?x(A.pct):"hiếm"}</b>${A.pct>0&&A.cond!=="base"?` (${$(A.cond)})`:""} <span class="mute">· ${p(h.region)} · ${u(h.chapter??"")}</span></li>`).join("")}</ul>
      </div>`:""}
  </div>`}function j(){let e=new Map;for(let c of l.save.mons){let m=`${c.id}|${c.shiny?1:0}`;e.has(m)||e.set(m,{id:c.id,shiny:!!c.shiny})}return[...e.values()].sort((c,m)=>y(c.id).localeCompare(y(m.id)))}let b=e=>`${u(y(e.id))}${e.shiny?' <span class="shiny">★</span>':""}`,v=e=>`${e.region}|${e.index}`,E=e=>(l.info.get(e)?.types??[]).map(c=>ce[c]??c).join(" / ");function O(){if(!l.chapters.length)return'<div class="card mute">Chưa có dữ liệu chương. Mở tab game rồi bấm Làm mới.</div>';if(!i.chapter){let f=l.save.adv?.chapter??0;i.chapter=v(l.chapters.find(M=>M.region==="kanto"&&M.index===f)??l.chapters[0])}let e=l.chapters.find(f=>v(f)===i.chapter)??l.chapters[0],c=Y(l.save.mons,e.enemies,l.info,6),m=e.enemies.filter(f=>f.kind==="gym"),C=d.filter(f=>l.chapters.some(M=>M.region===f)),N=[];return c.levelGap<0&&N.push(`Đội trung bình thấp hơn trùm ${-c.levelGap} cấp — nên luyện thêm trước.`),c.uncovered.length&&N.push(`Chưa có con khắc: ${c.uncovered.map(f=>u(y(f))).join(", ")}.`),`
  <div class="card">
    <h2>Gợi ý đội để qua chương</h2>
    <select id="chapter" class="grow">
      ${C.map(f=>`<optgroup label="${p(f)}">${l.chapters.filter(M=>M.region===f).map(M=>`<option value="${v(M)}" ${v(M)===v(e)?"selected":""}>${M.index+1}. ${u(M.name)}</option>`).join("")}</optgroup>`).join("")}
    </select>
    ${m.length?`<div class="mute" style="margin-top:6px">Trùm ${u(m[0].who)}: ${m.map(f=>`${u(y(f.id))} Lv${f.lv}`).join(", ")}</div>`:""}
    ${N.map(f=>`<div class="warn">${f}</div>`).join("")}
    ${c.team.length?`<div class="team-list">${c.team.map(f=>`
      <div class="pick">
        <div class="row" style="justify-content:space-between"><b>${b(f.mon)} <span class="mute">Lv${f.mon.level}</span></b><span class="mute">${u(E(f.mon.id))}</span></div>
        ${f.beats.length?`<div class="good">Khắc: ${f.beats.map(M=>`${u(y(M.id))} ×${M.mult}`).join(", ")}</div>`:""}
        ${f.weakTo.length?`<div class="bad">Cẩn thận: ${f.weakTo.map(M=>u(y(M))).join(", ")}</div>`:""}
      </div>`).join("")}</div>
      <button id="use-suggest" style="margin-top:8px">Lưu thành đội hình</button>`:'<div class="empty">Chưa có Pokémon nào.</div>'}
  </div>`}function I(){let e=i.draft??(i.draft={boss:"",mons:[],note:""});return O()+`
  <div class="card form">
    <h2>${e.id?"Sửa đội hình":"Thêm đội hình"}</h2>
    <label>Boss<input id="boss" class="grow" value="${u(e.boss)}" placeholder="Ví dụ: Mega Mewtwo X"></label>
    <label>Pokémon (${e.mons.length}/6)
      <select id="pick" class="grow" ${e.mons.length>=6?"disabled":""}>
        <option value="">+ Chọn Pokémon đang có…</option>
        ${j().map(c=>`<option value="${c.id}|${c.shiny?1:0}">${u(y(c.id))}${c.shiny?" ★":""}</option>`).join("")}
      </select>
    </label>
    <div class="chips">${e.mons.map((c,m)=>`<span class="chip">${b(c)} <button class="x" data-rm="${m}" title="Bỏ">×</button></span>`).join("")}</div>
    <label>Ghi chú<textarea id="note" placeholder="Cách đánh, thứ tự ra quân…">${u(e.note)}</textarea></label>
    ${i.err?`<div class="err">${u(i.err)}</div>`:""}
    <div class="row"><button id="save-team" class="primary">Lưu</button>${e.id?'<button id="cancel">Huỷ</button>':""}</div>
  </div>
  <div>
    <h2>Đã lưu (${S.length})</h2>
    ${S.length?S.slice().sort((c,m)=>m.updatedAt-c.updatedAt).map(c=>`
      <div class="card team">
        <div class="head"><b>${u(c.boss)}</b><span class="row"><button data-edit="${c.id}">Sửa</button><button data-del="${c.id}">Xoá</button></span></div>
        <div class="chips">${c.mons.map(m=>`<span class="chip">${b(m)}</span>`).join("")}</div>
        ${c.note?`<div class="mute">${u(c.note)}</div>`:""}
      </div>`).join(""):'<div class="card empty">Chưa có đội hình nào.</div>'}
  </div>`}t.querySelector("nav").addEventListener("click",e=>{let c=e.target.closest("button[data-tab]");c&&(i.tab=c.dataset.tab,w())}),r.addEventListener("change",e=>{if(e.target.id==="region"&&(i.region=e.target.value,i.openId=null,w()),e.target.id==="chapter"&&(i.chapter=e.target.value,w()),e.target.id==="pick"&&e.target.value){let[c,m]=e.target.value.split("|");i.draft.mons.length<6&&i.draft.mons.push({id:Number(c),shiny:m==="1"}),w()}}),r.addEventListener("input",e=>{if(e.target.id==="q"){i.q=e.target.value;let c=e.target.selectionStart;w();let m=a("q");m.focus(),m.setSelectionRange(c,c)}e.target.id==="boss"&&(i.draft.boss=e.target.value),e.target.id==="note"&&(i.draft.note=e.target.value)}),r.addEventListener("click",async e=>{let c=e.target.closest("button");if(c){if(c.dataset.id){let m=Number(c.dataset.id);i.openId=i.openId===m?null:m,w()}if(c.dataset.rm&&(i.draft.mons.splice(Number(c.dataset.rm),1),w()),c.id==="save-team"){try{await s.save(i.draft),i.draft=null,i.err="",S=await s.list()}catch(m){i.err=m.message}w()}if(c.id==="use-suggest"){let m=l.chapters.find(N=>v(N)===i.chapter),C=Y(l.save.mons,m.enemies,l.info,6);i.draft={boss:m.name,mons:C.team.map(N=>({id:N.mon.id,shiny:!!N.mon.shiny})),note:""},i.err="",w(),a("boss")?.scrollIntoView({behavior:"smooth"})}if(c.id==="cancel"&&(i.draft=null,i.err="",w()),c.dataset.edit){let m=S.find(C=>C.id===c.dataset.edit);i.draft={...m,mons:m.mons.map(C=>({...C}))},i.err="",w()}c.dataset.del&&(c.dataset.sure?(await s.remove(c.dataset.del),S=await s.list(),w()):(c.dataset.sure="1",c.textContent="Bấm lần nữa để xoá"))}}),a("refresh").addEventListener("click",async()=>{k("Đang đọc lại dữ liệu…");let e=await o();if(e){k(e);return}await g()});let z=!1;t.addEventListener("focusout",()=>{setTimeout(()=>{z&&!t.activeElement?.matches?.("input, textarea, select")&&(z=!1,g())},0)}),n.onChanged(e=>{if(["save","routes","routesOk"].some(c=>e.includes(c))){if(t.activeElement?.matches?.("input, textarea, select")){z=!0;return}g()}}),g()}var Me=["routes","chapters","names","info"];function ge(t,n){let o={},a=[];for(let s of Me){let r=Array.isArray(t?.[s])?t[s]:[],d=Array.isArray(n?.[s])?n[s]:[],p=d.length===0||d.length<r.length*.5;s==="routes"&&d.length&&d.filter(u=>u.region).length<d.length*.5&&(p=!0),p&&a.push(s),o[s]=p&&r.length?r:d}return{values:o,degraded:a}}var Ee="gachamon-save-v1",ue="pokecatch-helper-teams",_=window;if(_.__pch)_.__pch.toggle();else if(!/pokecatch-online\.app$/.test(location.hostname))alert("Mở trang pokecatch-online.app rồi bấm lại PokeCatch Helper.");else{let t={},n=[],o=i=>n.forEach(l=>l(i));try{t.teams=JSON.parse(localStorage.getItem(ue)||"[]")}catch{t.teams=[]}let a={get:async i=>Object.fromEntries(i.map(l=>[l,t[l]])),set:async i=>{if(Object.assign(t,i),"teams"in i)try{localStorage.setItem(ue,JSON.stringify(i.teams))}catch{}o(Object.keys(i))},onChanged:i=>n.push(i)},s=()=>{let i=localStorage.getItem(Ee);i&&i!==t.save&&a.set({save:i})};async function r(){let i=[...document.scripts].find(l=>/\/bundle\/app\.[0-9a-f]+\.js/.test(l.src));if(!i)return await a.set({routesOk:!1}),"Không tìm thấy code game. Tải lại trang rồi bấm lại.";try{let l=await(await fetch(i.src)).text(),{values:S,degraded:x}=ge(t,{routes:se(l),chapters:le(l),names:[...oe(l)],info:[...de(l)]});return await a.set({...S,routesOk:x.length===0}),null}catch(l){return await a.set({routesOk:!1}),"Không đọc được code game: "+l.message}}let d=document.createElement("div");d.style.cssText="position:fixed;left:0;right:0;bottom:0;height:78vh;z-index:2147483647;";let p=d.attachShadow({mode:"open"});p.innerHTML=`<style>${V.replace(/:root/g,":host").replace(/\bbody\s*{/,".sheet {")}
    :host { all: initial; }
    .sheet { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); color: var(--ink);
      border-radius: 14px 14px 0 0; box-shadow: 0 -6px 24px rgba(0,0,0,.25); overflow: hidden; font: 14px/1.45 system-ui, sans-serif; }
    .sheet header { position: relative; }
    .grab { position: absolute; top: 4px; left: 50%; width: 40px; height: 4px; margin-left: -20px; border-radius: 2px; background: #ccc; }
    .scroll { flex: 1; overflow: auto; -webkit-overflow-scrolling: touch; }
    .logo { width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(#e3353b 0 46%, #1e1e1e 46% 54%, #fafafa 54%); border: 2px solid #1e1e1e; }
    button, select, input, textarea { font-size: 14px; }
    #close { padding: 5px 9px; }
  </style>
  <div class="sheet">
    <header><div class="grab"></div>
      <div class="brand"><span class="logo"></span><b>PokeCatch Helper</b></div>
      <div class="row"><button id="refresh">Làm mới</button><button id="update" title="Tải bản mới nhất">Cập nhật</button><button id="close" title="Đóng">✕</button></div>
    </header>
    <nav><button data-tab="dex" class="on">Pokédex</button><button data-tab="teams">Đội hình</button></nav>
    <div class="scroll"><div id="status" class="status" hidden></div><main id="view"></main></div>
  </div>`,document.documentElement.appendChild(d),p.getElementById("close").addEventListener("click",()=>{d.style.display="none"}),p.getElementById("update").addEventListener("click",()=>_.__pchLoad?.());let u=setInterval(s,15e3);_.__pch={toggle:()=>{d.style.display=d.style.display==="none"?"":"none",s()},destroy:()=>{clearInterval(u),d.remove(),_.__pch=null}},pe(p,{store:a,onRefresh:async()=>(s(),r())}),s(),r()}})();