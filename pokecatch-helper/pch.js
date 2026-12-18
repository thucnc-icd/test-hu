(()=>{var Z=`:root {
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
.mon { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
.mon img { width: 96px; height: 96px; image-rendering: pixelated; background: #fff; border: 1px solid var(--line); border-radius: 10px; flex: none; }
.ico { image-rendering: pixelated; flex: none; vertical-align: middle; }
.mons { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; margin-top: 6px; }
.mons .m { display: grid; justify-items: center; text-align: center; font-size: 12px; border: 1px solid var(--line); border-radius: 8px; padding: 4px; background: #fafaf8; }
.pick { display: flex; gap: 8px; align-items: center; }
.pick .grow { flex: 1; min-width: 0; }
`;var Q=(t,n=()=>!0)=>new Set(Object.entries(t||{}).filter(([,o])=>n(o)).map(([o])=>Number(o)).filter(Number.isFinite));function ee(t){if(!t)return null;let n;try{n=JSON.parse(t)}catch{return null}if(!n||typeof n!="object")return null;let o=Array.isArray(n.mons)?n.mons:[];return{caught:Q(n.dex,s=>(s?.caught||0)>0),caughtShiny:new Set(o.filter(s=>s?.shiny).map(s=>s.id)),seen:Q(n.seen,Boolean),team:Array.isArray(n.team)?n.team:[],mons:o,items:n.items&&typeof n.items=="object"?n.items:{},mega:n.mega&&typeof n.mega=="object"?n.mega:{},adv:n.adv&&typeof n.adv=="object"?n.adv:{},regions:Object.keys(n.stats?.byReg??{}),updatedAt:Number(n.updatedAt)||0}}var te={base:"Bình thường",day:"Ban ngày",night:"Ban đêm",morning:"Buổi sáng",rain:"Trời mưa",storm:"Giông bão",snow:"Tuyết",sun:"Nắng gắt",sand:"Bão cát",fog:"Sương mù",blizzard:"Bão tuyết",ash:"Tro núi lửa",breeze:"Gió nhẹ",gale:"Gió mạnh",spring:"Mùa xuân",summer:"Mùa hè",autumn:"Mùa thu",winter:"Mùa đông"};function F(t,n="base"){let o=t.habitat??{},s={...o.base??{},...n!=="base"?o[n]??{}:{}},i=Object.entries(s).filter(([,p])=>p>0),c=i.reduce((p,[,d])=>p+d,0);return new Map(i.map(([p,d])=>[Number(p),d/c*100]))}function U(t,n){let o={cond:"base",pct:0};for(let s of["base",...Object.keys(t.habitat??{}).filter(i=>i!=="base")]){let i=0;for(let[c,p]of F(t,s))n.has(c)&&(i+=p);i>o.pct+1e-9&&(o={cond:s,pct:i})}return o}function ne(t,n){let o=new Set;for(let s of t)for(let i of s.species)n.has(i)||o.add(i);return[...o].sort((s,i)=>s-i)}function ae(t,n){return n.filter(o=>o.species.includes(t))}function se(t,n,o=3){return t.map(s=>{let i=s.species.filter(c=>!n.has(c));return{route:s,missing:i,...U(s,new Set(i))}}).filter(s=>s.missing.length&&s.pct>0).sort((s,i)=>i.pct-s.pct||i.missing.length-s.missing.length).slice(0,o)}var Y="teams";function oe(t){let n=async()=>await t.get(Y)??[];return{list:n,async save(o){let s=String(o.boss??"").trim();if(!s)throw new Error("Chưa nhập tên boss");let i=Array.isArray(o.mons)?o.mons:[];if(i.length>6)throw new Error("Tối đa 6 Pokémon");let c=await n(),p={id:o.id||crypto.randomUUID(),boss:s,mons:i,note:String(o.note??""),updatedAt:Date.now()},d=c.findIndex(g=>g.id===p.id);return d>=0?c[d]=p:c.push(p),await t.set(Y,c),p},async remove(o){await t.set(Y,(await n()).filter(s=>s.id!==o))}}}function q(t,n){let o={"{":"}","[":"]"},s=[];for(let i=n;i<t.length;i++){let c=t[i];if(c==='"'||c==="'")for(i++;i<t.length&&t[i]!==c;i++)t[i]==="\\"&&i++;else if(o[c])s.push(o[c]);else if(c==="}"||c==="]"){if(s.pop()!==c)return-1;if(!s.length)return i+1}}return-1}function K(t,n){let o=[],s=new RegExp(`(?:\\b${n}=|Object\\.assign\\([\\w$.]*\\b${n},)\\{`,"g"),i;for(;i=s.exec(t);){let c=i.index+i[0].length-1,p=q(t,c);p>0&&o.push(t.slice(c,p))}return o}function*D(t){let n=/"((?:[^"\\]|\\.)*)":([\[{])/g,o;for(;o=n.exec(t);){let s=o.index+o[0].length-1,i=q(t,s);if(i<0)return;yield[J(o[1]),t.slice(s,i)],n.lastIndex=i}}var ie=(t,n,o)=>{let s=t.get(n)??new Set;o.forEach(i=>s.add(i)),t.set(n,s)};function G(t){let n=new Map;for(let o of K(t,"ENCOUNTERS"))for(let[s,i]of D(o))ie(n,s,[...i.matchAll(/(?:^\[|\],)\[(\d+),/g)].map(c=>Number(c[1])));for(let o of K(t,"HABITATS"))for(let[s,i]of D(o)){let c=s.includes("|")?s.slice(s.indexOf("|")+1):s,p=[...i.matchAll(/[{,](\d+):(\d*\.?\d+)/g)].filter(d=>Number(d[2])>0).map(d=>Number(d[1]));ie(n,c,p)}return new Map([...n].map(([o,s])=>[o,[...s]]))}var J=t=>t.replace(/\\(.)/g,"$1"),ke=new Set(["lv"]);function Se(t){let n=new Map;for(let o of K(t,"HABITATS"))for(let[s,i]of D(o)){let c={};for(let p of i.matchAll(/(\w+):\{([^{}]*)\}/g)){if(ke.has(p[1]))continue;let d={};for(let g of p[2].matchAll(/(\d+):(\d*\.?\d+)/g))d[Number(g[1])]=Number(g[2]);Object.keys(d).length&&(c[p[1]]=d)}c.base&&n.set(s,c)}return n}function Me(t){let n=new Map;for(let o of K(t,"ENCOUNTERS"))for(let[s,i]of D(o)){let c={};for(let p of i.matchAll(/(?:^\[|\],)\[(\d+),\d+,\d+,(\d*\.?\d+),/g))c[p[1]]=(c[p[1]]??0)+Number(p[2]);n.set(s,c)}return n}function re(t,n=G(t)){if(!t)return[];let o=Se(t),s=Me(t),i=new Map;for(let[x,A]of o){let w=x.slice(x.indexOf("|")+1);i.has(w)||i.set(w,A)}let c=[],p=/\{name:"((?:[^"\\]|\\.)*)",(?:reg:"(\w+)",)?[^\[\]]{0,400}?steps:\[/g,d;for(;d=p.exec(t);)c.push({at:d.index,chapter:J(d[1]),region:d[2]||"kanto"});let g=/\{kind:"route",name:"((?:[^"\\]|\\.)*)"/g;for(;d=g.exec(t);)c.push({at:d.index,route:J(d[1])});c.sort((x,A)=>x.at-A.at);let a=[],l=new Set,k=null;for(let x of c){if(x.chapter){k=x;continue}let A=q(t,x.at);if(A<0)continue;let w=t.slice(x.at,A),y=[...(w.match(/areas:\[([^\]]*)\]/)?.[1]??"").matchAll(/"([^"]+)"/g)].map(b=>b[1]),u=(w.match(/species:\[([^\]]*)\]/)?.[1]??"").split(",").map(b=>b.trim()).filter(b=>/^\d+$/.test(b)).map(Number),h=[...new Set([...y.flatMap(b=>n.get(b)??[]),...u])];if(!h.length)continue;let L=k?.region??null,C=`${L}|${x.route}|${h.join(",")}`;if(l.has(C))continue;l.add(C);let T=y.length?y.join("+"):"species",$=o.get(`${x.route}|${T}`)??(y.length?i.get(T):void 0);if(!$){let b={};for(let M of y)for(let[E,I]of Object.entries(s.get(M)??{}))b[E]=(b[E]??0)+I;$={base:Object.keys(b).length?b:Object.fromEntries(u.map(M=>[M,1]))}}a.push({key:`${L??"?"}|${x.route}|${a.length}`,name:x.route,region:L,chapter:k?.chapter??null,areas:y,species:h,habitat:$})}return a}function ce(t){let n=new Map;for(let o of(t||"").matchAll(/\{id:(\d+),name:"(?:[^"\\]|\\.)*",key:"([a-z0-9-]+)"/g))n.has(Number(o[1]))||n.set(Number(o[1]),o[2].split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" "));return n}var Ae={normal:{rock:.5,ghost:0,steel:.5},fire:{fire:.5,water:.5,grass:2,ice:2,bug:2,rock:.5,dragon:.5,steel:2},water:{fire:2,water:.5,grass:.5,ground:2,rock:2,dragon:.5},electric:{water:2,electric:.5,grass:.5,ground:0,flying:2,dragon:.5},grass:{fire:.5,water:2,grass:.5,poison:.5,ground:2,flying:.5,bug:.5,rock:2,dragon:.5,steel:.5},ice:{fire:.5,water:.5,grass:2,ice:.5,ground:2,flying:2,dragon:2,steel:.5},fighting:{normal:2,ice:2,poison:.5,flying:.5,psychic:.5,bug:.5,rock:2,ghost:0,dark:2,steel:2,fairy:.5},poison:{grass:2,poison:.5,ground:.5,rock:.5,ghost:.5,steel:0,fairy:2},ground:{fire:2,electric:2,grass:.5,poison:2,flying:0,bug:.5,rock:2,steel:2},flying:{electric:.5,grass:2,fighting:2,bug:2,rock:.5,steel:.5},psychic:{fighting:2,poison:2,psychic:.5,dark:0,steel:.5},bug:{fire:.5,grass:2,fighting:.5,poison:.5,flying:.5,psychic:2,ghost:.5,dark:2,steel:.5,fairy:.5},rock:{fire:2,ice:2,fighting:.5,ground:.5,flying:2,bug:2,steel:.5},ghost:{normal:0,psychic:2,ghost:2,dark:.5},dragon:{dragon:2,steel:.5,fairy:0},dark:{fighting:.5,psychic:2,ghost:2,dark:.5,fairy:.5},steel:{fire:.5,water:.5,electric:.5,ice:2,rock:2,steel:.5,fairy:2},fairy:{fire:.5,fighting:2,poison:.5,dragon:2,dark:2,steel:.5}},pe={normal:"Thường",fire:"Lửa",water:"Nước",electric:"Điện",grass:"Cỏ",ice:"Băng",fighting:"Giác đấu",poison:"Độc",ground:"Đất",flying:"Bay",psychic:"Siêu linh",bug:"Bọ",rock:"Đá",ghost:"Ma",dragon:"Rồng",dark:"Bóng tối",steel:"Thép",fairy:"Tiên"};function le(t,n){return n.reduce((o,s)=>o*(Ae[t]?.[s]??1),1)}function ge(t){let n=new Map,o=/\{id:(\d+),name:"(?:[^"\\]|\\.)*",key:"[a-z0-9-]+",types:\[([^\]]*)\],stats:\{([^}]*)\}/g;for(let s of(t||"").matchAll(o)){let i=Number(s[1]);if(n.has(i))continue;let c=[...s[2].matchAll(/"(\w+)"/g)].map(d=>d[1]),p=[...s[3].matchAll(/:(\d+)/g)].reduce((d,g)=>d+Number(g[1]),0);n.set(i,{types:c,bst:p})}return n}function Ee(t){let n=new Map;for(let o of t.matchAll(/\{key:"(\w+)",[^{}]{0,300}?\bace:\[(\d+),(\d+)\]/g))n.has(o[1])||n.set(o[1],[Number(o[2]),Number(o[3])]);return n}function ue(t,n=G(t)){if(!t)return[];let o=Ee(t),s={},i=[],c={},p=/\{name:"((?:[^"\\]|\\.)*)",(?:reg:"(\w+)",)?([^\[\]]{0,400}?)steps:\[/g,d;for(;d=p.exec(t);){let g=d.index+d[0].length-1,a=q(t,g);if(a<0)continue;let l=d[2]||"kanto",k=d[3].match(/region:"((?:[^"\\]|\\.)*)"/)?.[1]??"",x=t.slice(g+1,a-1),A=[],w=/\{kind:"(\w+)",name:"((?:[^"\\]|\\.)*)"/g,y;for(;y=w.exec(x);){let M=q(x,y.index);if(M<0)break;let E=x.slice(y.index,M);w.lastIndex=M;let I=y[1];if(I==="gym"||I==="trainer"){let R=E.match(/team:\[((?:\[\d+,\d+\],?)*)\]/)?.[1]??"",z=E.match(/(?:leader|trainer):"((?:[^"\\]|\\.)*)"/)?.[1]??y[2];for(let e of R.matchAll(/\[(\d+),(\d+)\]/g))A.push({id:Number(e[1]),lv:Number(e[2]),kind:I,who:z,step:y[2]})}else if(I==="route"){let R=E.match(/lv:\[(\d+),(\d+)\]/);if(!R)continue;let z=[...(E.match(/areas:\[([^\]]*)\]/)?.[1]??"").matchAll(/"([^"]+)"/g)].map(r=>r[1]),e=new Set(z.flatMap(r=>n.get(r)??[]));for(let r of e)A.push({id:r,lv:Number(R[2]),kind:"wild",who:y[2],step:y[2]})}}c[l]=(c[l]??-1)+1;let u=d[3],h=M=>{let E=u.match(new RegExp(`\\b${M}:(\\d+)`));return E?Number(E[1]):null},L=h("ace"),C=o.get(l),T=L;T==null&&C&&(T=C[0]+C[1]*(s[l]??0)+(h("aceUp")??0)),L==null&&(s[l]=(s[l]??0)+1);let $=h("capMargin")??(/\bleague:!0/.test(u)?3:0),b=T==null?null:Math.min(100,T+$);i.push({index:c[l],name:d[1],region:l,place:k,cap:b,enemies:A})}return i}var Ne={gym:3,trainer:1.5,wild:.5},de=t=>Math.log2(Math.max(t,.25));function Te(t,n,o,s){let i=s.get(o.id);if(!n||!i)return{score:(t.level-o.lv)/10,off:1,def:1};let c=Math.max(...n.types.map(g=>le(g,i.types))),p=Math.max(...i.types.map(g=>le(g,n.types))),d=Math.max(-2,Math.min(1,(t.level-o.lv)/10));return{score:de(c)-.6*de(p)+d+(n.bst-300)/300,off:c,def:p}}function V(t,n,o,s=6,i=null){let c=new Map;for(let u of t){let h=i?{...u,level:Math.min(u.level,i),realLevel:u.level}:u;(!c.has(h.id)||c.get(h.id).level<h.level)&&c.set(h.id,h)}let p=[...c.values()],d=n.map(u=>({...u,w:Ne[u.kind]??1})),g=new Map(p.map(u=>[u.uid,d.map(h=>Te(u,o.get(u.id),h,o))])),a=d.map(()=>-3),l=[];for(;l.length<s&&p.length;){let u=null,h=-1/0;for(let $ of p){let b=g.get($.uid).reduce((M,E,I)=>M+d[I].w*(Math.max(a[I],E.score)+.3*E.score),0);b>h&&(h=b,u=$)}p.splice(p.indexOf(u),1),g.get(u.uid).forEach(($,b)=>{a[b]=Math.max(a[b],$.score)});let L=g.get(u.uid),C=new Map,T=new Set;L.forEach(($,b)=>{d[b].kind!=="wild"&&($.off>=2&&C.set(d[b].id,Math.max(C.get(d[b].id)??0,$.off)),$.def>=2&&T.add(d[b].id))}),l.push({mon:u,level:u.level,beats:[...C].map(([$,b])=>({id:$,mult:b})).sort(($,b)=>b.mult-$.mult),weakTo:[...T]})}let k=d.filter(u=>u.kind!=="wild"),x=new Set(l.flatMap(u=>u.beats.map(h=>h.id))),A=[...new Set(k.map(u=>u.id))].filter(u=>!x.has(u)),w=k.length?Math.max(...k.map(u=>u.lv)):Math.max(0,...d.map(u=>u.lv)),y=l.length?l.reduce((u,h)=>u+h.mon.level,0)/l.length:0;return{team:l,uncovered:A,levelGap:Math.round(y-w)}}function W(t,n){return t.filter(o=>(o.reg||"kanto")===n)}function me(t,{store:n,onRefresh:o}){let s=e=>t.querySelector("#"+e),i=oe({get:async e=>(await n.get([e]))[e],set:(e,r)=>n.set({[e]:r})}),c=s("view"),p=["kanto","johto","hoenn","sinnoh","unova","kalos"],d=e=>e?e[0].toUpperCase()+e.slice(1):"?",g=e=>String(e??"").replace(/[&<>"']/g,r=>`&#${r.charCodeAt(0)};`),a={tab:"dex",region:null,q:"",openId:null,draft:null,err:"",chapter:null},l={save:null,routes:[],names:new Map,routesOk:!0,routesAt:0,chapters:[],info:new Map},k=[],x=e=>(e>=10?Math.round(e):e>=1?e.toFixed(1):e.toFixed(2))+"%",A=e=>te[e]??e,w=e=>l.names.get(e)??`#${e}`;async function y(){let e=await n.get(["save","routes","names","routesOk","routesAt","chapters","info"]);l={save:ee(e.save??null),routes:e.routes??[],names:new Map(e.names??[]),routesOk:e.routesOk!==!1&&(e.routes??[]).length>0,routesAt:e.routesAt??0,chapters:e.chapters??[],info:new Map(e.info??[])},k=await i.list(),h()}function u(e){let r=s("status");r.hidden=!e,r.textContent=e||""}function h(){if(t.querySelectorAll("nav button").forEach(e=>e.classList.toggle("on",e.dataset.tab===a.tab)),!l.routesOk&&l.routes.length?u("Game vừa cập nhật nên chưa đọc được bảng map mới. Đang dùng bảng map của lần trước."):l.routesOk?u(""):u("Chưa đọc được bảng map. Mở tab game rồi bấm Làm mới."),!l.save){c.innerHTML='<div class="empty">Chưa có dữ liệu.<br>Mở <b>pokecatch-online.app</b>, chơi một lúc rồi bấm <b>Làm mới</b>.</div>';return}c.innerHTML={dex:L,teams:R}[a.tab]()}function L(){let e=p.filter(f=>l.routes.some(N=>N.region===f));if(a.region===null&&e.length){let f=p.filter(N=>l.save.regions.includes(N)&&e.includes(N));a.region=f.length?f[f.length-1]:"all"}let r=!a.region||a.region==="all"?l.routes:l.routes.filter(f=>f.region===a.region),m=new Set(r.flatMap(f=>f.species)),j=l.save.caught,O=[...m].filter(f=>j.has(f)).length,B=ne(r,j),v=se(r,j,3),S=a.q.trim().toLowerCase(),ve=S?B.filter(f=>w(f).toLowerCase().includes(S)||String(f)===S):B,xe=m.size?Math.round(O/m.size*100):0;return`
  <div class="card">
    <div class="row" style="justify-content:space-between">
      <div><div class="big">${O} / ${m.size}</div><div class="mute">loài có trong map đã bắt · Shiny: ${l.save.caughtShiny.size}</div></div>
      <select id="region">
        <option value="all">Tất cả vùng</option>
        ${e.map(f=>`<option value="${f}" ${a.region===f?"selected":""}>${d(f)}</option>`).join("")}
      </select>
    </div>
    <div class="bar"><i style="width:${xe}%"></i></div>
  </div>

  <div>
    <h2>Nên treo</h2>
    ${v.length?`<div class="sugg">${v.map(({route:f,missing:N,cond:X,pct:we})=>{let H=F(f,X);return`
      <div class="card">
        <div class="row" style="justify-content:space-between"><b>${g(f.name)}</b><span class="badge" title="Số con còn thiếu ở map này">${N.length}</span></div>
        <div class="mute">${d(f.region)} · ${g(f.chapter??"")}</div>
        <div class="when">Treo lúc: <b>${A(X)}</b> · <span class="mute">${x(we)} lượt gặp là con còn thiếu</span></div>
        <div class="chips">${N.filter(_=>H.has(_)).sort((_,ye)=>H.get(ye)-H.get(_)).map(_=>`<span class="chip">${g(w(_))} <span class="mute">${x(H.get(_))}</span></span>`).join("")}</div>
      </div>`}).join("")}</div>`:l.routes.length?B.length?'<div class="card empty">Các con còn thiếu không xuất hiện thường xuyên ở map nào (chỉ ra theo sự kiện hoặc rất hiếm).</div>':'<div class="card empty">Đã bắt đủ các loài có trong map 🎉</div>':'<div class="card empty">Chưa có bảng map. Mở tab game, đợi vài giây rồi bấm Làm mới.</div>'}
  </div>

  <div class="card">
    <h2>Còn thiếu (${B.length})</h2>
    <input type="search" id="q" placeholder="Tìm tên hoặc số…" value="${g(a.q)}">
    <div class="chips">${ve.map(f=>`<button class="chip ${a.openId===f?"on":""}" data-id="${f}">${g(w(f))}</button>`).join("")}</div>
    ${a.openId!=null&&B.includes(a.openId)?`
      <div class="where">
        <div class="mon">${a.openId<=1025?`<img src="${$(a.openId)}" alt="" width="96" height="96">`:""}
          <div><b>${g(w(a.openId))}</b>${l.names.has(a.openId)?` <span class="mute">#${a.openId}</span>`:""}<div class="mute">${g(E(a.openId))}</div></div></div>
        Có ở:
        <ul>${ae(a.openId,r).map(f=>({r:f,b:U(f,new Set([a.openId]))})).sort((f,N)=>N.b.pct-f.b.pct).map(({r:f,b:N})=>`<li>${g(f.name)} — <b>${N.pct>0?x(N.pct):"hiếm"}</b>${N.pct>0&&N.cond!=="base"?` (${A(N.cond)})`:""} <span class="mute">· ${d(f.region)} · ${g(f.chapter??"")}</span></li>`).join("")}</ul>
      </div>`:""}
  </div>`}function C(){let e=new Map;for(let r of l.save.mons){let m=`${r.id}|${r.shiny?1:0}`;e.has(m)||e.set(m,{id:r.id,shiny:!!r.shiny})}return[...e.values()].sort((r,m)=>w(r.id).localeCompare(w(m.id)))}let T=e=>`${g(w(e.id))}${e.shiny?' <span class="shiny">★</span>':""}`,$=e=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e}.png`,b=(e,r=48)=>e<=1025?`<img class="ico" src="${$(e)}" alt="" width="${r}" height="${r}" loading="lazy">`:"",M=e=>`${e.region}|${e.index}`,E=e=>(l.info.get(e)?.types??[]).map(r=>pe[r]??r).join(" / ");function I(){if(!l.chapters.length)return'<div class="card mute">Chưa có dữ liệu chương. Mở tab game rồi bấm Làm mới.</div>';if(!a.chapter){let v=l.save.adv?.chapter??0;a.chapter=M(l.chapters[v]??l.chapters[0])}let e=l.chapters.find(v=>M(v)===a.chapter)??l.chapters[0],r=W(l.save.mons,e.region),m=V(r,e.enemies,l.info,6,e.cap),j=e.enemies.filter(v=>v.kind==="gym"),O=p.filter(v=>l.chapters.some(S=>S.region===v)),B=[];return m.levelGap<0&&B.push(`Đội trung bình thấp hơn trùm ${-m.levelGap} cấp — nên luyện thêm trước.`),m.uncovered.length&&B.push(`Chưa có con khắc: ${m.uncovered.map(v=>g(w(v))).join(", ")}.`),`
  <div class="card">
    <h2>Gợi ý đội để qua chương</h2>
    <select id="chapter" class="grow">
      ${O.map(v=>`<optgroup label="${d(v)}">${l.chapters.filter(S=>S.region===v).map(S=>`<option value="${M(S)}" ${M(S)===M(e)?"selected":""}>Chapter ${S.index+1} · ${g(S.name)}${S.cap?` (Lv. ${S.cap})`:""}</option>`).join("")}</optgroup>`).join("")}
    </select>
    <div style="margin-top:6px">Chỉ dùng Pokémon thuộc túi <b>${d(e.region)}</b> (${r.length} con)</div>
    ${e.cap?`<div style="margin-top:6px">Giới hạn cấp chương: <b>Lv. ${e.cap}</b> <span class="mute">— Pokémon cao hơn được tính bằng Lv. ${e.cap}</span></div>`:""}
    ${j.length?`<div class="mute" style="margin-top:6px">Trùm ${g(j[0].who)}: ${j.map(v=>`${g(w(v.id))} Lv${v.lv}`).join(", ")}</div>`:""}
    ${B.map(v=>`<div class="warn">${v}</div>`).join("")}
    ${m.team.length?`<div class="team-list">${m.team.map(v=>`
      <div class="pick">${b(v.mon.id,40)}<div class="grow">
        <div class="row" style="justify-content:space-between"><b>${T(v.mon)} <span class="mute">Lv${v.level}${v.mon.realLevel>v.level?` (thật ${v.mon.realLevel})`:""}</span></b><span class="mute">${g(E(v.mon.id))}</span></div>
        ${v.beats.length?`<div class="good">Khắc: ${v.beats.map(S=>`${g(w(S.id))} ×${S.mult}`).join(", ")}</div>`:""}
        ${v.weakTo.length?`<div class="bad">Cẩn thận: ${v.weakTo.map(S=>g(w(S))).join(", ")}</div>`:""}
      </div></div>`).join("")}</div>
      <button id="use-suggest" style="margin-top:8px">Lưu thành đội hình</button>`:`<div class="empty">Chưa có Pokémon nào thuộc vùng ${d(e.region)}.</div>`}
  </div>`}function R(){let e=a.draft??(a.draft={boss:"",mons:[],note:""});return I()+`
  <div class="card form">
    <h2>${e.id?"Sửa đội hình":"Thêm đội hình"}</h2>
    <label>Boss<input id="boss" class="grow" value="${g(e.boss)}" placeholder="Ví dụ: Mega Mewtwo X"></label>
    <label>Pokémon (${e.mons.length}/6)
      <select id="pick" class="grow" ${e.mons.length>=6?"disabled":""}>
        <option value="">+ Chọn Pokémon đang có…</option>
        ${C().map(r=>`<option value="${r.id}|${r.shiny?1:0}">${g(w(r.id))}${r.shiny?" ★":""}</option>`).join("")}
      </select>
    </label>
    <div class="chips">${e.mons.map((r,m)=>`<span class="chip">${b(r.id,24)}${T(r)} <button class="x" data-rm="${m}" title="Bỏ">×</button></span>`).join("")}</div>
    <label>Ghi chú<textarea id="note" placeholder="Cách đánh, thứ tự ra quân…">${g(e.note)}</textarea></label>
    ${a.err?`<div class="err">${g(a.err)}</div>`:""}
    <div class="row"><button id="save-team" class="primary">Lưu</button>${e.id?'<button id="cancel">Huỷ</button>':""}</div>
  </div>
  <div>
    <h2>Đã lưu (${k.length})</h2>
    ${k.length?k.slice().sort((r,m)=>m.updatedAt-r.updatedAt).map(r=>`
      <div class="card team">
        <div class="head"><b>${g(r.boss)}</b><span class="row"><button data-edit="${r.id}">Sửa</button><button data-del="${r.id}">Xoá</button></span></div>
        <div class="mons">${r.mons.map(m=>`<div class="m">${b(m.id,72)}<span>${T(m)}</span></div>`).join("")}</div>
        ${r.note?`<div class="mute">${g(r.note)}</div>`:""}
      </div>`).join(""):'<div class="card empty">Chưa có đội hình nào.</div>'}
  </div>`}t.querySelector("nav").addEventListener("click",e=>{let r=e.target.closest("button[data-tab]");r&&(a.tab=r.dataset.tab,h())}),c.addEventListener("error",e=>{e.target.tagName==="IMG"&&e.target.remove()},!0),c.addEventListener("change",e=>{if(e.target.id==="region"&&(a.region=e.target.value,a.openId=null,h()),e.target.id==="chapter"&&(a.chapter=e.target.value,h()),e.target.id==="pick"&&e.target.value){let[r,m]=e.target.value.split("|");a.draft.mons.length<6&&a.draft.mons.push({id:Number(r),shiny:m==="1"}),h()}}),c.addEventListener("input",e=>{if(e.target.id==="q"){a.q=e.target.value;let r=e.target.selectionStart;h();let m=s("q");m.focus(),m.setSelectionRange(r,r)}e.target.id==="boss"&&(a.draft.boss=e.target.value),e.target.id==="note"&&(a.draft.note=e.target.value)}),c.addEventListener("click",async e=>{let r=e.target.closest("button");if(r){if(r.dataset.id){let m=Number(r.dataset.id);a.openId=a.openId===m?null:m,h()}if(r.dataset.rm&&(a.draft.mons.splice(Number(r.dataset.rm),1),h()),r.id==="save-team"){try{await i.save(a.draft),a.draft=null,a.err="",k=await i.list()}catch(m){a.err=m.message}h()}if(r.id==="use-suggest"){let m=l.chapters.find(O=>M(O)===a.chapter),j=V(W(l.save.mons,m.region),m.enemies,l.info,6,m.cap);a.draft={boss:m.name,mons:j.team.map(O=>({id:O.mon.id,shiny:!!O.mon.shiny})),note:""},a.err="",h(),s("boss")?.scrollIntoView({behavior:"smooth"})}if(r.id==="cancel"&&(a.draft=null,a.err="",h()),r.dataset.edit){let m=k.find(j=>j.id===r.dataset.edit);a.draft={...m,mons:m.mons.map(j=>({...j}))},a.err="",h()}r.dataset.del&&(r.dataset.sure?(await i.remove(r.dataset.del),k=await i.list(),h()):(r.dataset.sure="1",r.textContent="Bấm lần nữa để xoá"))}}),s("refresh").addEventListener("click",async()=>{u("Đang đọc lại dữ liệu…");let e=await o();if(e){u(e);return}await y()});let z=!1;t.addEventListener("focusout",()=>{setTimeout(()=>{z&&!t.activeElement?.matches?.("input, textarea, select")&&(z=!1,y())},0)}),n.onChanged(e=>{if(["save","routes","routesOk"].some(r=>e.includes(r))){if(t.activeElement?.matches?.("input, textarea, select")){z=!0;return}y()}}),y()}function je(t){let n=new Map,o=(t||"").indexOf("pokemon:{");if(o<0)return n;for(let s of t.slice(o).matchAll(/[{,](\d+):\["((?:[^"\\]|\\.)*)"/g))n.has(Number(s[1]))||n.set(Number(s[1]),s[2].replace(/\\(.)/g,"$1"));return n}function Ce(t,n){let o=new Map;if(!t)return o;for(let s of t.matchAll(/(?:"((?:[^"\\]|\\.)*)"|([A-Za-zÀ-ỹ][\wÀ-ỹ]*)):"((?:[^"\\]|\\.)*)"/g)){let i=(s[1]??s[2]).replace(/\\(.)/g,"$1");n.has(i)&&!o.has(i)&&o.set(i,s[3].replace(/\\(.)/g,"$1"))}return o}function he(t,n=""){let o=G(t),s=re(t,o),i=ue(t,o),c=ce(t);for(let[a,l]of je(n))c.set(a,l);let p=new Set([...s.flatMap(a=>[a.name,a.chapter]),...i.flatMap(a=>[a.name,...a.enemies.flatMap(l=>[l.who,l.step])])].filter(Boolean)),d=Ce(n,p),g=a=>a&&d.get(a)||a;return{routes:s.map(a=>({...a,name:g(a.name),chapter:g(a.chapter)})),chapters:i.map(a=>({...a,name:g(a.name),enemies:a.enemies.map(l=>({...l,who:g(l.who),step:g(l.step)}))})),names:[...c],info:[...ge(t)]}}var Ie=["routes","chapters","names","info"];function fe(t,n){let o={},s=[];for(let i of Ie){let c=Array.isArray(t?.[i])?t[i]:[],p=Array.isArray(n?.[i])?n[i]:[],d=p.length===0||p.length<c.length*.5;i==="routes"&&p.length&&p.filter(g=>g.region).length<p.length*.5&&(d=!0),d&&s.push(i),o[i]=d&&c.length?c:p}return{values:o,degraded:s}}var Le="gachamon-save-v1",be="pokecatch-helper-teams",P=window;if(P.__pch)P.__pch.toggle();else if(!/pokecatch-online\.app$/.test(location.hostname))alert("Mở trang pokecatch-online.app rồi bấm lại PokeCatch Helper.");else{let t={},n=[],o=a=>n.forEach(l=>l(a));try{t.teams=JSON.parse(localStorage.getItem(be)||"[]")}catch{t.teams=[]}let s={get:async a=>Object.fromEntries(a.map(l=>[l,t[l]])),set:async a=>{if(Object.assign(t,a),"teams"in a)try{localStorage.setItem(be,JSON.stringify(a.teams))}catch{}o(Object.keys(a))},onChanged:a=>n.push(a)},i=()=>{let a=localStorage.getItem(Le);a&&a!==t.save&&s.set({save:a})};async function c(){let a=[...document.scripts].find(l=>/\/bundle\/app\.[0-9a-f]+\.js/.test(l.src));if(!a)return await s.set({routesOk:!1}),"Không tìm thấy code game. Tải lại trang rồi bấm lại.";try{let l=await(await fetch(a.src)).text(),k=[...document.scripts].find(y=>/\/bundle\/lang-en\.[0-9a-f]+\.js/.test(y.src))?.src,x=k?await(await fetch(k)).text().catch(()=>""):"",{values:A,degraded:w}=fe(t,he(l,x));return await s.set({...A,routesOk:w.length===0}),null}catch(l){return await s.set({routesOk:!1}),"Không đọc được code game: "+l.message}}let p=document.createElement("div");p.style.cssText="position:fixed;left:0;right:0;bottom:0;height:78vh;z-index:2147483647;";let d=p.attachShadow({mode:"open"});d.innerHTML=`<style>${Z.replace(/:root/g,":host").replace(/\bbody\s*{/,".sheet {")}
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
  </div>`,document.documentElement.appendChild(p),d.getElementById("close").addEventListener("click",()=>{p.style.display="none"}),d.getElementById("update").addEventListener("click",()=>P.__pchLoad?.());let g=setInterval(i,15e3);P.__pch={toggle:()=>{p.style.display=p.style.display==="none"?"":"none",i()},destroy:()=>{clearInterval(g),p.remove(),P.__pch=null}},me(d,{store:s,onRefresh:async()=>(i(),c())}),i(),c()}})();