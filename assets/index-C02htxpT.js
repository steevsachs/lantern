(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var O=[0,1,0,-1],cl=[-1,0,1,0];function Q(e,t,n){return n*e.width+t}function rg(e,t,n){return t>=0&&n>=0&&t<e.width&&n<e.height}function i(e,t,n,r){switch(r){case 0:return e.hEdges[n*e.width+t];case 2:return e.hEdges[(n+1)*e.width+t];case 3:return e.vEdges[n*(e.width+1)+t];default:return e.vEdges[n*(e.width+1)+t+1]}}function a(e,t,n,r){let a=t+O[r],o=n+cl[r];if(!rg(e,a,o)||e.cells[Q(e,a,o)]===`void`)return!1;let s=i(e,t,n,r);return s.kind===`wall`?!1:s.kind===`oneway`||s.kind===`locked`?s.passDir===r:!0}function o(e,t,n,r){switch(r){case 0:return`h${n*e.width+t}`;case 2:return`h${(n+1)*e.width+t}`;case 3:return`v${n*(e.width+1)+t}`;default:return`v${n*(e.width+1)+t+1}`}}function s(e){return(e+3)%4}function c(e){return(e+1)%4}function l(e){return(e+2)%4}var u={" ":`none`,".":`none`,"#":`void`,u:`upstairs`,d:`downstairs`,P:`pole`,c:`chest`,t:`take`,m:`mine`,w:`chop`,"~":`hazard`,B:`boss`,s:`spring`,F:`none`},d={N:0,E:1,S:2,W:3},f=class extends Error{};function p(e){switch(e){case`-`:return{kind:`wall`};case`D`:return{kind:`door`};case`^`:return{kind:`oneway`,passDir:0};case`v`:return{kind:`oneway`,passDir:2};case`S`:return{kind:`secret`};case`A`:return{kind:`locked`,passDir:0};case`V`:return{kind:`locked`,passDir:2};default:return{kind:`open`}}}function m(e){switch(e){case`|`:return{kind:`wall`};case`D`:return{kind:`door`};case`<`:return{kind:`oneway`,passDir:3};case`>`:return{kind:`oneway`,passDir:1};case`S`:return{kind:`secret`};case`{`:return{kind:`locked`,passDir:3};case`}`:return{kind:`locked`,passDir:1};default:return{kind:`open`}}}function h(e,t,n){let r=/^(\d+),(\d+)$/.exec(e.trim());if(!r)throw new f(`line ${n}: bad coordinate "${e}"`);let i=Number(r[1]),a=Number(r[2]);if(!rg(t,i,a))throw new f(`line ${n}: coordinate ${i},${a} out of bounds`);return[i,a]}function g(e,t,n){let[r,...i]=e;switch(r){case void 0:case`still`:return{kind:`still`};case`wander`:return{kind:`wander`};case`chase`:return{kind:`chase`,range:Number(i[0]??4)};case`patrol`:return{kind:`patrol`,path:i.map(e=>h(e,t,n))};default:throw new f(`line ${n}: unknown foe movement "${r}"`)}}function _(e,t){let n=t.replace(/\r/g,``).split(`
`),r=n.findIndex(e=>e.trim()===`---`),i=(r===-1?n:n.slice(0,r)).filter(e=>e.trim().length>0),a=r===-1?[]:n.slice(r+1);if(i.length<3||i.length%2==0)throw new f(`floor ${e}: grid needs an odd number of rows`);let o=(i.length-1)/2,s=Math.floor((Math.max(...i.map(e=>e.length))-1)/2),c=(e,t)=>i[e]?.[t]??` `,l={number:e,width:s,height:o,cells:[],hEdges:[],vEdges:[],start:{x:0,y:0,dir:0},events:{},chests:{},foes:[],notes:[]},_={},v=[];for(let e=0;e<=o;e++)for(let t=0;t<s;t++)l.hEdges.push(p(c(e*2,t*2+1)));for(let e=0;e<o;e++)for(let t=0;t<=s;t++)l.vEdges.push(m(c(e*2+1,t*2)));for(let t=0;t<o;t++)for(let n=0;n<s;n++){let r=c(t*2+1,n*2+1);if(/[0-9A-Z]/.test(r)&&!(r in u))(_[r]??=[]).push(Q(l,n,t)),l.cells.push(`event`);else{r===`F`&&v.push(Q(l,n,t));let i=u[r];if(!i)throw new f(`floor ${e}: unknown cell "${r}" at ${n},${t}`);l.cells.push(i)}}for(let e=0;e<s;e++)l.hEdges[e]={kind:`wall`},l.hEdges[o*s+e]={kind:`wall`};for(let e=0;e<o;e++)l.vEdges[e*(s+1)]={kind:`wall`},l.vEdges[e*(s+1)+s]={kind:`wall`};let y=!1;if(a.forEach((e,t)=>{let n=(r===-1?0:r+1)+t+1,i=e.replace(/\s+#.*$/,``).trim();if(!i||i.startsWith(`#`))return;let[a,...o]=i.split(/\s+/);switch(a){case`start`:{let[e,t]=h(o[0],l,n),r=d[o[1]??`N`];if(r===void 0)throw new f(`line ${n}: bad direction`);l.start={x:e,y:t,dir:r},y=!0;break}case`event`:{let e=o[0],t=_[e];if(!t)throw new f(`line ${n}: no event marker "${e}" in grid`);let r=e=>o.find(t=>t.startsWith(`${e}=`))?.slice(e.length+1),i=r(`facing`);for(let e of t)l.events[e]={scene:o[1],once:!o.includes(`repeat`),facing:i?d[i]:void 0,ifFlag:r(`if`),ifNotFlag:r(`ifnot`)};break}case`chest`:{let[e,t]=h(o[0],l,n),r=Q(l,e,t);if(l.cells[r]!==`chest`)throw new f(`line ${n}: no chest at ${e},${t}`);l.chests[r]={item:o[1],count:Number(o[2]??1)};break}case`foe`:{let[e,t,r,i,...a]=o,[s,c]=h(t,l,n);l.foes.push({id:e,enemy:r,x:s,y:c,dir:d[i]??0,movement:g(a,l,n)});break}case`boss`:{let[e,t]=h(o[0],l,n);if(l.cells[Q(l,e,t)]!==`boss`)throw new f(`line ${n}: no boss cell at ${e},${t}`);l.boss={x:e,y:t,enemy:o[1],scene:o[2],afterScene:o[3]};break}case`note`:l.notes.push(o.join(` `));break;default:throw new f(`line ${n}: unknown legend entry "${a}"`)}}),!y)throw new f(`floor ${e}: missing start`);for(let[t,n]of Object.entries(_))if(!n.every(e=>l.events[e]))throw new f(`floor ${e}: event marker "${t}" has no legend entry`);for(let t of v){let n=t%s,r=Math.floor(t/s);if(!l.foes.some(e=>e.x===n&&e.y===r))throw new f(`floor ${e}: F at ${n},${r} has no foe entry`)}return l}var v=[`bg`,`show`,`hide`,`flag`,`unflag`,`if`,`ifnot`,`goto`,`end`,`give`,`take`,`gold`,`heal`,`damage`,`tp`,`battle`,`exp`,`ifitem`,`ifgold`,`town`,`ending`,`boss`],y=class extends Error{},b=/^([a-z][a-z0-9_]*):\s+(.*)$/,x=/^\?\s*(.+?)\s*->\s*(\S+)\s*$/,S=/^\[([A-Za-z0-9_]+)\]$/;function ee(e,t){let n=[],r=null,i=!1;t.replace(/\r/g,``).split(`
`).forEach((t,a)=>{let o=a+1,s=t.trim();if(!s||s.startsWith(`#`))return;let c=t=>{throw new y(`${e}:${o}: ${t}`)};if(s.startsWith(`==`)){let t=s.slice(2).trim();/^[a-z0-9_]+$/.test(t)||c(`bad scene id "${t}"`),r={id:t,file:e,lines:[],labels:{}},n.push(r),i=!1;return}r||c(`text before the first "== scene_id" line`);let l=r,u=S.exec(s);if(u){u[1]in l.labels&&c(`duplicate label "${u[1]}"`),l.labels[u[1]]=l.lines.length,i=!1;return}let d=x.exec(s);if(d){let e=l.lines[l.lines.length-1],t={text:d[1],target:d[2]};i&&e.op===`choice`?e.options.push(t):l.lines.push({op:`choice`,options:[t],line:o}),i=!0;return}if(i=!1,s.startsWith(`!`)){let[e,...t]=s.slice(1).trim().split(/\s+/);v.includes(e)||c(`unknown command "!${e}"`),l.lines.push({op:`cmd`,name:e,args:t,line:o});return}let f=b.exec(s);f?l.lines.push({op:`say`,speaker:f[1],text:f[2],line:o}):l.lines.push({op:`say`,text:s,line:o})});for(let e of n)ne(e);return n}function te(e){if(e.op===`choice`)return e.options.map(e=>e.target);if(e.op!==`cmd`)return[];let t=e.args.indexOf(`->`);return t===-1?e.name===`goto`?[e.args[0]]:[]:[e.args[t+1]]}function ne(e){for(let t of e.lines)for(let n of te(t))if(n!==`END`&&!(n in e.labels))throw new y(`${e.file}:${t.line}: unknown label "${n}" in scene ${e.id}`)}var re={};function ie(e,t,n={}){if(typeof t==`string`)n[e]=t;else if(Array.isArray(t))t.forEach((t,r)=>ie(`${e}.${r}`,t,n));else if(t&&typeof t==`object`)for(let[r,i]of Object.entries(t))ie(e?`${e}.${r}`:r,i,n);return n}function ae(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):e}function C(e,t){let n=re[e];return n===void 0?`[${e}]`:ae(n,t)}function w(e,t){return C(`${e}.${t}.name`)}function T(e,t){return C(`${e}.${t}.desc`)}var E=class extends Error{};function oe(e,t){let n=[];for(let r of Object.keys(e).sort()){if(!r.startsWith(t+`/`)||!r.endsWith(`.json`))continue;let i=se(r,e[r]);Array.isArray(i)?n.push(...i):n.push(i)}return n}function se(e,t){try{return JSON.parse(t)}catch(t){throw new E(`${e}: ${t.message}`)}}function D(e,t){if(!(t in e))throw new E(`missing ${t}`);return se(t,e[t])}function ce(e,t){let n={};for(let r of e){if(r.id in n)throw new E(`duplicate ${t} id "${r.id}"`);n[r.id]=r}return n}function le(e,t){let n=e.strata.find(e=>e.floors.includes(t));if(!n)throw new E(`floor ${t} is in no stratum`);return n}var ue=[`hp`,`tp`,`str`,`tec`,`vit`,`wis`,`agi`,`luc`],e=[`poison`,`blind`,`sleep`,`paralyze`,`panic`,`curse`,`stun`,`petrify`,`death`],k=[`head`,`arm`,`leg`],de=[`patk`,`matk`,`pdef`,`mdef`,`agi`,`acc`,`eva`,`crit`,`heal`,`tpCost`,`res.cut`,`res.stab`,`res.bash`,`res.fire`,`res.ice`,`res.volt`,`dmg.cut`,`dmg.stab`,`dmg.bash`,`dmg.fire`,`dmg.ice`,`dmg.volt`];function fe(e){e.s=e.s+0x6d2b79f5>>>0;let t=e.s;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function pe(e,t,n){return t+Math.floor(fe(e)*(n-t+1))}function A(e,t){return fe(e)*100<t}function me(e,t){let n=t.reduce((e,t)=>e+t.weight,0),r=fe(e)*n;for(let e of t)if((r-=e.weight)<0)return e;return t[t.length-1]}var he=[`weapon`,`armor`,`accessory`];function j(e){return e.party.filter(e=>e!==null).map(t=>M(e,t))}function M(e,t){let n=e.roster.find(e=>e.id===t);if(!n)throw Error(`no member ${t}`);return n}function ge(e,t){return e.party.indexOf(t)<3?0:1}function _e(){return{autoFloor:!0,autoWalls:!1,battleSpeed:1,textSpeed:1,sound:!0}}function N(e,t,n){if(e===void 0)return 0;if(typeof e==`number`)return e;if(n<=1)return e[1];let r=Math.min(1,Math.max(0,(t-1)/(n-1)));return e[0]+(e[1]-e[0])*r}function et(e,t,n){return N(t,n,e.maxLevel)}function tt(){return Object.fromEntries(de.map(e=>[e,0]))}function nt(e,t){let n=[];for(let[r,i]of Object.entries(t.skills)){let t=e.skills[r];if(!(!t||i<=0||!t.passives))for(let e of t.passives)n.push({skill:t,level:i,passive:e})}return n}function P(e,t,n,r){let i=0;for(let{skill:a,level:o,passive:s}of e){if(s.kind!==t)continue;let e=s;(!r||r(e))&&(i+=et(a,e[n],o))}return i}function rt(e,t,n){let r=e.classes[t],i={};for(let e of ue)i[e]=Math.floor(r.base[e]+r.growth[e]*(n-1));return i}function F(e,t){let n=rt(e,t.classId,t.level),r=nt(e,t),i=tt(),a=0,o=0,s=0,c=0,l=`bash`,u=null,d=!1;for(let r of he){let f=t.equip[r];if(!f)continue;let p=e.items[f];a+=p.atk??0,o+=p.matk??0,s+=p.def??0,c+=p.mdef??0;for(let e of ue)n[e]+=p.stats?.[e]??0;for(let[e,t]of Object.entries(p.mods??{}))i[e]+=t;r===`weapon`&&(l=p.element??`cut`,u=p.weapon??null,d=p.ranged??!1)}for(let e of ue){let t=P(r,`stat`,`pct`,t=>t.stat===e);n[e]=Math.floor(n[e]*(1+t/100))}for(let{skill:e,level:t,passive:n}of r)n.kind===`mod`&&(i[n.mod]+=et(e,n.amount,t));return{...n,patk:n.str+a,matk:n.tec+o,pdef:n.vit+s,mdef:n.wis+c,mods:i,weaponElement:l,weaponType:u,ranged:d}}function it(e,t){let{enemyCurve:n,enemyCurveGrowth:r}=e.balance,i={};for(let a of ue){let o=(n[a]+r[a]*(t.level-1))*at(e,t.level,a);i[a]=Math.max(1,Math.round(o*(t.stats?.[a]??1)))}return{...i,patk:i.str,matk:i.tec,pdef:i.vit,mdef:i.wis,mods:tt(),weaponElement:`cut`,weaponType:null,ranged:!0}}function at(e,t,n){let r=e.balance.enemyLateRamp;return r?1+Math.max(0,t-r.fromLevel)*(r.pctPerLevel[n]??0)/100:1}function ot(e,t){let{expCurveBase:n,expCurveExponent:r}=e.balance;return Math.round(n*t**+r)}function st(e,t){return function(e,t){return e.balance.skillPointsAtLevel1+(t-1)}(e,t.level)-function(e){return Object.values(e.skills).reduce((e,t)=>e+t,0)}(t)}function I(e,t){return F(e,t).hp}function L(e,t){return F(e,t).tp}function ct(e,t,n,r,i){let a=t.classes[r],o={id:`m${e.nextId++}`,name:n.trim().slice(0,12)||`???`,classId:r,portrait:i,level:1,exp:0,hp:1,tp:1,skills:{},equip:{}};for(let e of a.startingGear){let n=ft(t.items[e]);n&&(o.equip[n]=e)}return o.hp=I(t,o),o.tp=L(t,o),o}function lt(e){return e.classOrder.flatMap(t=>e.classes[t].portraits)}function ut(e,t,n,r){let i=n?.trim().slice(0,12);return n!==void 0&&!i||r!==void 0&&!lt(e).includes(r)?!1:(i&&(t.name=i),r&&(t.portrait=r),!0)}function dt(e,t,n){let r=t.classes[n].unlockFlag;return!r||!!e.flags[r]}function ft(e){return e.type===`weapon`?`weapon`:e.type===`armor`?`armor`:e.type===`accessory`?`accessory`:null}function pt(e,t,n){let r=e.classes[t.classId];return n.type===`weapon`?!!n.weapon&&r.weapons.includes(n.weapon):n.type===`armor`?!!n.armor&&r.armor.includes(n.armor):n.type===`accessory`}function mt(e,t,n){let r=e.skills[n];if(e.skillClass[n]!==t.classId)return`wrongClass`;if((t.skills[n]??0)>=r.maxLevel)return`maxed`;if(st(e,t)<=0)return`noPoints`;for(let e of r.requires??[])if((t.skills[e.skill]??0)<e.level)return`requirements`;return null}function ht(e,t,n){if(mt(e,t,n)!==null)return!1;let r=I(e,t),i=L(e,t);return t.skills[n]=(t.skills[n]??0)+1,t.hp+=I(e,t)-r,t.tp+=L(e,t)-i,_t(e,t),!0}function gt(e,t){let n=e.balance.respecLevelLoss;t.skills={},t.level>n+1&&(t.level-=n),t.exp=0,_t(e,t)}function _t(e,t){t.hp=Math.max(0,Math.min(t.hp,I(e,t))),t.tp=Math.max(0,Math.min(t.tp,L(e,t)))}function en(e,t){t.hp=I(e,t),t.tp=L(e,t)}function tn(e,t,n){let r=e.balance.levelCap,i=0;for(t.exp+=n;t.level<r&&t.exp>=ot(e,t.level);){let n=I(e,t),r=L(e,t);t.exp-=ot(e,t.level),t.level++,i++,t.hp>0&&(t.hp+=I(e,t)-n),t.tp+=L(e,t)-r}return t.level>=r&&(t.exp=0),i}function nn(e,t,n,r,i){if(r){let a=e.items[r];if(!a||ft(a)!==i||!pt(e,n,a)||(t.inventory[r]??0)<=0)return!1}let a=n.equip[i];return a&&rn(t,a,1),r?(an(t,r,1),n.equip[i]=r):delete n.equip[i],_t(e,n),!0}function rn(e,t,n){e.inventory[t]=(e.inventory[t]??0)+n}function an(e,t,n){let r=e.inventory[t]??0;return r<n?!1:(r===n?delete e.inventory[t]:e.inventory[t]=r-n,!0)}function on(e,t,n){let r=e.bestiary[t]??={kills:0,drops:[]};r.kills++;for(let e of n)r.drops.includes(e)||r.drops.push(e)}var sn=4,cn=4,ln=.5;function un(e,t,n,r){return{uid:e,side:t,ref:n,slot:r,hp:0,maxHp:0,tp:0,maxTp:0,ailment:null,binds:{},buffs:[],provoke:0,guardPct:0,cover:0,walls:[],link:null,stance:null,counterStance:null,regen:null,defending:!1}}function dn(e){return`p:${e}`}function fn(e,t){return e.content.enemies[t.ref]}function pn(e,t){return M(e.state,t.ref)}function mn(e,t){let n=e.stats.get(t.uid);return n||(n=t.side===`party`?F(e.content,pn(e,t)):it(e.content,fn(e,t)),e.stats.set(t.uid,n)),n}function hn(e,t){if(t.side!==`party`)return[];let n=e.passives.get(t.uid);return n||(n=nt(e.content,pn(e,t)),e.passives.set(t.uid,n)),n}function R(e){return e.hp>0&&e.ailment?.id!==`petrify`}function gn(e,t){return e.combat.units.filter(e=>e.side===t&&R(e))}function _n(e){return e===`party`?`enemy`:`party`}function er(e){return+(e.side===`party`&&e.slot>=3)}function z(e,t,n){let r=mn(e,t).mods[n]??0;for(let e of t.buffs)e.mod===n&&(r+=e.amount);if(t.stance){let e=tr[t.stance.id];r+=e?.[n]??0}return r}var tr={upper:{patk:30,crit:15,pdef:-15},clear:{acc:25,crit:25},guard:{pdef:25,mdef:25}};function nr(e,t){let n=mn(e,t).agi*(1+z(e,t,`agi`)/100);return t.binds.leg&&(n*=.5),Math.max(1,n)}function rr(e,t,n,r){let i=t.skills[r],a=M(e,n),o=a.skills[r]??0,s=F(t,a).mods;return Math.max(0,Math.round(N(i.tp,o,i.maxLevel)*(1+s.tpCost/100)))}function ir(e,t,n,r){let i=e.combat,a=t.skills[r],o=M(e,n),s=i?.units.find(e=>e.uid===dn(n));return a.weapons&&!a.weapons.includes(F(t,o).weaponType??``)?`weapon`:s&&a.part&&a.part!==`none`&&s.binds[a.part]?`bound`:s&&a.stance&&s.stance?.id!==a.stance?`stance`:(s?s.tp:o.tp)<rr(e,t,n,r)?`tp`:null}function ar(e){if(e.side!==`party`||!R(e))return!1;let t=e.ailment?.id;return t!==`sleep`&&t!==`stun`&&t!==`panic`}function or(e){let t=e.combat;return!t||t.ambush&&t.turn===1?[]:t.units.filter(ar)}function sr(e,t,n){e.combat&&(e.combat.commands[t]=n)}function cr(e,t){let n=fn(e,t),r=t.hp/t.maxHp*100,i=e.combat.turn,a=n.actions.filter(n=>{if(n.hpBelow!==void 0&&r>=n.hpBelow||n.every&&i%n.every!==(n.offset??0)%n.every)return!1;let a=e.content.enemySkills[n.skill];return!(a.part&&a.part!==`none`&&t.binds[a.part])});if(a.length===0)return{kind:`defend`};let o=me(e.rng,a),s=e.content.enemySkills[o.skill];return{kind:`skill`,skill:o.skill,target:function(e,t,n){if(n===`ally`||n===`allyRow`)return gn(e,t.side).slice().sort((e,t)=>e.hp/e.maxHp-t.hp/t.maxHp)[0]?.uid??t.uid;let r=gn(e,_n(t.side));if(r.length===0)return t.uid;let i=r.find(e=>e.provoke>0);if(i&&(n===`one`||n===`spread`))return i.uid;let a=r.map(e=>({uid:e.uid,weight:er(e)===0?2:1}));return me(e.rng,a).uid}(e,t,s.target)}}function lr(e,t){if(t.ailment?.id===`panic`){let n=e.combat.units.filter(e=>R(e)&&e.uid!==t.uid);return{kind:`attack`,target:n[pe(e.rng,0,n.length-1)]?.uid??t.uid}}return e.combat.commands[t.ref]??{kind:`defend`}}function ur(e,t){if(t.kind===`defend`)return{priority:!0,speed:1};if(t.kind===`item`)return{priority:!1,speed:1.2};if(t.kind!==`skill`)return{priority:!1,speed:1};let n=e.content.skills[t.skill]??e.content.enemySkills[t.skill];return{priority:!!n?.priority,speed:n?.speed??1}}function dr(e,t){let n=function(e,t){if(!e.combat)throw Error(`no combat`);return{state:e,content:t,combat:e.combat,rng:e.rng,events:[],stats:new Map,passives:new Map}}(e,t),{combat:r}=n;n.events.push({t:`turn`,turn:r.turn});let i=r.turn===1&&(r.preemptive||r.ambush),a=[];for(let e of r.units){if(!R(e)||i&&r.preemptive&&e.side===`enemy`||i&&r.ambush&&e.side===`party`)continue;let t=e.side===`party`?lr(n,e):cr(n,e),{priority:o,speed:s}=ur(n,t);a.push({unit:e,command:t,priority:o,speed:nr(n,e)*s*(.85+fe(n.rng)*.3)})}a.sort((e,t)=>Number(t.priority)-Number(e.priority)||t.speed-e.speed);for(let e of a){if(r.outcome)break;R(e.unit)&&(fr(n,e.unit,e.command),li(n))}return r.outcome||(function(e){for(let t of e.combat.units){if(t.defending=!1,t.guardPct=0,t.cover=0,t.walls=[],t.counterStance=null,t.link=null,!R(t)||t.ailment?.id===`poison`&&(ni(e,t,ci(e,t),`pure`,!1,!1,!1),!R(t)))continue;t.regen&&(ii(e,t,t.maxHp*t.regen.pct/100),--t.regen.turns<=0&&(t.regen=null));let n=hn(e,t),r=P(n,`regenHp`,`pct`);r>0&&t.hp<t.maxHp&&ii(e,t,t.maxHp*r/100);let i=P(n,`regenTp`,`amount`);i>0&&(t.tp=Math.min(t.maxTp,t.tp+Math.round(i))),t.ailment&&t.ailment.id!==`petrify`&&(t.ailment.turns--,t.ailment.turns<=0||t.ailment.id!==`stun`&&A(e.rng,10))&&oi(e,t);for(let n of k){let r=t.binds[n];r!==void 0&&(r<=1?(delete t.binds[n],e.events.push({t:`status`,target:t.uid,status:n,on:!1})):t.binds[n]=r-1)}t.buffs=t.buffs.filter(e=>--e.turns>0),t.provoke>0&&t.provoke--,t.stance&&--t.stance.turns<=0&&(t.stance=null)}}(n),li(n)),r.turn++,r.commands={},function(e){for(let t of e.combat.units){if(t.side!==`party`)continue;let n=pn(e,t);n.hp=t.ailment?.id===`petrify`?0:t.hp,n.tp=t.tp}}(n),r.outcome===`victory`&&function(e){let{combat:t,content:n,state:r}=e,i=t.units.filter(e=>e.side===`enemy`),a=t.units.filter(e=>e.side===`party`&&e.hp>0),o=i.reduce((t,n)=>t+function(e,t){let n=fn(e,t),r=function(e,t){let{enemyExpBase:n,enemyExpGrowth:r}=e.balance;return Math.round(n*t.level**+r*(t.exp??1))}(e.content,n),i=(e.state.bestiary[t.ref]?.kills??0)>0;return n.kind===`foe`&&i?Math.round(r*e.content.balance.foeRepeatExp):r}(e,n),0),s=[],c={},l=Math.max(0,...a.map(t=>P(hn(e,t),`dropBonus`,`pct`)));for(let t of a){let r=pn(e,t),i=P(hn(e,t),`expBonus`,`pct`);tn(n,r,Math.round(o/Math.max(1,a.length)*(1+i/100)))>0&&s.push(r.id);let c=P(hn(e,t),`afterBattleHeal`,`pct`);if(c>0)for(let t of a){let n=pn(e,t);n.hp=Math.min(t.maxHp,n.hp+Math.round(t.maxHp*c/100))}}for(let t of i){let n=[];for(let i of fn(e,t).drops??[])(!i.when||ui(i.when,t.fell))&&A(e.rng,i.chance*(1+l/100))&&(c[i.item]=(c[i.item]??0)+1,rn(r,i.item,1),n.push(i.item));on(r,t.ref,n)}t.rewards={exp:o,drops:c,levelUps:s}}(n),n.events}function fr(e,t,n){if(function(e,t){let n=t.ailment?.id;return n===`sleep`||n===`stun`||n===`petrify`?(e.events.push({t:`skip`,actor:t.uid,reason:n}),!1):n===`paralyze`&&A(e.rng,50)?(e.events.push({t:`skip`,actor:t.uid,reason:`paralyze`}),!1):!0}(e,t))switch(n.kind){case`defend`:t.defending=!0,e.events.push({t:`act`,actor:t.uid,kind:`defend`});return;case`escape`:gr(e,t);return;case`attack`:e.events.push({t:`act`,actor:t.uid,kind:`attack`}),ei(e,t,`one`,n.target,[{kind:`damage`,power:100,element:`weapon`}],1,1,!1);return;case`item`:hr(e,t,n.item,n.target);return;case`skill`:t.side===`party`?pr(e,t,n.skill,n.target):mr(e,t,n.skill,n.target)}}function pr(e,t,n,r){let i=e.content.skills[n],a=function(e,t,n){return t.side===`party`?M(e,t.ref).skills[n]??0:1}(e.state,t,n),o=ir(e.state,e.content,t.ref,n);o===`bound`?e.events.push({t:`skip`,actor:t.uid,reason:`bound`}):o===`tp`?e.events.push({t:`skip`,actor:t.uid,reason:`noTp`}):o?(e.events.push({t:`act`,actor:t.uid,kind:`attack`}),ei(e,t,`one`,r,[{kind:`damage`,power:100,element:`weapon`}],1,1,!1)):(t.tp-=function(e,t,n,r){let i=N(n.tp,r,n.maxLevel);return Math.max(0,Math.round(i*(1+z(e,t,`tpCost`)/100)))}(e,t,i,a),e.events.push({t:`act`,actor:t.uid,kind:`skill`,id:n}),ei(e,t,i.target??`one`,r,i.effects??[],a,i.maxLevel,!1))}function mr(e,t,n,r){let i=e.content.enemySkills[n];e.events.push({t:`act`,actor:t.uid,kind:n===`attack`?`attack`:`skill`,id:n}),ei(e,t,i.target,r,i.effects,1,1,!1)}function hr(e,t,n,r){let i=e.content.items[n];!i?.use||!an(e.state,n,1)?e.events.push({t:`skip`,actor:t.uid,reason:`nothing`}):(e.events.push({t:`act`,actor:t.uid,kind:`item`,id:n}),ei(e,t,i.use.target,r,i.use.effects,1,1,!0))}function gr(e,t){e.events.push({t:`act`,actor:t.uid,kind:`escape`});let{combat:n}=e;if(!n.canEscape||t.binds.leg){e.events.push({t:`escape`,success:!1});return}let r=gn(e,`party`),i=gn(e,`enemy`),a=t=>t.reduce((t,n)=>t+nr(e,n),0)/Math.max(1,t.length),o=Math.max(0,...r.map(t=>P(hn(e,t),`escape`,`pct`))),s=45+(a(r)-a(i))*1.5+o,c=A(e.rng,Math.min(100,Math.max(10,s)));e.events.push({t:`escape`,success:c}),c&&(n.outcome=`escaped`)}function _r(e,t,n,r){let i=gn(e,_n(t.side)),a=gn(e,t.side),o=e=>e.find(e=>e.uid===r),s=t=>t.length?[t[pe(e.rng,0,t.length-1)]]:[];switch(n){case`one`:case`random`:{let e=o(i);return e?[e]:s(i)}case`spread`:{let e=o(i)??s(i)[0];if(!e)return[];let t=i.filter(t=>er(t)===er(e)).sort((e,t)=>e.slot-t.slot),n=t.indexOf(e);return[e,t[n-1],t[n+1]].filter(e=>!!e)}case`row`:{let e=o(i)??s(i)[0];return e?i.filter(t=>er(t)===er(e)):[]}case`all`:return i;case`ally`:return[o(a)??t];case`allyRow`:{let e=o(a)??t;return a.filter(t=>er(t)===er(e))}case`allyAll`:return a;case`self`:return[t];case`allyDead`:{let n=e.combat.units.find(e=>e.uid===r&&e.side===t.side&&e.hp<=0);return n?[n]:[]}}}function ei(e,t,n,r,i,a,o,s){let c=e=>N(e,a,o),l=_r(e,t,n,r),u=l[0],d=!1;for(let r of i)if(r.kind===`damage`){let i=Math.max(1,Math.round(c(r.hits)||1));for(let a=0;a<i;a++){let i=n===`random`?_r(e,t,`random`,``):l;for(let a of i)R(a)&&ti(e,t,a,r,c,n===`spread`&&a!==u?r.splash??.5:1)&&(d=!0)}}else for(let n of l)r.kind!==`revive`&&n.hp<=0||(r.kind!==`inflict`||!i.some(e=>e.kind===`damage`)||d)&&si(e,t,n,r,c,s);d&&t.side===`party`&&u&&function(e,t,n){for(let r of gn(e,`party`)){if(r===t||!R(n))continue;if(r.link&&r.link.remaining>0&&A(e.rng,r.link.chance)){r.link.remaining--,e.events.push({t:`act`,actor:r.uid,kind:`link`});let t=r.link.element===`weapon`?mn(e,r).weaponElement:r.link.element;ti(e,r,n,{kind:`damage`,power:r.link.power,element:t,ranged:!0},e=>N(e,1,1),1)}if(!R(n))return;if(!(n.ailment||k.some(e=>n.binds[e])))continue;let i=hn(e,r),a=P(i,`chase`,`chance`);a>0&&A(e.rng,a)&&(e.events.push({t:`act`,actor:r.uid,kind:`chase`}),ti(e,r,n,{kind:`damage`,power:P(i,`chase`,`power`),element:`weapon`,ranged:!0},e=>N(e,1,1),1))}}(e,t,u)}function ti(e,t,n,r,i,a){let{combat:o,rng:s}=e;if(n.side===`party`&&t.side===`enemy`){let t=o.units.find(e=>e.side===`party`&&e!==n&&R(e)&&e.cover>0);t&&n.hp<n.maxHp*.5&&A(s,t.cover)&&(e.events.push({t:`cover`,target:n.uid,by:t.uid}),n=t)}let c=mn(e,t),l=mn(e,n),u=r.stat===`tec`,d=!r.element||r.element===`weapon`?r.stat===`tec`?`pure`:c.weaponElement:r.element;if(o.units.some(e=>e.side===n.side&&e.walls.includes(d)))return e.events.push({t:`nullify`,target:n.uid,element:d}),!1;if(n.ailment?.id!==`sleep`&&n.ailment?.id!==`paralyze`&&n.ailment?.id!==`stun`){let a=(r.acc===void 0?u?100:97:i(r.acc))+z(e,t,`acc`);if(a-=n.binds.leg?0:z(e,n,`eva`),a+=(nr(e,t)-nr(e,n))/4,t.ailment?.id===`blind`&&(a-=40),!A(s,Math.min(100,Math.max(5,a))))return e.events.push({t:`miss`,target:n.uid}),!1}let f=u?c.matk:c.patk;f*=1+z(e,t,u?`matk`:`patk`)/100,!u&&t.binds.arm&&(f*=.7),u&&t.binds.head&&(f*=.7);let p=(u?l.mdef:l.pdef)*(n.ailment?.id===`petrify`?10:1),m=i(r.power),h=k.filter(e=>n.binds[e]).length;m*=1+i(r.vsBound)*h/100,n.ailment&&(m*=1+i(r.vsAilment)/100),r.desperation&&(m*=1+i(r.desperation)*(1-t.hp/t.maxHp)/100);let g=f*f/(f+Math.max(1,p))*(m/100)*a,_=function(e,t,n){return n===`pure`?1:t.side===`enemy`?fn(e,t).res?.[n]??1:Math.max(0,1-z(e,t,`res.${n}`)/100)}(e,n,d);g*=_,g*=1+z(e,t,`dmg.${d}`)/100,g*=Math.max(.1,1-z(e,n,u?`mdef`:`pdef`)/100);let v=!u&&!r.ranged&&!c.ranged;v&&t.side===`party`&&er(t)===1&&(g*=ln),v&&n.side===`party`&&er(n)===1&&(g*=ln);let y=!1;u||A(s,3+i(r.crit)+z(e,t,`crit`)+(c.luc-l.luc)/5)&&(y=!0,g*=1.5),n.ailment?.id===`sleep`&&(g*=1.5),n.defending&&(g*=.5),g*=1-n.guardPct/100,g*=.92+fe(s)*.16;let b=Math.max(_===0?0:1,Math.round(g));return _===0?(e.events.push({t:`nullify`,target:n.uid,element:d}),!1):(ni(e,n,b,d,y,_>1,_<1),n.ailment?.id===`sleep`&&oi(e,n),r.drain&&R(t)&&ii(e,t,Math.round(b*r.drain)),t.ailment?.id===`curse`&&R(t)&&ni(e,t,Math.max(1,Math.round(b*.5)),`pure`,!1,!1,!1),!u&&R(n)&&R(t)&&n.side!==t.side&&function(e,t,n){let r=hn(e,t),i=P(r,`counter`,`chance`),a=P(r,`counter`,`power`);t.counterStance&&(i=Math.max(i,t.counterStance.chance),a=Math.max(a,t.counterStance.power)),i<=0||!A(e.rng,i)||(e.events.push({t:`act`,actor:t.uid,kind:`counter`}),ti(e,t,n,{kind:`damage`,power:a,element:`weapon`},e=>N(e,1,1),1))}(e,n,t),!0)}function ni(e,t,n,r,i,a,o){let s=t.hp>0;if(t.hp=Math.max(0,t.hp-n),e.events.push({t:`damage`,target:t.uid,amount:n,element:r,crit:i,weak:a,resist:o}),s&&t.hp===0){let n=P(hn(e,t),`endure`,`chance`);if(n>0&&A(e.rng,n)){t.hp=1,e.events.push({t:`endure`,target:t.uid});return}ri(e,t,r)}}function ri(e,t,n){t.fell={element:n,statuses:function(e){let t=k.filter(t=>e.binds[t]);return e.ailment?[e.ailment.id,...t]:t}(t),turn:e.combat.turn},t.hp=0,t.ailment=null,t.binds={},t.buffs=[],t.provoke=0,t.link=null,t.stance=null,t.regen=null,e.events.push({t:`death`,target:t.uid})}function ii(e,t,n){if(t.hp<=0)return;let r=t.hp;t.hp=Math.min(t.maxHp,t.hp+Math.max(0,Math.round(n))),e.events.push({t:`heal`,target:t.uid,amount:t.hp-r})}function ai(e,t,n,r,i,a){let o=(i+(mn(e,t).luc-mn(e,n).luc)/2)*function(e,t,n){if(t.side===`enemy`){let r=fn(e,t),i={boss:.35,foe:.7,elite:.85,normal:1}[r.kind];return r.statusRes?.[n]??i}let r=hn(e,t),i=k.includes(n),a=P(r,`resist`,`pct`,e=>e.status===n||e.status===(i?`binds`:`ailments`));return Math.max(0,1-a/100)}(e,n,r);A(e.rng,o)?k.includes(r)?(n.binds[r]=Math.round(a??cn),e.events.push({t:`status`,target:n.uid,status:r,on:!0})):r===`death`?(e.events.push({t:`status`,target:n.uid,status:r,on:!0}),ri(e,n,null)):(n.ailment={id:r,turns:Math.round(a??(r===`stun`?1:sn))},e.events.push({t:`status`,target:n.uid,status:r,on:!0})):e.events.push({t:`resisted`,target:n.uid,status:r})}function oi(e,t){t.ailment&&=(e.events.push({t:`status`,target:t.uid,status:t.ailment.id,on:!1}),null)}function si(e,t,n,r,i,a){switch(r.kind){case`heal`:{let o=i(r.power);ii(e,n,a?o:o*(1+mn(e,t).matk/60)*(1+z(e,t,`heal`)/100));return}case`revive`:if(n.hp>0)return;n.hp=Math.max(1,Math.round(n.maxHp*i(r.pct)/100)),e.events.push({t:`revive`,target:n.uid,amount:n.hp});return;case`restoreTp`:{let t=n.tp;n.tp=Math.min(n.maxTp,n.tp+Math.round(i(r.amount))),e.events.push({t:`tp`,target:n.uid,amount:n.tp-t});return}case`buff`:{let t=i(r.amount),a=Math.round(i(r.turns)),o=n.buffs.find(e=>e.mod===r.mod&&Math.sign(e.amount)===Math.sign(t));o?(o.amount=t>0?Math.max(o.amount,t):Math.min(o.amount,t),o.turns=Math.max(o.turns,a)):n.buffs.push({mod:r.mod,amount:t,turns:a}),e.events.push({t:`buff`,target:n.uid,mod:r.mod,amount:t});return}case`inflict`:ai(e,t,n,r.status,i(r.chance),r.turns===void 0?void 0:i(r.turns));return;case`cure`:{let t=new Set(r.statuses),i=t.has(`ailments`);n.ailment&&(i||t.has(n.ailment.id))&&oi(e,n);for(let r of k)n.binds[r]&&(t.has(`binds`)||t.has(r))&&(delete n.binds[r],e.events.push({t:`status`,target:n.uid,status:r,on:!1}));return}case`provoke`:n.provoke=Math.round(i(r.turns)),e.events.push({t:`state`,target:n.uid,key:`provoke`});return;case`cover`:n.cover=i(r.chance),e.events.push({t:`state`,target:n.uid,key:`cover`});return;case`guard`:n.guardPct=Math.max(n.guardPct,i(r.pct)),e.events.push({t:`state`,target:n.uid,key:`guard`});return;case`elementWall`:n.walls.includes(r.element)||n.walls.push(r.element),e.events.push({t:`state`,target:n.uid,key:`wall`});return;case`link`:n.link={element:r.element,power:i(r.power),chance:i(r.chance),remaining:Math.round(i(r.max)||99)},e.events.push({t:`state`,target:n.uid,key:`link`});return;case`stance`:n.stance={id:r.stance,turns:Math.round(i(r.turns))},e.events.push({t:`state`,target:n.uid,key:`stance`});return;case`counterStance`:n.counterStance={chance:i(r.chance),power:i(r.power)},e.events.push({t:`state`,target:n.uid,key:`counter`});return;case`regen`:n.regen={pct:i(r.pct),turns:Math.round(i(r.turns))},e.events.push({t:`state`,target:n.uid,key:`regen`});return;case`escape`:e.combat.canEscape?(e.events.push({t:`escape`,success:!0}),e.combat.outcome=`escaped`):e.events.push({t:`escape`,success:!1})}}function ci(e,t){if(t.side===`party`)return Math.max(1,Math.round(t.maxHp*.1));let n=fn(e,t);return Math.max(1,Math.round(Math.min(t.maxHp*.06,30+n.level*10)))}function li(e){let{combat:t}=e;t.outcome?e.events.some(e=>e.t===`outcome`)||e.events.push({t:`outcome`,outcome:t.outcome}):(gn(e,`enemy`).length===0?t.outcome=`victory`:gn(e,`party`).length===0&&(t.outcome=`defeat`),t.outcome&&e.events.push({t:`outcome`,outcome:t.outcome}))}function ui(e,t){return t?`element`in e?t.element===e.element:`status`in e?t.statuses.includes(e.status):t.turn<=e.withinTurn:!1}function di(e){return e.units.filter(e=>e.side===`enemy`)}function fi(e){return e.units.filter(e=>e.side===`party`)}function pi(e,t){return e.units.find(e=>e.uid===t)}[...e,...k];var B={none:0,wall:1,door:2,oneWayNW:3,oneWaySE:4,locked:5,secret:6};function mi(e,t,n,r){switch(r){case 0:return{axis:`h`,index:n*e.width+t};case 2:return{axis:`h`,index:(n+1)*e.width+t};case 3:return{axis:`v`,index:n*(e.width+1)+t};default:return{axis:`v`,index:n*(e.width+1)+t+1}}}function hi(e,t){return t.axis===`h`?e.hEdges[t.index]:e.vEdges[t.index]}function gi(e,t,n){t.axis===`h`?e.hEdges[t.index]=n:e.vEdges[t.index]=n}function _i(e,t,n,r){e.cells[n*e.width+t]=r}function ea(e,t,n,r){let i=n*e.width+t;r?e.icons[i]=r:delete e.icons[i]}function ta(e){return{width:e.width,height:e.height,cells:e.cells.slice(),hEdges:e.hEdges.slice(),vEdges:e.vEdges.slice(),icons:{...e.icons}}}function na(e,t,n,r,a){let s=i(e,t,n,r),c=a.includes(o(e,t,n,r));return s.kind===`wall`?B.wall:s.kind===`door`?B.door:s.kind===`secret`?c?B.secret:B.wall:s.kind===`locked`?c?B.door:B.locked:s.kind===`oneway`?s.passDir===0||s.passDir===3?B.oneWayNW:B.oneWaySE:B.none}function ra(e,t){return e===B.none?t!==B.none:t===B.secret?e===B.wall:t===B.door&&e===B.locked}function ia(e,t,n,r,i,a=[]){let o=!1,s=Q(t,n,r);if(i.autoFloor&&e.cells[s]===0&&(e.cells[s]=1,o=!0),i.autoWalls)for(let i of[0,1,2,3]){let s=mi(e,n,r,i),c=na(t,n,r,i,a);ra(hi(e,s),c)&&(gi(e,s,c),o=!0)}return o}function V(e,t,n){let r=e.floorProgress[n];if(!r){let i=t.floors[n];r={chests:[],events:[],foesDefeated:{},gathered:{},opened:[],visited:`0`.repeat(i.width*i.height)},e.floorProgress[n]=r}return r}function aa(e,t){let n=e.cells.indexOf(t);return n===-1?null:{x:n%e.width,y:Math.floor(n/e.width)}}function oa(e,t,n,r){let i=t.floors[n],a=V(e,t,n),{x:o,y:s,dir:c}=i.start;if(r===`fromBelow`){let e=aa(i,`downstairs`);e&&({x:o,y:s}=e)}else if(r===`pole`){let e=aa(i,`pole`);e&&({x:o,y:s}=e)}e.dungeon={floor:n,x:o,y:s,dir:c,danger:0,foes:function(e,t,n){return t.foes.filter(t=>!function(e,t,n){let r=e.foesDefeated[t.id];return r!==void 0&&n-r<3}(n,t,e.day)).map(e=>({id:e.id,enemy:e.enemy,x:e.x,y:e.y,dir:e.dir,patrolIndex:0,patrolStep:1}))}(e,i,a)},e.mode=`dungeon`,e.deepest=Math.max(e.deepest,n),e.maps[n]??=function(e,t){return{width:e,height:t,cells:Array(e*t).fill(0),hEdges:Array(e*(t+1)).fill(0),vEdges:Array((e+1)*t).fill(0),icons:{}}}(i.width,i.height),ca(e,t);let l=[{t:`floor`,floor:n}],u=t.triggers.find(t=>t.on===`enterFloor`&&t.floor===n&&sa(e,t.ifFlags,t.ifNotFlags));return u&&l.push({t:`scene`,id:u.scene}),l}function sa(e,t,n){return(t??[]).every(t=>e.flags[t])&&!(n??[]).some(t=>e.flags[t])}function ca(e,t){let n=e.dungeon,r=t.floors[n.floor],i=V(e,t,n.floor),a=Q(r,n.x,n.y);i.visited[a]!==`1`&&(i.visited=i.visited.slice(0,a)+`1`+i.visited.slice(a+1)),ia(e.maps[n.floor],r,n.x,n.y,e.settings,i.opened)}function la(e,t,n,r,i){return e.opened.includes(o(t,n,r,i))}function ua(e,t,n,r,o){let s=i(t,n,r,o);if(s.kind===`secret`)return a(t,n,r,o)&&la(e,t,n,r,o);if(s.kind===`locked`){let i=t.cells[Q(t,n+O[o],r+cl[o])];return a(t,n,r,o)||la(e,t,n,r,o)&&i!==void 0&&i!==`void`}return a(t,n,r,o)}function da(e,t){let n=e.dungeon,r=t.floors[n.floor];return i(r,n.x,n.y,n.dir).kind===`secret`&&!la(V(e,t,n.floor),r,n.x,n.y,n.dir)}function fa(e,t){if(!da(e,t))return[];let n=e.dungeon,r=t.floors[n.floor],i=V(e,t,n.floor);return i.opened.push(o(r,n.x,n.y,n.dir)),ia(e.maps[n.floor],r,n.x,n.y,e.settings,i.opened),[{t:`revealed`,kind:`secret`},{t:`message`,key:`msg.dungeon.secretFound`}]}function pa(e,t,n){return t.facing!==void 0&&t.facing!==n||t.ifFlag&&!e.flags[t.ifFlag]?!1:!(t.ifNotFlag&&e.flags[t.ifNotFlag])}function ma(e,t){let n=e.dungeon;return n.dir=t===`left`?s(n.dir):t===`right`?c(n.dir):l(n.dir),[{t:`turned`}]}function ha(e,t,n){let r=e.dungeon,a=t.floors[r.floor],u=function(e,t){switch(t){case`forward`:return e.dir;case`back`:return l(e.dir);case`strafeLeft`:return s(e.dir);case`strafeRight`:return c(e.dir)}}(r,n),d=V(e,t,r.floor),f=i(a,r.x,r.y,u);if(!ua(d,a,r.x,r.y,u))return f.kind===`locked`?[{t:`blocked`},{t:`message`,key:`msg.dungeon.barred`}]:[{t:`blocked`}];let p=[];f.kind===`locked`&&!la(d,a,r.x,r.y,u)&&(d.opened.push(o(a,r.x,r.y,u)),p.push({t:`revealed`,kind:`locked`},{t:`message`,key:`msg.dungeon.unbarred`})),f.kind!==`open`&&f.kind!==`oneway`&&p.push({t:`door`});let m=r.x,h=r.y;r.x+=O[u],r.y+=cl[u],e.stats.steps++,p.push({t:`moved`}),ca(e,t);let g=function(e,t,n){return e.foes.find(e=>e.x===t&&e.y===n)}(r,r.x,r.y);if(g)return[...p,...ga(g)];let{caught:_,alerted:v}=function(e,t,n,r){let i=e.dungeon,a=t.floors[i.floor],o=[];for(let t of i.foes){let s=a.foes.find(e=>e.id===t.id);io(a,i,t,s)&&o.push(t);let c=(t.alert??0)>0?to(a,{...i,foes:i.foes.filter(e=>e!==t)},t,i.x,i.y,ro):ao(e,a,i,t,s);if(c===null)continue;let l=t.x+O[c],u=t.y+cl[c],d=l===n&&u===r&&t.x===i.x&&t.y===i.y;if(t.dir=c,t.x=l,t.y=u,l===i.x&&u===i.y||d)return{caught:t,alerted:o}}return{caught:null,alerted:o}}(e,t,m,h);return _?[...p,...ga(_)]:(v.length&&p.push({t:`foeAlert`,foeIds:v.map(e=>e.id)},{t:`message`,key:`msg.dungeon.foeAlert`}),p.push(...function(e,t){let n=e.dungeon,r=t.floors[n.floor],i=Q(r,n.x,n.y),a=r.cells[i],o=V(e,t,n.floor),s=[];switch(a){case`hazard`:{let n=0;for(let r of j(e)){if(r.hp<=1)continue;let e=Math.max(1,Math.round(I(t,r)*.06));r.hp=Math.max(1,r.hp-e),n+=e}s.push({t:`hazard`,damage:n});break}case`event`:{let t=r.events[i],a=o.events.includes(i);t&&!(t.once&&a)&&pa(e,t,n.dir)&&(a||o.events.push(i),s.push({t:`scene`,id:t.scene}));break}case`boss`:!o.bossDefeated&&r.boss&&s.push(r.boss.scene?{t:`scene`,id:r.boss.scene}:{t:`encounter`,kind:`boss`});break;case`pole`:e.poles.includes(n.floor)||(e.poles.push(n.floor),e.poles.sort((e,t)=>e-t),s.push({t:`message`,key:`msg.dungeon.poleActivated`})),s.push({t:`feature`,feature:a});break;case`none`:case`void`:break;default:s.push({t:`feature`,feature:a})}return s}(e,t)),e.mode===`dungeon`&&!p.some(e=>e.t===`scene`||e.t===`encounter`)&&p.push(...function(e,t){let n=e.dungeon,r=t.floorDefs[n.floor],i=Math.max(0,...j(e).map(e=>P(nt(t,e),`encounter`,`pct`)));return n.danger+=r.dangerRate*(1-Math.min(80,i)/100)*(.5+fe(e.rng)),n.danger<100?[]:(n.danger=0,[{t:`encounter`,kind:`random`}])}(e,t)),p)}function ga(e){return[{t:`encounter`,kind:`foe`,foeId:e.id}]}function _a(e,t){let n=t.floorDefs[e.dungeon.floor];return me(e.rng,n.encounters).enemies.slice()}function eo(e,t,n,r){if(!a(e,n.x,n.y,r)||i(e,n.x,n.y,r).kind!==`open`)return!1;let o=n.x+O[r],s=n.y+cl[r],c=e.cells[Q(e,o,s)];return c===`upstairs`||c===`downstairs`||c===`pole`?!1:!t.foes.some(e=>e!==n&&e.x===o&&e.y===s)}function to(e,t,n,r,i,a){return no(e,t,n,r,i,a)?.dir??null}function no(e,t,n,r,i,a){let o=Q(e,n.x,n.y),s=Q(e,r,i),c=new Map([[o,0]]),l=new Map([[o,0]]),u=[o];for(;u.length;){let r=u.shift();if(r===s)return{dir:c.get(r),length:l.get(r)};if(l.get(r)>=a)continue;let i=r%e.width,d=Math.floor(r/e.width);for(let a of[0,1,2,3]){if(!eo(e,t,{...n,x:i,y:d},a))continue;let s=Q(e,i+O[a],d+cl[a]);c.has(s)||(c.set(s,r===o?a:c.get(r)),l.set(s,l.get(r)+1),u.push(s))}}return null}var ro=14;function io(e,t,n,r){let i=no(e,{...t,foes:t.foes.filter(e=>e!==n)},n,t.x,t.y,function(e){switch(e.movement.kind){case`chase`:return e.movement.range;case`patrol`:return 3;default:return 2}}(r)),a=(n.alert??0)>0;return i?n.alert=5:a&&--n.alert,!!i&&!a}function ao(e,t,n,r,i){if(i.movement.kind===`patrol`)return function(e,t,n,r){if(r.movement.kind!==`patrol`||r.movement.path.length===0)return null;let i=r.movement.path,[a,o]=i[n.patrolIndex];if(a===n.x&&o===n.y){if(i.length===1)return null;let e=n.patrolIndex+n.patrolStep;(e<0||e>=i.length)&&(n.patrolStep=n.patrolStep===1?-1:1,e=n.patrolIndex+n.patrolStep),n.patrolIndex=e,[a,o]=i[e]}return to(e,t,n,a,o,64)}(t,n,r,i);if(i.movement.kind===`wander`){let i=[0,1,2,3].filter(e=>eo(t,n,r,e));if(i.length&&A(e.rng,70))return function(e,t){return t[Math.floor(fe(e)*t.length)]}(e.rng,i)}return null}function oo(e,t){let n=e.dungeon,r=t.floors[n.floor];return r.cells[Q(r,n.x,n.y)]}function so(e,t){let n=e.dungeon,r=t.floors[n.floor],i=Q(r,n.x,n.y);if(r.cells[i]!==`chest`)return[];let a=V(e,t,n.floor);if(a.chests.includes(i))return[{t:`message`,key:`msg.dungeon.chestEmpty`}];a.chests.push(i);let o=r.chests[i]??{item:me(e.rng,t.floorDefs[n.floor].chests).item,count:1};return rn(e,o.item,o.count),[{t:`items`,items:{[o.item]:o.count}}]}function co(e,t){let n=e.dungeon,r=t.floors[n.floor];return V(e,t,n.floor).chests.includes(Q(r,n.x,n.y))}function lo(e,t){return e&&t-e.day<3?e.count:0}function uo(e,t,n){return lo(e,t)>=n.balance.gathersPerRestock}function fo(e,t){let n=e.dungeon,r=t.floors[n.floor],i=V(e,t,n.floor).gathered[Q(r,n.x,n.y)];return Math.max(0,t.balance.gathersPerRestock-lo(i,e.day))}function po(e,t){let n=e.dungeon,r=t.floors[n.floor],i=Q(r,n.x,n.y),a=r.cells[i];if(a!==`take`&&a!==`mine`&&a!==`chop`)return[];if(fo(e,t)<=0)return[{t:`message`,key:`msg.dungeon.gatherEmpty`}];let o=V(e,t,n.floor),s=o.gathered[i],c=lo(s,e.day);o.gathered[i]=c>0?{day:s.day,count:c+1}:{day:e.day,count:1};let l=t.floorDefs[n.floor].gather[a]??[];if(l.length===0)return[{t:`message`,key:`msg.dungeon.gatherEmpty`}];let u=Math.max(0,...j(e).map(e=>P(nt(t,e),`gather`,`bonus`))),d=1+Math.floor(u)+ +!!A(e.rng,u%1*100),f={};for(let t=0;t<d;t++){let t=me(e.rng,l).item;f[t]=(f[t]??0)+1,rn(e,t,1)}let p=[{t:`items`,items:f}];return A(e.rng,8)&&p.push({t:`encounter`,kind:`random`}),p}function mo(e,t){for(let n of j(e))n.hp>0&&en(t,n);return[{t:`heal`}]}function ho(e,t,n){let r=e.dungeon;r&&(r.foes=r.foes.filter(e=>e.id!==n),V(e,t,r.floor).foesDefeated[n]=e.day)}function go(e,t,n,r,i,a){let o=e=>N(e,i,a),s=I(e,n);if(r.kind===`heal`&&n.hp>0&&n.hp<s){let i=F(e,t),a=o(r.power)*(1+i.matk/60)*(1+i.mods.heal/100);return n.hp=Math.min(s,n.hp+Math.round(a)),!0}return r.kind===`revive`&&n.hp<=0?(n.hp=Math.max(1,Math.round(s*o(r.pct)/100)),!0):r.kind===`restoreTp`&&n.hp>0&&n.tp<L(e,n)&&(n.tp=Math.min(L(e,n),n.tp+Math.round(o(r.amount))),!0)}function _o(e,t,n,r,i){let a=M(e,n),o=t.skills[r],s=a.skills[r]??0;if(!o?.field||s<=0||a.hp<=0)return[{t:`error`,key:`msg.items.cannotUse`}];let c=rr(e,t,n,r);if(a.tp<c)return[{t:`error`,key:`msg.skills.noTp`}];let l=function(e,t,n,r){let i=j(e),a=r?i.find(e=>e.id===r):void 0;switch(t.target){case`ally`:return a&&a.hp>0?[a]:[];case`allyRow`:{let t=ge(e,(a??n).id);return i.filter(n=>n.hp>0&&ge(e,n.id)===t)}case`allyAll`:return i.filter(e=>e.hp>0);case`allyDead`:return a&&a.hp<=0?[a]:[];case`self`:return[n];default:return[]}}(e,o,a,i);if(l.length===0)return[{t:`error`,key:`msg.items.needTarget`}];let u=!1;for(let e of l)for(let n of o.effects??[])go(t,a,e,n,s,o.maxLevel)&&(u=!0);return u?(a.tp-=c,[{t:`heal`}]):[{t:`error`,key:`msg.items.noEffect`}]}var es=500;function ts(e,t){return e.scene?t.scenes[e.scene.id]?.lines[e.scene.index]??null:null}function ns(e,t,n){let r=ts(e,t);if(!r||!e.scene)return{events:[],exit:{kind:`return`}};if(r.op===`choice`){let i=r.options[n??0];if(!i)return{events:[],exit:null};if(!rs(e,t.scenes[e.scene.id],i.target))return{events:[],exit:{kind:`return`}}}else e.scene.index++;return is(e,t)}function rs(e,t,n){return n!==`END`&&(e.scene.index=t.labels[n],!0)}function is(e,t){let n=[],r=t.scenes[e.scene.id];for(let i=0;i<es;i++){let i=r.lines[e.scene.index];if(!i)return{events:n,exit:{kind:`return`}};if(i.op!==`cmd`)return{events:n,exit:null};let a=os(e,t,r,i,n);if(a)return{events:n,exit:a}}return{events:[...n,{t:`error`,key:`scene ${r.id} loops`}],exit:{kind:`return`}}}function as(e,t){for(let n of j(e))n.hp>0&&t(n)}function os(e,t,n,r,i){let a=e.scene,[o,s]=r.args,c=()=>(a.index++,null),l=t=>{let i=function(e){let t=e.indexOf(`->`);return t===-1?void 0:e[t+1]}(r.args);return t&&i?rs(e,n,i)?null:{kind:`return`}:c()};switch(r.name){case`bg`:return a.bg=o,c();case`show`:return a.shown=o,c();case`hide`:return a.shown=void 0,c();case`flag`:return e.flags[o]=!0,c();case`unflag`:return delete e.flags[o],c();case`if`:return l(!!e.flags[o]);case`ifnot`:return l(!e.flags[o]);case`ifitem`:return l((e.inventory[o]??0)>=Number(s??1));case`ifgold`:return l(e.gold>=Number(o));case`goto`:return rs(e,n,o)?null:{kind:`return`};case`end`:return{kind:`return`};case`give`:{let t=Number(s??1);return rn(e,o,t),i.push({t:`items`,items:{[o]:t}}),c()}case`take`:return an(e,o,Math.min(Number(s??1),e.inventory[o]??0)),c();case`gold`:return e.gold=Math.max(0,e.gold+Number(o)),i.push({t:`message`,key:Number(o)>=0?`msg.scene.goldGained`:`msg.scene.goldLost`,params:{amount:Math.abs(Number(o))}}),c();case`heal`:{let n=Number(o??100);return as(e,e=>{e.hp=Math.min(I(t,e),e.hp+Math.round(I(t,e)*n/100))}),i.push({t:`heal`}),c()}case`tp`:{let n=Number(o??100);return as(e,e=>{e.tp=Math.min(L(t,e),e.tp+Math.round(L(t,e)*n/100))}),c()}case`damage`:{let n=Number(o??10),r=0;return as(e,e=>{let i=Math.round(I(t,e)*n/100);e.hp=Math.max(1,e.hp-i),r+=i}),i.push({t:`hazard`,damage:r}),c()}case`exp`:return as(e,e=>tn(t,e,Number(o))),i.push({t:`message`,key:`msg.scene.expGained`,params:{amount:Number(o)}}),c();case`battle`:{let e=r.args.indexOf(`then`),t=e===-1?r.args:r.args.slice(0,e);return a.index++,{kind:`battle`,enemies:t,afterScene:e===-1?void 0:r.args[e+1]}}case`town`:return{kind:`town`};case`ending`:return{kind:`ending`};case`boss`:return a.index++,{kind:`boss`}}}function ss(e,t){let n=j(e);if(n.length===0)return 0;let r=n.reduce((e,t)=>e+t.level,0)/n.length,i=n.filter(e=>e.hp<=0).length,{innBaseCost:a,innCostPerLevel:o}=t.balance;return Math.round(n.length*(a+o*r)+i*(a*4+r*4))}function cs(e,t){let n=ss(e,t);if(e.gold<n)return!1;e.gold-=n;for(let n of e.roster)en(t,n);return e.day++,!0}function ls(e,t){return t.type===`material`||t.type===`key`?!1:!t.unlock||Object.entries(t.unlock).every(([t,n])=>(e.soldMaterials[t]??0)>=n)}function us(e,t){return t.itemOrder.map(e=>t.items[e]).filter(t=>ls(e,t))}function ds(e,t){return t.type===`material`?t.price:Math.floor(t.price*e.balance.sellRatio)}function fs(e,t,n,r){let i=t.items[n];if(!i||!ls(e,i)||r<=0)return!1;let a=i.price*r;return e.gold<a?!1:(e.gold-=a,rn(e,n,r),!0)}function ps(e,t,n,r){let i=t.items[n];return!i||i.type===`key`||r<=0||!an(e,n,r)?!1:(e.gold+=ds(t,i)*r,i.type===`material`&&(e.soldMaterials[n]=(e.soldMaterials[n]??0)+r),!0)}function ms(e,t,n){let r=e.roster.find(e=>e.id===n);if(!r)return!1;for(let n of he)nn(t,e,r,null,n);return e.roster=e.roster.filter(e=>e.id!==n),e.party=e.party.map(e=>e===n?null:e),!0}function hs(e,t,n){if(t<0||t>=6)return!1;let r=e.party.filter(e=>e!==null&&e!==n).length,i=n?e.party.indexOf(n):-1;return n&&i===-1&&e.party[t]===null&&r>=5?!1:(n&&i!==-1&&(e.party[i]=e.party[t]),e.party[t]=n,!0)}function gs(e){return Array.from(new Set([1,...e.poles])).sort((e,t)=>e-t)}function _s(e,t,n){return t.itemOrder.filter(t=>(e.inventory[t]??0)>0).map(n=>[t.items[n],e.inventory[n]]).filter(([e])=>n(e))}function ec(e){return j(e).some(e=>e.hp>0)}function tc(e,t,n){let r=e.quests[n.id];return r?.status===`done`?`done`:r?.status===`active`?rc(e,t,n)>=nc(n)?`ready`:`active`:function(e,t){let n=t.requires;return n?n.deepest!==void 0&&e.deepest<n.deepest||n.quests?.some(t=>e.quests[t]?.status!==`done`)?!1:sa(e,n.flags):!0}(e,n)?`available`:`locked`}function nc(e){let t=e.goal;switch(t.kind){case`hunt`:case`deliver`:return t.count;case`survey`:return t.pct;case`flag`:return 1}}function rc(e,t,n){let r=n.goal;switch(r.kind){case`hunt`:return Math.min(r.count,e.quests[n.id]?.count??0);case`deliver`:return Math.min(r.count,e.inventory[r.item]??0);case`survey`:return Math.min(r.pct,ic(e,t,r.floor));case`flag`:return+!!e.flags[r.flag]}}function ic(e,t,n){let r=t.floors[n],i=e.floorProgress[n]?.visited;if(!r||!i)return 0;let a=0,o=0;return r.cells.forEach((e,t)=>{e!==`void`&&(a++,i[t]===`1`&&o++)}),a===0?0:Math.floor(o/a*100)}function ac(e,t,n){let r=t.quests[n];return!r||tc(e,t,r)!==`available`?!1:(e.quests[n]={status:`active`,count:0},e.flags[`quest_${n}`]=!0,!0)}function oc(e,t,n){let r=t.quests[n];return!r||tc(e,t,r)!==`ready`?!1:(r.goal.kind===`deliver`&&an(e,r.goal.item,r.goal.count),function(e,t,n){let{gold:r,exp:i,items:a}=n.reward;if(r&&(e.gold+=r),i)for(let n of j(e))tn(t,n,i);for(let[t,n]of Object.entries(a??{}))rn(e,t,n)}(e,t,r),e.quests[n]={status:`done`,count:e.quests[n].count},e.flags[`quest_${n}_done`]=!0,!0)}function sc(e,t,n=Date.now()){return{version:2,rng:function(e){return{s:e>>>0}}(n),mode:`town`,guildName:t.trim().slice(0,16)||`Guild`,roster:[],party:[null,null,null,null,null,null],gold:e.start.gold,inventory:{...e.start.items},soldMaterials:{},flags:Object.fromEntries(e.start.flags.map(e=>[e,!0])),day:1,nextId:1,dungeon:null,combat:null,scene:null,maps:{},floorProgress:{},poles:[],deepest:0,bestiary:{},quests:{},settings:_e(),stats:{steps:0,battles:0,wipes:0,playSeconds:0}}}var cc=class{content;state;preCombatSnapshot=null;constructor(e,t){this.content=e,this.state=t}dispatch(e){let{content:t,state:n}=this;switch(e.type){case`newGame`:return this.state=sc(t,e.guildName,e.seed),this.fireTriggers(`newGame`);case`createMember`:{if(n.roster.length>=24)return[{t:`error`,key:`msg.guild.rosterFull`}];if(!t.classes[e.classId]||!dt(n,t,e.classId))return[{t:`error`,key:`msg.guild.classLocked`}];let r=ct(n,t,e.name,e.classId,e.portrait);if(n.roster.push(r),n.party.indexOf(null)!==-1&&n.party.filter(Boolean).length<t.balance.partySize){let i=(t.classes[e.classId].front?[0,1,2,3,4,5]:[3,4,5,0,1,2]).find(e=>n.party[e]===null);i!==void 0&&(n.party[i]=r.id)}return[]}case`dismissMember`:return ms(n,t,e.memberId),[];case`setPartySlot`:return hs(n,e.slot,e.memberId)?[]:[{t:`error`,key:`msg.guild.partyFull`}];case`learnSkill`:return ht(t,M(n,e.memberId),e.skillId)?[]:[{t:`error`,key:`msg.skills.cannotLearn`}];case`customizeMember`:return ut(t,M(n,e.memberId),e.name,e.portrait)?[]:[{t:`error`,key:`msg.guild.cannotCustomize`}];case`respec`:return gt(t,M(n,e.memberId)),[];case`equip`:return nn(t,n,M(n,e.memberId),e.itemId,e.slot)?[]:[{t:`error`,key:`msg.equip.cannot`}];case`buy`:return fs(n,t,e.itemId,e.count)?[]:[{t:`error`,key:`msg.shop.cannotBuy`}];case`sell`:{let r=new Set(us(n,t).map(e=>e.id));if(!ps(n,t,e.itemId,e.count))return[{t:`error`,key:`msg.shop.cannotSell`}];let i=us(n,t).filter(e=>!r.has(e.id)).map(e=>e.id);return i.length?[{t:`stocked`,items:i}]:[]}case`innRest`:return cs(n,t)?[{t:`heal`}]:[{t:`error`,key:`msg.inn.noGold`}];case`acceptQuest`:return n.mode===`town`?ac(n,t,e.questId)?[{t:`quest`,questId:e.questId,done:!1},...this.questScene(e.questId)]:[{t:`error`,key:`msg.quest.cannotAccept`}]:[];case`turnInQuest`:return n.mode===`town`?oc(n,t,e.questId)?[{t:`quest`,questId:e.questId,done:!0},...this.questScene(`${e.questId}_done`)]:[{t:`error`,key:`msg.quest.notReady`}]:[];case`enterLabyrinth`:return ec(n)?gs(n).includes(e.floor)?this.afterDungeonEvents(oa(n,t,e.floor,e.floor===1?`start`:`pole`)):[{t:`error`,key:`msg.town.noWarp`}]:[{t:`error`,key:`msg.town.noParty`}];case`move`:return n.mode===`dungeon`?this.afterDungeonEvents(ha(n,t,e.move)):[];case`turn`:return n.mode===`dungeon`?ma(n,e.side):[];case`interact`:return n.mode===`dungeon`?this.afterDungeonEvents(this.interact()):[];case`useItem`:return this.useFieldItem(e.itemId,e.memberId);case`useSkill`:return n.mode!==`dungeon`&&n.mode!==`town`?[]:_o(n,t,e.casterId,e.skillId,e.targetId);case`command`:return n.mode===`combat`&&sr(n,e.memberId,e.command),[];case`resolveTurn`:return n.mode!==`combat`||!n.combat||n.combat.outcome?[]:[{t:`combat`,events:dr(n,t)}];case`finishCombat`:return this.finishCombat();case`advanceScene`:return n.mode===`scene`?this.applySceneStep(ns(n,t,e.choice)):[];case`retreatToTown`:if(n.mode!==`gameover`)return[];n.gold=Math.floor(n.gold*.75);for(let e of n.roster)en(t,e);return n.day++,n.stats.wipes++,this.goToTown();case`continueAfterEnding`:return this.goToTown();case`setting`:return n.settings[e.key]=e.value,[];case`playTime`:return n.stats.playSeconds+=e.seconds,[]}}interact(){let{content:e,state:t}=this,n=t.dungeon;switch(oo(t,e)){case`upstairs`:return n.floor===1?this.goToTown():oa(t,e,n.floor-1,`fromBelow`);case`downstairs`:{let r=n.floor+1;return e.floors[r]?oa(t,e,r,`start`):[{t:`message`,key:`msg.dungeon.noFurther`}]}case`chest`:return co(t,e)?fa(t,e):so(t,e);case`take`:case`mine`:case`chop`:return po(t,e);case`spring`:return mo(t,e);case`pole`:return this.goToTown();default:return fa(t,e)}}questScene(e){let t=`quest_${e}`;return this.content.scenes[t]?this.startScene(t):[]}goToTown(){let{state:e}=this;return e.mode=`town`,e.dungeon=null,e.combat=null,e.scene=null,[{t:`town`},...this.fireTriggers(`enterTown`)]}fireTriggers(e,t){let n=this.content.triggers.find(n=>n.on===e&&sa(this.state,n.ifFlags,n.ifNotFlags)&&(!t||t(n)));return n?this.startScene(n.scene):[]}startScene(e){let t=function(e,t,n){return t.scenes[n]?(e.scene={id:n,index:0,returnMode:e.mode===`scene`?e.scene.returnMode:e.mode},e.mode=`scene`,is(e,t)):{events:[{t:`error`,key:`missing scene ${n}`}],exit:{kind:`return`}}}(this.state,this.content,e);return[{t:`scene`,id:e},...this.applySceneStep(t)]}applySceneStep(e){let t=[...e.events];if(!e.exit)return t;let{state:n}=this,r=n.scene;switch(e.exit.kind){case`return`:return n.mode=r.returnMode,n.scene=null,t;case`boss`:return n.mode=r.returnMode,n.scene=null,[...t,...this.startBoss()];case`town`:return n.scene=null,[...t,...this.goToTown()];case`ending`:return n.scene=null,n.mode=`ending`,[...t,{t:`ending`}];case`battle`:{n.mode=r.returnMode,n.scene=null;let i=e.exit.enemies.some(e=>this.content.enemies[e]?.kind===`boss`)?`boss`:`foe`;return[...t,...this.beginCombat(e.exit.enemies,{kind:i,afterScene:e.exit.afterScene})]}}}afterDungeonEvents(e){let{state:t,content:n}=this,r=[];for(let i of e)if(r.push(i),t.mode===`dungeon`){if(i.t===`scene`)r.pop(),r.push(...this.startScene(i.id));else if(i.t===`encounter`){if(i.kind===`random`)r.push(...this.beginCombat(_a(t,n),{kind:`random`}));else if(i.kind===`foe`&&i.foeId){let e=t.dungeon.foes.find(e=>e.id===i.foeId);r.push(...this.beginCombat([e.enemy],{kind:`foe`,foeId:e.id}))}else i.kind===`boss`&&r.push(...this.startBoss())}}return r}startBoss(){let e=function(e,t){if(!t.dungeon)throw Error(`not in dungeon`);return e.floors[t.dungeon.floor]}(this.content,this.state);return e.boss?this.beginCombat(e.boss.enemy.split(`+`),{kind:`boss`,bossFloor:e.number,afterScene:e.boss.afterScene}):[]}beginCombat(e,t){return this.preCombatSnapshot=JSON.stringify(this.state),function(e,t,n,r){let i=[];e.party.forEach((n,r)=>{if(!n)return;let a=M(e,n),o=F(t,a),s=un(dn(n),`party`,n,r);s.maxHp=o.hp,s.maxTp=o.tp,s.hp=Math.min(a.hp,o.hp),s.tp=Math.min(a.tp,o.tp),i.push(s)}),n.forEach((e,n)=>{let r=it(t,t.enemies[e]),a=un(`e${n}`,`enemy`,e,n);a.maxHp=a.hp=r.hp,a.maxTp=a.tp=r.tp,i.push(a)});let a={kind:r.kind,units:i,turn:1,commands:{},foeId:r.foeId,bossFloor:r.bossFloor,afterScene:r.afterScene,canEscape:r.kind!==`boss`,preemptive:!1,ambush:!1,outcome:null,rewards:null};if(r.kind===`random`){let n=i.filter(e=>e.side===`party`).map(t=>M(e,t.ref)),r=e=>Math.max(0,...n.map(n=>P(nt(t,n),e,`pct`))),o=Math.max(0,8-r(`ambushGuard`));A(e.rng,6+r(`preemptive`))?a.preemptive=!0:A(e.rng,o)&&(a.ambush=!0)}return e.combat=a,e.stats.battles++,a}(this.state,this.content,e,t),this.state.mode=`combat`,[{t:`encounter`,kind:t.kind===`event`?`foe`:t.kind,foeId:t.foeId}]}finishCombat(){let{state:e,content:t}=this,n=e.combat;if(!n||!n.outcome)return[];if(e.combat=null,n.outcome===`defeat`)return e.mode=`gameover`,[{t:`gameover`}];e.mode=e.dungeon?`dungeon`:`town`;for(let n of j(e))n.hp=Math.min(n.hp,I(t,n)),n.tp=Math.min(n.tp,L(t,n));if(n.outcome===`escaped`)return n.foeId&&function(e,t,n){let r=e.dungeon;if(!r)return;let i=r.foes.find(e=>e.id===n);if(!i)return;let a=t.floors[r.floor].foes.find(e=>e.id===n);i.x=a.x,i.y=a.y,i.patrolIndex=0,i.patrolStep=1,i.alert=0,i.x===r.x&&i.y===r.y&&ho(e,t,n)}(e,t,n.foeId),[];n.foeId&&ho(e,t,n.foeId);let r=function(e,t,n){let r=[];for(let[i,a]of Object.entries(e.quests)){let e=t.quests[i]?.goal;if(a.status!==`active`||e?.kind!==`hunt`)continue;let o=a.count;a.count+=n.filter(t=>t===e.enemy).length,o<e.count&&a.count>=e.count&&r.push(i)}return r}(e,t,n.units.filter(e=>e.side===`enemy`).map(e=>e.ref)).map(e=>({t:`message`,key:`msg.quest.ready`,params:{title:t.text[`quests.${e}.title`]}}));if(n.bossFloor!==void 0){V(e,t,n.bossFloor).bossDefeated=!0;let r=le(t,n.bossFloor);r.floors[r.floors.length-1]===n.bossFloor&&(e.flags[r.clearFlag]=!0),e.flags[`boss_f${n.bossFloor}`]=!0}return n.afterScene?r.push(...this.startScene(n.afterScene)):n.bossFloor===function(e){return Math.max(...Object.keys(e.floors).map(Number))}(t)&&(e.mode=`ending`,r.push({t:`ending`})),r}useFieldItem(e,t){let{state:n,content:r}=this,i=r.items[e];if(!i?.use?.field||(n.inventory[e]??0)<=0)return[{t:`error`,key:`msg.items.cannotUse`}];if(i.use.special===`returnToTown`)return n.mode===`dungeon`?(an(n,e,1),this.goToTown()):[{t:`error`,key:`msg.items.cannotUse`}];let a=i.use.target===`allyAll`?j(n):t?[M(n,t)]:[];if(a.length===0)return[{t:`error`,key:`msg.items.needTarget`}];let o=!1;for(let e of a)for(let t of i.use.effects)t.kind===`heal`&&e.hp>0&&e.hp<I(r,e)?(e.hp=Math.min(I(r,e),e.hp+Math.round(N(t.power,1,1))),o=!0):t.kind===`revive`&&e.hp<=0?(e.hp=Math.max(1,Math.round(I(r,e)*N(t.pct,1,1)/100)),o=!0):t.kind===`restoreTp`&&e.hp>0&&e.tp<L(r,e)&&(e.tp=Math.min(L(r,e),e.tp+Math.round(N(t.amount,1,1))),o=!0);return o?(an(n,e,1),[{t:`heal`}]):[{t:`error`,key:`msg.items.noEffect`}]}giveItem(e,t){rn(this.state,e,t)}},lc=[`sellsword`,`bulwark`,`ranger`,`physician`,`censer`];function uc(e){return Math.round(1+(e-1)*2.1)+1}function dc(e){let t=j(e.state);return t.reduce((e,t)=>e+t.level,0)/Math.max(1,t.length)}function fc(e){let t=j(e.state),n=t.reduce((e,t)=>e+t.hp,0),r=t.reduce((t,n)=>t+I(e.content,n),0);return n/Math.max(1,r)}function pc(e){let t=j(e.state).filter(e=>e.classId===`physician`&&e.hp>0);return t.reduce((t,n)=>t+n.tp/Math.max(1,L(e.content,n)),0)/Math.max(1,t.length)}function mc(e,t){let n=e.items[t];return(n.atk??0)+(n.matk??0)*1.1+(n.def??0)+(n.mdef??0)*.8+Object.values(n.stats??{}).reduce((e,t)=>e+(t??0),0)}function hc(e){let{content:t,state:n}=e;for(let r of j(n))for(let i of[`weapon`,`armor`,`accessory`]){let a=r.equip[i],o=a?mc(t,a):-1,s=us(n,t).filter(e=>ft(e)===i&&pt(t,r,e)).filter(e=>i!==`weapon`||(F(t,r).weaponType??e.weapon)===e.weapon||!a).sort((e,n)=>mc(t,n.id)-mc(t,e.id))[0];!s||mc(t,s.id)<=o||s.price>n.gold*.6||(e.dispatch({type:`buy`,itemId:s.id,count:1}),e.dispatch({type:`equip`,memberId:r.id,slot:i,itemId:s.id}))}for(let[r,i]of[[`tonic`,8],[`lantern_thread`,2],[`draught`,6],[`ether`,3]]){let a=t.items[r],o=n.inventory[r]??0;if(!us(n,t).includes(a))continue;let s=Math.min(i-o,Math.floor(n.gold*.3/a.price));s>0&&e.dispatch({type:`buy`,itemId:r,count:s})}}function gc(e){for(let[t,n]of Object.entries(e.state.inventory))e.content.items[t]?.type===`material`&&e.dispatch({type:`sell`,itemId:t,count:n})}function _c(e){let{content:t}=e;for(let n of j(e.state)){let r=t.classes[n.classId].skills,i=!0;for(;i;){i=!1;let a=r.filter(e=>mt(t,n,e)===null).sort((e,r)=>el(t,n,r)-el(t,n,e))[0];a&&(e.dispatch({type:`learnSkill`,memberId:n.id,skillId:a}),i=!0)}}}function el(e,t,n){let r=e.skills[n],i=t.skills[n]??0,a=F(e,t).weaponType;if(r.weapons&&!r.weapons.includes(a??``))return-10;let o=10-i;return r.effects?.some(e=>e.kind===`damage`||e.kind===`heal`)&&(o+=6),r.passives?.some(e=>e.kind===`mod`||e.kind===`stat`)&&(o+=4),r.effects?.some(e=>e.kind===`revive`)&&(o+=5),o+(r.requires?.length??0)}function tl(e,t,n){let r=e.content.skills[n],i=t.skills[n],a=r.effects?.find(e=>e.kind===`damage`);if(!a||a.kind!==`damage`)return 0;let o=N(a.hits,i,r.maxLevel)||1,s=r.target===`all`?2.2:r.target===`spread`?1.5:1;return N(a.power,i,r.maxLevel)*o*s}function nl(e,t){let{content:n,state:r}=e,i=r.combat,a=di(i).filter(R),o=fi(i),s=a.slice().sort((e,t)=>e.hp-t.hp)[0],c=e=>(t.skills[e]??0)>0&&ir(r,n,t.id,e)===null,l=o.find(e=>e.hp<=0);if(l&&c(`ph_resuscitate`))return{kind:`skill`,skill:`ph_resuscitate`,target:l.uid};if(l&&(r.inventory.phoenix_wax??0)>0&&t.classId!==`censer`)return{kind:`item`,item:`phoenix_wax`,target:l.uid};let u=o.filter(e=>e.hp>0&&e.hp<e.maxHp*.5).sort((e,t)=>e.hp/e.maxHp-t.hp/t.maxHp);if(u.length>=3&&c(`ph_benediction`))return{kind:`skill`,skill:`ph_benediction`,target:u[0].uid};if(u.length>=2&&c(`ph_ward_mend`))return{kind:`skill`,skill:`ph_ward_mend`,target:u[0].uid};if(u.length>=1&&c(`ph_mend`))return{kind:`skill`,skill:`ph_mend`,target:u[0].uid};if(u.length>=1&&u[0].hp<u[0].maxHp*.3&&t.classId===`physician`&&(r.inventory.tonic??0)>0)return{kind:`item`,item:`tonic`,target:u[0].uid};let d=a.some(e=>n.enemies[e.ref].kind!==`normal`);if(d&&t.classId===`bulwark`&&c(`bw_bastion`))return{kind:`skill`,skill:`bw_bastion`,target:o[0].uid};let f=function(e,t){let{content:n,state:r}=e;return Object.keys(t.skills).filter(e=>n.skills[e].type===`active`&&n.skills[e].effects?.some(e=>e.kind===`damage`)).filter(e=>ir(r,n,t.id,e)===null).sort((n,r)=>tl(e,t,r)-tl(e,t,n))}(e,t);return f.length&&(d||a.length>1||s.hp>s.maxHp*.4)?{kind:`skill`,skill:f[0],target:s.uid}:{kind:`attack`,target:s.uid}}var rl=``;function il(e){let t=e.state;rl=`${t.combat.kind}:${di(t.combat).map(e=>e.ref).join(`+`)} t${t.combat.turn}`;for(let n of or(t)){let r=j(t).find(e=>`p:${e.id}`===n.uid);e.dispatch({type:`command`,memberId:r.id,command:nl(e,r)})}e.dispatch({type:`resolveTurn`}),t.combat?.outcome&&e.dispatch({type:`finishCombat`})}function al(e,t,n){let{content:r,state:i}=e,a=i.dungeon,o=r.floors[a.floor],s=Q(o,a.x,a.y),c=V(i,r,a.floor),l=new Set(n?a.foes.filter(e=>!e.alert).map(e=>Q(o,e.x,e.y)):[]),u=new Map([[s,-1]]),d=[s];for(;d.length;){let e=d.shift();if(e!==s&&t(e))return u.get(e);let n=e%o.width,r=Math.floor(e/o.width);for(let t of[0,1,2,3]){if(!ua(c,o,n,r,t))continue;let i=Q(o,n+O[t],r+cl[t]);u.has(i)||l.has(i)||(u.set(i,e===s?t:u.get(e)),d.push(i))}}return null}function ol(e,t,n){let{content:r,state:i}=e,a=i.dungeon,o=r.floors[a.floor],s=oo(i,r),c=a.floor<t&&!n,l;if(s===`downstairs`&&c||(s===`take`||s===`mine`||s===`chop`)&&fo(i,r)>0||s===`spring`&&function(e){let t=j(e.state).filter(e=>e.hp>0);return t.reduce((e,t)=>e+t.hp,0)/Math.max(1,t.reduce((t,n)=>t+I(e.content,n),0))}(e)<.9){e.dispatch({type:`interact`});return}if(n){let e=i.stats.steps*7919%(o.width*o.height);l=t=>t===e||o.cells[t]===`chest`}else{let e=o.boss&&!i.floorProgress[o.number]?.bossDefeated;l=t=>e?o.cells[t]===`boss`:o.cells[t]===`downstairs`}let u=al(e,l,!0)??al(e,l,!1)??al(e,()=>!0,!1);u!==null&&function(e,t){let n=(t-e.state.dungeon.dir+4)%4;n===1?e.dispatch({type:`turn`,side:`right`}):n===3?e.dispatch({type:`turn`,side:`left`}):n===2&&e.dispatch({type:`turn`,side:`around`}),e.dispatch({type:`move`,move:`forward`})}(e,u)}function sl(e,t={}){let n=new cc(e,null);n.dispatch({type:`newGame`,guildName:`Sim`,seed:t.seed??1});let r=t.targetFloor??30,i=t.maxActions??2e5,a=t.log??(()=>{});for(let[r,i]of(t.party??lc).entries())n.dispatch({type:`createMember`,name:`${i}${r}`,classId:i,portrait:e.classes[i].portraits[0]});let o=[],s=0,c=!1;for(;s++<i;){let t=n.state;if(t.mode===`ending`){c=!0;break}if(t.mode===`scene`)n.dispatch({type:`advanceScene`,choice:0});else if(t.mode===`gameover`)a(`wipe on B${t.dungeon?.floor}F day ${t.day} lv ${dc(n).toFixed(1)} vs ${rl}`),n.dispatch({type:`retreatToTown`});else if(t.mode===`combat`)il(n);else if(t.mode===`town`){gc(n),_c(n),ss(t,e)<=t.gold&&n.dispatch({type:`innRest`}),hc(n);let r=gs(t).filter(e=>e<=Math.max(1,t.deepest)&&uc(e)<=dc(n)+2).pop()??1;n.dispatch({type:`enterLabyrinth`,floor:r})}else if(t.mode===`dungeon`){let i=t.dungeon;if(!o.some(e=>e.floor===i.floor)&&(o.push({floor:i.floor,day:t.day,avgLevel:dc(n),battles:t.stats.battles,wipes:t.stats.wipes,actions:s}),a(`B${i.floor}F day ${t.day} lv ${dc(n).toFixed(1)} battles ${t.stats.battles} wipes ${t.stats.wipes}`),i.floor>r))break;if(fc(n)<.35||pc(n)<.1&&fc(n)<.6||j(t).filter(e=>e.hp<=0).length>=2){(t.inventory.lantern_thread??0)>0?n.dispatch({type:`useItem`,itemId:`lantern_thread`}):oo(t,e)===`pole`||i.floor===1&&oo(t,e)===`upstairs`?n.dispatch({type:`interact`}):ol(n,0,!1);continue}let c=dc(n)<uc(i.floor+1)-1;ol(n,r+1,c)}}return{game:n,reports:o,reachedFloor:n.state.deepest,cleared:c,actions:s}}var t=[`town`,`dungeon`,`combat`,`scene`,`deep`,`veteran`,`vista`,`haul`],ll=[[`Brannoc`,`bulwark`],[`Sefa`,`sellsword`],[`Wren`,`ranger`],[`Odile`,`physician`],[`Cass`,`censer`]];function ul(e,t=7){let n=new cc(e,null);for(n.dispatch({type:`newGame`,guildName:`Tallowmark`,seed:t});n.state.mode===`scene`;)n.dispatch({type:`advanceScene`,choice:0});for(let[t,r]of ll)n.dispatch({type:`createMember`,name:t,classId:r,portrait:e.classes[r].portraits[0]});return n}function dl(e){for(;e.state.mode===`scene`;)e.dispatch({type:`advanceScene`,choice:0})}function fl(e,t,n,r){return a(e,t,n,r)&&i(e,t,n,r).kind===`open`}function pl(e,t,n,r){let i=0;for(let a=1,o=t,s=n;a<=4&&fl(e,o,s,r);a++){o+=O[r],s+=cl[r];for(let t of[0,1,3]){let n=o+(t?O[(r+t)%4]:0),a=s+(t?cl[(r+t)%4]:0);if(t&&!fl(e,o,s,(r+t)%4))continue;let c=e.cells[Q(e,n,a)];c!==`none`&&c!==`void`&&(i+=t?1:2)}}return i}function H(e,t=null,...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2).toLowerCase(),n):e===`class`?r.className=String(n):e===`style`?r.setAttribute(`style`,String(n)):e in r?r[e]=n:r.setAttribute(e,String(n)));for(let e of n.flat())e!=null&&e!==!1&&r.append(e instanceof Node?e:String(e));return r}function U(e,t,n=``,r=!1){return H(`button`,{class:`btn ${n}`,onClick:e=>{e.stopPropagation(),t()},disabled:r},e)}function ml(e,t,n){let r=t>0?Math.max(0,Math.min(100,e/t*100)):0;return H(`div`,{class:`bar ${n}`},H(`div`,{class:`fill`,style:`width:${r}%`}))}function hl(e,t,n=450){let r=0,i=null,a=!1,o=()=>{clearTimeout(r),i=null};e.addEventListener(`pointerdown`,e=>{a=!1,i={x:e.clientX,y:e.clientY},r=window.setTimeout(()=>{a=!0,i=null,t()},n)}),e.addEventListener(`pointermove`,e=>{i&&Math.hypot(e.clientX-i.x,e.clientY-i.y)>10&&o()}),e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o),e.addEventListener(`pointerleave`,o),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`click`,e=>{a&&(a=!1,e.stopImmediatePropagation(),e.preventDefault())},{capture:!0})}var gl={fade:260,battle:520,lantern:460,bleed:700,dawn:900};function _l(){return window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1}var eu=class{host;busy=!1;covering=!1;constructor(e){this.host=e}run(e,t){if(_l()||this.busy){t();return}this.busy=!0,this.covering=!0;let n=gl[e],r=H(`div`,{class:`transition tx-${e}`,style:`--tx:${n}ms`},...e===`battle`?Array.from({length:7},(e,t)=>H(`i`,{class:`shard`,style:`--i:${t}`})):e===`lantern`?[H(`i`,{class:`iris`})]:[]);this.host.append(r),requestAnimationFrame(()=>r.classList.add(`in`)),window.setTimeout(()=>{this.covering=!1,t(),r.classList.remove(`in`),r.classList.add(`out`),window.setTimeout(()=>{r.remove(),this.busy=!1},n+40)},n+40)}get active(){return this.covering}},tu=class extends Error{};function nu(e){let t;try{t=JSON.parse(e)}catch{throw new tu(`save data is corrupt`)}let n=t;if(!n||typeof n!=`object`||typeof n.version!=`number`)throw new tu(`not a save file`);if(n.version>2)throw new tu(`save is from a newer version`);return function(e){e.version<2&&function(e){for(let t of Object.values(e.floorProgress))t.chests=[],t.events=[],t.gathered={},t.visited=t.visited.replace(/1/g,`0`);e.maps={},e.dungeon&&(e.dungeon=null,e.combat=null,e.scene=null,e.mode=`town`)}(e);for(let t of Object.values(e.floorProgress))t.opened??=[];return e.settings={..._e(),...e.settings},e.bestiary??={},e.quests??={},e.version=2,e}(n)}var ru=`lanternhollow.`;function iu(e,t){let n=typeof t==`string`?t:function(e){return JSON.stringify(e)}(t);try{localStorage.setItem(ru+e,n),localStorage.setItem(`${ru}${e}.at`,String(Date.now()))}catch{}}function au(e){let t=localStorage.getItem(ru+e);if(!t)return null;try{return nu(t)}catch{return null}}function ou(e){let t=au(e);return t?function(e,t){let n=e.party.filter(e=>!!e).map(t=>e.roster.find(e=>e.id===t)),r=n.length?Math.round(n.reduce((e,t)=>e+t.level,0)/n.length):0,i=e.dungeon?`B${e.dungeon.floor}F`:`town`;return{guildName:e.guildName,day:e.day,deepest:e.deepest,partyLevel:r,where:i,playSeconds:e.stats.playSeconds,savedAt:t}}(t,Number(localStorage.getItem(`${ru}${e}.at`)??0)):null}var su=new Map,cu=`./`;function lu(e){return`${cu}art/${e}`}function uu(e){let t=su.get(e);return t||(t=new Image,t.src=lu(e),su.set(e,t)),t}function du(e){return uu(`enemies/${e}.png`)}var fu=e=>lu(`portraits/${e}.png`),pu=e=>lu(`skills/${e}.png`),mu=e=>lu(`items/${e}.png`),hu=e=>lu(`backdrops/${e}.jpg`),gu=ue.filter(e=>e!==`hp`&&e!==`tp`),_u=[[`patk`,`atk`],[`matk`,`matk`],[`pdef`,`def`],[`mdef`,`mdef`]],ed=new Set(_u.map(([,e])=>e));function td(e){return`${e>0?`+`:``}${e}`}function nd(e,t,n,r){let i=F(e,t),a=F(e,{...t,equip:{...t.equip,[n]:r??void 0}});return[..._u,...gu.map(e=>[e,e])].map(([e,t])=>[t,a[e]-i[e]]).filter(([,e])=>e!==0)}function rd(e){return H(`small`,{class:`deltas`},...e.map(([e,t])=>H(`span`,{class:t>0?`up`:`down`},`${C(`ui.stat.${e}`)} ${td(t)}`)))}function id(e){let[t,n]=e.split(`.`);return n?C(`ui.skillfx.mod.${t}`,{element:C(`ui.element.${n}`)}):C(`ui.skillfx.mod.${t}`)}function ad(e){return C(e===`ailments`||e===`binds`?`ui.skillfx.${e}`:`ui.status.${e}`)}function od(e,t){let n=e=>`${Math.round(e)}%`;switch(e.kind){case`damage`:{let r=Math.round(t(e.hits));return[[C(`ui.skillfx.power`,{element:e.element&&e.element!==`weapon`?C(`ui.element.${e.element}`):C(`ui.skillfx.weapon`)}),`${n(t(e.power))}${r>1?` ×${r}`:``}`]]}case`heal`:return[[C(`ui.skillfx.heal`),`${Math.round(t(e.power))}`]];case`revive`:return[[C(`ui.skillfx.revive`),n(t(e.pct))]];case`restoreTp`:return[[C(`ui.skillfx.restoreTp`),`${Math.round(t(e.amount))}`]];case`buff`:return[[id(e.mod),`${t(e.amount)>0?`+`:``}${n(t(e.amount))} · ${C(`ui.skillfx.turns`,{turns:Math.round(t(e.turns))})}`]];case`inflict`:return[[ad(e.status),n(t(e.chance))]];case`cure`:return[[C(`ui.skillfx.cure`),e.statuses.map(ad).join(`, `)]];case`provoke`:return[[C(`ui.skillfx.provoke`),C(`ui.skillfx.turns`,{turns:Math.round(t(e.turns))})]];case`cover`:return[[C(`ui.skillfx.cover`),n(t(e.chance))]];case`guard`:return[[C(`ui.skillfx.guard`),n(t(e.pct))]];case`elementWall`:return[[C(`ui.skillfx.wall`),C(`ui.element.${e.element}`)]];case`link`:return[[C(`ui.skillfx.link`),`${n(t(e.power))} · ${n(t(e.chance))}`]];case`stance`:return[[C(`ui.skillfx.stance`),C(`ui.skillfx.turns`,{turns:Math.round(t(e.turns))})]];case`counterStance`:return[[C(`ui.skillfx.counter`),`${n(t(e.power))} · ${n(t(e.chance))}`]];case`escape`:return[[C(`ui.skillfx.escape`),`✓`]];case`regen`:return[[C(`ui.skillfx.regen`),`${n(t(e.pct))} · ${C(`ui.skillfx.turns`,{turns:Math.round(t(e.turns))})}`]]}}function sd(e,t){let n=e=>`+${Math.round(e)}%`;switch(e.kind){case`stat`:return[[C(`ui.stat.${e.stat}`),n(t(e.pct))]];case`mod`:return[[id(e.mod),`+${Math.round(t(e.amount))}`]];case`resist`:return[[C(`ui.skillfx.resist`,{status:ad(e.status)}),n(t(e.pct))]];case`counter`:case`chase`:return[[C(`ui.skillfx.${e.kind}`),`${Math.round(t(e.power))}% · ${Math.round(t(e.chance))}%`]];case`regenTp`:return[[C(`ui.skillfx.regenTp`),`+${Math.round(t(e.amount))}`]];case`gather`:return[[C(`ui.skillfx.gather`),`+${t(e.bonus).toFixed(1)}`]];case`endure`:return[[C(`ui.skillfx.endure`),`${Math.round(t(e.chance))}%`]];default:return[[C(`ui.skillfx.${e.kind}`),n(t(e.pct))]]}}function cd(e,t){let n=n=>et(e,n,Math.max(1,t)),r=[];e.tp!==void 0&&r.push([C(`ui.stat.tp`),`${Math.round(n(e.tp))}`]);for(let t of e.effects??[])r.push(...od(t,n));for(let t of e.passives??[])r.push(...sd(t,n));return r}var ld=[`status`,`skills`,`equip`,`customize`],ud=ue.filter(e=>e!==`hp`&&e!==`tp`),dd=[[`patk`,`atk`],[`matk`,`matk`],[`pdef`,`def`],[`mdef`,`mdef`]];function fd(){return{memberId:null,tab:`status`,skillId:null,equipSlot:null}}function pd(e){let[t,n]=e.split(`.`);return n?C(`ui.skillfx.mod.${t}`,{element:C(`ui.element.${n}`)}):C(`ui.skillfx.mod.${t}`)}function W(e){let t=[];e.atk&&t.push(`${C(`ui.stat.atk`)} ${e.atk}`),e.matk&&t.push(`${C(`ui.stat.matk`)} ${e.matk}`),e.def&&t.push(`${C(`ui.stat.def`)} ${e.def}`),e.mdef&&t.push(`${C(`ui.stat.mdef`)} ${e.mdef}`);for(let[n,r]of Object.entries(e.stats??{}))r&&t.push(`${C(`ui.stat.${n}`)} ${td(r)}`);for(let[n,r]of Object.entries(e.mods??{}))r&&t.push(`${pd(n)} ${td(r)}`);return t.join(` · `)}function md(e,t,n){let r=n.get(t);if(r!==void 0)return r;let i=e.skills[t].requires??[],a=i.length?1+Math.max(...i.map(t=>md(e,t.skill,n))):0;return n.set(t,a),a}function hd(e,t,n,r){return rd(nd(e.content,t,n,r))}function gd(e,t,n,r){let{members:i}=n;if(i.length===0)return cf(C(`ui.party.noMembers`));let a=i.find(e=>e.id===t.memberId)??i[0];t.memberId!==a.id&&(t.memberId=a.id,t.skillId=null,t.equipSlot=null);let o=H(`div`,{class:`member-picker`},...i.map(n=>H(`button`,{class:`btn pick ${n.id===a.id?`on`:``}`,onClick:()=>{t.memberId=n.id,r()}},G(n.portrait,`tiny`),H(`small`,null,n.name),st(e.content,n)>0?H(`i`,{class:`dot`}):null))),s=H(`div`,{class:`tabs`},...ld.map(e=>U(C(`ui.party.tab.${e}`),()=>{t.tab=e,r()},t.tab===e?`on`:``)));return H(`div`,{class:`party-panel`},o,function(e,t){let{content:n}=e,r=t.level>=n.balance.levelCap,i=ot(n,t.level);return H(`div`,{class:`hero-card`},G(t.portrait,`large`),H(`div`,{class:`hero-info`},H(`div`,{class:`hero-name`},H(`b`,null,t.name),H(`small`,null,w(`classes`,t.classId))),H(`div`,{class:`hero-level`},H(`span`,{class:`lv`},`${C(`ui.stat.lv`)} ${t.level}`),r?H(`small`,null,C(`ui.party.maxLevel`)):H(`small`,null,C(`ui.party.toNext`,{exp:i-t.exp}))),r?null:ml(t.exp,i,`exp`),of(t.hp,I(n,t),t.tp,L(n,t))))}(e,a),s,{status:()=>function(e,t){let{content:n}=e,r=F(n,t),i=rt(n,t.classId,t.level),a=e=>{let t=r[e]-i[e];return H(`div`,{class:`stat-cell`},H(`span`,null,C(`ui.stat.${e}`)),H(`b`,null,`${r[e]}`),t?H(`small`,{class:t>0?`up`:`down`},td(t)):H(`small`,null,``))},o=de.filter(e=>Math.round(r.mods[e])!==0),s=n.classes[t.classId].skills.filter(e=>n.skills[e].type===`passive`&&(t.skills[e]??0)>0);return H(`div`,{class:`stack`},H(`div`,{class:`stat-grid`},...ud.map(a)),H(`div`,{class:`stat-grid derived`},...dd.map(([e,t])=>H(`div`,{class:`stat-cell`},H(`span`,null,C(`ui.stat.${t}`)),H(`b`,null,`${r[e]}`),H(`small`,null,``)))),o.length?H(`div`,{class:`chips`},...o.map(e=>H(`span`,{class:`chip`},`${pd(e)} ${td(Math.round(r.mods[e]))}`))):null,H(`h4`,null,C(`ui.party.passives`)),s.length?H(`div`,{class:`chips`},...s.map(e=>H(`span`,{class:`chip amber`},`${w(`skills`,e)} ${t.skills[e]}`))):H(`p`,{class:`hint`},C(`ui.party.none`)),H(`p`,{class:`hint`},T(`classes`,t.classId)))}(e,a),skills:()=>function(e,t,n,r,i){return n.skillId&&!e.content.classes[t.classId].skills.includes(n.skillId)&&(n.skillId=null),H(`div`,{class:`stack`},H(`div`,{class:`row-gap`},H(`b`,{class:`points`},C(`ui.skills.points`,{points:st(e.content,t)})),r.inTown&&r.onRespec?U(C(`ui.skills.respec`),()=>r.onRespec(t),`small`):null),function(e,t,n,r){let i=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);i.setAttribute(`class`,`tree-links`);let a=H(`div`,{class:`skill-tree`},i,...function(e,t){let n=new Map,r=[];for(let i of e.content.classes[t.classId].skills)(r[md(e.content,i,n)]??=[]).push(i);return function(e,t){let n=new Map;return t.map(t=>{let r=t=>{let r=(e.content.skills[t].requires??[]).map(e=>n.get(e.skill)).filter(e=>e!==void 0);return r.length?r.reduce((e,t)=>e+t,0)/r.length:.5},i=t.slice().sort((e,t)=>r(e)-r(t));return i.forEach((e,t)=>n.set(e,(t+.5)/i.length)),i})}(e,r.filter(Boolean))}(e,t).map(i=>H(`div`,{class:`tier-row`},...i.map(i=>{let a=e.content.skills[i],o=t.skills[i]??0;return H(`button`,{class:`skill-node ${function(e,t,n){let r=e.content.skills[n],i=t.skills[n]??0;if(i>=r.maxLevel)return`maxed`;let a=mt(e.content,t,n);return a===`requirements`?`locked`:i>0?`learned`:a===null?`open`:`idle`}(e,t,i)} ${n.skillId===i?`selected`:``}`,"data-skill":i,onClick:()=>{n.skillId=i,r()}},a.icon?H(`img`,{src:pu(a.icon),alt:``}):H(`span`,{class:`icon blank`}),H(`small`,{class:`node-name`},w(`skills`,i)),H(`em`,{class:`node-level`},`${o}/${a.maxLevel}`))}))));return requestAnimationFrame(()=>function(e,t,n){let r=e.querySelector(`svg`),i=e.getBoundingClientRect();if(!i.width)return;r.setAttribute(`viewBox`,`0 0 ${i.width} ${i.height}`);let a=[];for(let r of e.querySelectorAll(`.skill-node`)){let o=t.content.skills[r.dataset.skill],s=r.getBoundingClientRect();for(let t of o.requires??[]){let r=e.querySelector(`.skill-node[data-skill="${t.skill}"]`);if(!r)continue;let o=r.getBoundingClientRect(),c=o.left+o.width/2-i.left,l=o.bottom-i.top,u=s.left+s.width/2-i.left,d=s.top-i.top,f=(l+d)/2,p=(n.skills[t.skill]??0)>=t.level;a.push(`<path class="${p?`met`:``}" d="M${c} ${l} C${c} ${f} ${u} ${f} ${u} ${d}"/>`)}}r.innerHTML=a.join(``)}(a,e,t)),a}(e,t,n,i),function(e,t,n,r){var i;if(!n)return H(`div`,{class:`skill-detail empty`},H(`p`,{class:`hint`},C(`ui.skills.tapNode`)));let a=e.content.skills[n],o=t.skills[n]??0,s=mt(e.content,t,n),c=function(e,t){let n=cd(e,t),r=t<e.maxLevel?cd(e,t+1):null;return n.map(([e,n],i)=>({label:e,now:t>0?n:`—`,next:r?r[i][1]:null}))}(a,o);return H(`div`,{class:`skill-detail`},H(`div`,{class:`detail-head`},a.icon?H(`img`,{class:`icon`,src:pu(a.icon),alt:``}):null,H(`div`,{class:`grow`},H(`b`,null,w(`skills`,n)),H(`small`,null,(i=[C(a.type===`passive`?`ui.skills.passive`:`ui.skills.active`)],a.field&&i.push(C(`ui.skills.field`)),a.part&&i.push(C(`ui.skills.usesPart`,{part:C(`ui.part.${a.part}`)})),i).join(` · `))),H(`em`,{class:`lvl`},`${o}/${a.maxLevel}`)),H(`p`,null,T(`skills`,n)),a.weapons?.length?H(`p`,{class:`hint`},C(`ui.skills.weapons`,{weapons:a.weapons.join(`, `)})):null,c.length?H(`table`,{class:`facts`},H(`tr`,null,H(`th`,null,``),H(`th`,null,C(`ui.skills.now`)),H(`th`,null,C(`ui.skills.next`))),...c.map(e=>H(`tr`,null,H(`td`,null,e.label),H(`td`,null,e.now),H(`td`,{class:`next`},e.next??`—`)))):null,...(a.requires??[]).map(e=>{let n=(t.skills[e.skill]??0)>=e.level;return H(`p`,{class:`req ${n?`met`:``}`},`${n?`✓`:`✗`} ${C(`ui.skills.requires`,{skill:w(`skills`,e.skill),level:e.level})}`)}),U(o>=a.maxLevel?C(`ui.skills.maxed`):C(`ui.skills.learn`),()=>{e.dispatch({type:`learnSkill`,memberId:t.id,skillId:n}),r()},`primary`,s!==null))}(e,t,n.skillId,i))}(e,a,t,n,r),equip:()=>function(e,t,n,r){let{content:i}=e,a=(i,a)=>{e.dispatch({type:`equip`,memberId:t.id,slot:i,itemId:a}),n.equipSlot=null,r()},o=F(i,t);return H(`div`,{class:`stack`},H(`div`,{class:`stat-grid derived`},...dd.map(([e,t])=>H(`div`,{class:`stat-cell`},H(`span`,null,C(`ui.stat.${t}`)),H(`b`,null,`${o[e]}`),H(`small`,null,``)))),...he.map(o=>{let s=t.equip[o],c=n.equipSlot===o,l=c?_s(e.state,i,e=>ft(e)===o&&pt(i,t,e)):[];return H(`div`,{class:`equip-slot ${c?`open`:``}`},H(`button`,{class:`btn row-btn`,onClick:()=>{n.equipSlot=c?null:o,r()}},s?K(e,s):H(`span`,{class:`icon blank`}),H(`span`,{class:`grow`},H(`small`,null,C(`ui.equip.${o}`)),H(`b`,null,s?w(`items`,s):C(`ui.equip.none`)),s?H(`small`,{class:`summary`},W(i.items[s])):null),H(`em`,null,c?`▴`:`▾`)),c?H(`div`,{class:`equip-options`},s?H(`button`,{class:`btn row-btn`,onClick:()=>a(o,null)},H(`span`,{class:`grow`},C(`ui.equip.remove`)),hd(e,t,o,null)):null,...l.map(([n,r])=>H(`button`,{class:`btn row-btn`,onClick:()=>a(o,n.id)},K(e,n.id),H(`span`,{class:`grow`},H(`b`,null,w(`items`,n.id)),H(`small`,{class:`summary`},W(n)),hd(e,t,o,n.id)),H(`em`,null,`×${r}`))),l.length===0?cf(C(`ui.equip.nothing`)):null):null)}))}(e,a,t,r),customize:()=>function(e,t,n){let r=H(`input`,{class:`text-input`,value:t.name,maxlength:12}),i=e.content.classes[t.classId].portraits,a=[...i,...lt(e.content).filter(e=>!i.includes(e))];return H(`div`,{class:`stack`},H(`label`,{class:`field`},H(`span`,null,C(`ui.party.rename`)),r,U(C(`ui.party.save`),()=>{e.dispatch({type:`customizeMember`,memberId:t.id,name:r.value}),n()},`small primary`)),H(`h4`,null,C(`ui.party.portrait`)),H(`div`,{class:`portrait-grid`},...a.map(r=>H(`button`,{class:`btn portrait-choice ${t.portrait===r?`on`:``}`,onClick:()=>{e.dispatch({type:`customizeMember`,memberId:t.id,portrait:r}),n()}},G(r,`small`)))))}(e,a,r)}[t.tab]())}function _d(e,t=fd(),n){let r=H(`div`,{class:`party-sheet`}),i=()=>r.replaceChildren(gd(e,t,{members:j(e.state),inTown:!1},i));i(),e.openModal(C(`ui.party.title`),r,n)}function ef(e,t){return C(`places.${le(e,t).id}.floors.f${t}`)}function tf(e){return C(`ui.common.floorLabel`,{floor:e})}function nf(e){let t=Math.floor(e/3600),n=Math.floor(e%3600/60);return`${t}:${String(n).padStart(2,`0`)}`}var rf=[`auto`,`quick`,`slot1`,`slot2`,`slot3`];function af(e){let t=ou(e),n=C(`ui.save.slot.${e}`);if(!t)return H(`div`,{class:`slot-line empty`},H(`b`,null,n),H(`span`,null,C(`ui.save.empty`)));let r=t.where===`town`?C(`ui.save.inTown`):t.where;return H(`div`,{class:`slot-line`},H(`b`,null,n),H(`span`,null,C(`ui.save.summary`,{guild:t.guildName,day:t.day,level:t.partyLevel,where:r,deepest:t.deepest?tf(t.deepest):`-`,time:nf(t.playSeconds)})))}function G(e,t=``){return H(`img`,{class:`portrait ${t}`,src:fu(e),alt:``,draggable:!1})}function K(e,t){let n=e.content.items[t]?.icon;return n?H(`img`,{class:`icon`,src:mu(n),alt:``}):H(`span`,{class:`icon blank`})}function of(e,t,n,r){return H(`div`,{class:`vitals`},H(`div`,{class:`vital`},H(`span`,null,C(`ui.stat.hp`)),ml(e,t,`hp`),H(`em`,null,`${e}`)),H(`div`,{class:`vital`},H(`span`,null,C(`ui.stat.tp`)),ml(n,r,`tp`),H(`em`,null,`${n}`)))}function sf(e,t,n,r){let{content:i}=e;return H(`div`,{class:`member-card ${t.hp<=0?`down`:``} ${n?`tappable`:``}`,onClick:n},G(t.portrait),H(`div`,{class:`member-info`},H(`div`,{class:`member-name`},H(`b`,null,t.name),H(`small`,null,`${w(`classes`,t.classId)} ${C(`ui.stat.lv`)}${t.level}`)),of(t.hp,I(i,t),t.tp,L(i,t))),r??null)}function cf(e){return H(`p`,{class:`empty-note`},e)}function lf(e){e.openModal(C(`ui.menu.items`),()=>H(`div`,{class:`stack`},H(`div`,{class:`list`},...j(e.state).map(t=>sf(e,t))),function(e){let{content:t,state:n}=e,r=j(n).filter(e=>e.hp>0).flatMap(e=>function(e,t){return Object.keys(t.skills).filter(n=>e.skills[n]?.field&&t.skills[n]>0)}(t,e).map(t=>({caster:e,skillId:t})));return r.length===0?null:H(`div`,{class:`list`},H(`h3`,null,C(`ui.field.skills`)),...r.map(({caster:r,skillId:i})=>{let a=rr(n,t,r.id,i);return H(`button`,{class:`btn row-btn`,disabled:r.tp<a,onClick:()=>function(e,t,n){var r;(r=e.content.skills[n]).target===`ally`||r.target===`allyRow`||r.target===`allyDead`?e.openModal(w(`skills`,n),()=>H(`div`,{class:`list`},...j(e.state).map(r=>sf(e,r,()=>{e.dispatch({type:`useSkill`,casterId:t,skillId:n,targetId:r.id}),lf(e)}))),()=>lf(e)):(e.dispatch({type:`useSkill`,casterId:t,skillId:n}),lf(e))}(e,r.id,i)},t.skills[i].icon?H(`img`,{class:`icon`,src:pu(t.skills[i].icon),alt:``}):null,H(`span`,{class:`grow`},H(`b`,null,w(`skills`,i)),H(`small`,null,C(`ui.field.caster`,{name:r.name,tp:r.tp}))),H(`em`,null,C(`ui.combat.tpCost`,{tp:a})))}))}(e),function(e){let{content:t,state:n}=e,r=_s(n,t,e=>!!e.use?.field);return r.length===0?cf(C(`ui.items.none`)):H(`div`,{class:`list`},H(`h3`,null,C(`ui.field.items`)),...r.map(([t,n])=>H(`button`,{class:`btn row-btn`,onClick:()=>function(e,t){let n=e.content.items[t];n.use?.target===`allyAll`||n.use?.special===`returnToTown`?(e.closeModal(),e.dispatch({type:`useItem`,itemId:t})):e.openModal(w(`items`,t),()=>H(`div`,{class:`list`},...j(e.state).map(n=>sf(e,n,()=>{e.dispatch({type:`useItem`,itemId:t,memberId:n.id}).some(e=>e.t===`error`)||lf(e)}))),()=>lf(e))}(e,t.id)},K(e,t.id),H(`span`,{class:`grow`},H(`b`,null,w(`items`,t.id)),H(`small`,null,T(`items`,t.id))),H(`em`,null,`×${n}`))))}(e)))}function uf(e,t,n){let r=!!e.state.settings[t];return H(`label`,{class:`setting`},H(`span`,null,n),U(C(r?`ui.common.on`:`ui.common.off`),()=>{e.dispatch({type:`setting`,key:t,value:!r}),df(e)},r?`on small`:`small`))}function df(e){e.openModal(C(`ui.menu.settings`),H(`div`,{class:`stack`},uf(e,`autoFloor`,C(`ui.settings.autoFloor`)),uf(e,`autoWalls`,C(`ui.settings.autoWalls`)),function(e){let t=e.state.settings.battleSpeed;return H(`label`,{class:`setting`},H(`span`,null,C(`ui.settings.battleSpeed`)),H(`div`,{class:`seg`},...[1,2,4].map(n=>U(`${n}×`,()=>{e.dispatch({type:`setting`,key:`battleSpeed`,value:n}),df(e)},n===t?`on small`:`small`))))}(e),H(`p`,{class:`hint version`},C(`ui.settings.version`,{build:`ec5d273`}))),()=>q(e))}function q(e){let t=e.state.mode===`combat`;e.openModal(C(`ui.menu.title`),H(`div`,{class:`menu-grid`},U(C(`ui.menu.quickSave`),()=>{e.saveSlot(`quick`),e.closeModal()},`primary`),U(C(`ui.menu.quickLoad`),()=>e.loadSlot(`quick`)),t?null:U(C(`ui.menu.party`),()=>_d(e,void 0,()=>q(e))),t?null:U(C(`ui.menu.items`),()=>lf(e)),t?null:U(C(`ui.menu.requests`),()=>mf(e,`board`,()=>q(e))),U(C(`ui.menu.bestiary`),()=>mf(e,`bestiary`,()=>q(e))),U(C(`ui.menu.save`),()=>e.openModal(C(`ui.menu.save`),function(e){return H(`div`,{class:`stack`},H(`p`,{class:`hint`},C(`ui.save.autoHint`)),...[`quick`,`slot1`,`slot2`,`slot3`].map(t=>H(`button`,{class:`btn slot`,onClick:()=>{e.saveSlot(t),q(e)}},af(t))))}(e),()=>q(e))),U(C(`ui.menu.load`),()=>e.openModal(C(`ui.menu.load`),function(e){return H(`div`,{class:`stack`},...rf.map(t=>H(`button`,{class:`btn slot`,onClick:()=>e.loadSlot(t)},af(t))))}(e),()=>q(e))),U(C(`ui.menu.settings`),()=>df(e)),U(C(`ui.menu.toTitle`),()=>e.toTitle())))}var ff=[`ready`,`active`,`available`];function pf(e,t,n,r){return[H(`div`,{class:`tabs`},...[`board`,`bestiary`].map(e=>U(C(`ui.quests.tabs.${e}`),()=>n(e),t===e?`on`:``))),t===`board`?function(e,t){let{state:n,content:r}=e,i=new Map;for(let e of r.questOrder){let t=r.quests[e],a=tc(n,r,t);i.set(a,[...i.get(a)??[],t])}let a=ff.filter(e=>i.get(e)?.length).map(n=>H(`div`,{class:`stack`},H(`h3`,null,C(`ui.quests.section.${n}`)),...i.get(n).map(r=>function(e,t,n,r){let{state:i,content:a}=e,o=(n,i)=>()=>{e.dispatch({type:n,questId:t.id}),e.toast(C(i,{title:C(`quests.${t.id}.title`)})),r()};return H(`div`,{class:`quest-card ${n}`},H(`div`,{class:`quest-head`},H(`b`,null,C(`quests.${t.id}.title`)),H(`small`,null,C(`ui.quests.from`,{name:C(`npcs.${t.giver}.short`)}))),H(`p`,null,C(`quests.${t.id}.summary`)),n===`available`?null:H(`div`,{class:`quest-progress`},function(){let e=rc(i,a,t),n=nc(t);return t.goal.kind===`flag`?C(e?`ui.quests.progress.flagDone`:`ui.quests.progress.flag`):C(`ui.quests.progress.${t.goal.kind}`,{count:e,target:n})}()),H(`small`,{class:`hint`},C(`ui.quests.reward`,{reward:hf(t)})),...i.mode===`town`?[n===`available`?U(C(`ui.quests.accept`),o(`acceptQuest`,`ui.quests.accepted`),`small primary`):null,n===`ready`?U(C(`ui.quests.turnIn`),o(`turnInQuest`,`ui.quests.completed`),`small primary`):null]:[n===`ready`?H(`small`,{class:`weak`},C(`ui.quests.reportInTown`)):null])}(e,r,n,t)))),o=i.get(`done`)??[];return H(`div`,{class:`stack`},a.length?null:cf(C(`ui.quests.none`)),...a,o.length?H(`details`,{class:`done-quests`},H(`summary`,null,C(`ui.quests.section.done`,{count:o.length})),...o.map(e=>H(`p`,{class:`hint`},C(`quests.${e.id}.title`)))):null)}(e,r):function(e){let{state:t,content:n}=e,r=Object.values(n.enemies).sort((e,t)=>e.level-t.level),i=r.filter(e=>t.bestiary[e.id]);return i.length===0?cf(C(`ui.bestiary.empty`)):H(`div`,{class:`stack`},H(`p`,{class:`hint`},C(`ui.bestiary.seen`,{count:i.length,total:r.length})),H(`div`,{class:`list`},...i.map(t=>gf(e,t))))}(e)]}function mf(e,t,n){let r=t,i=e.openModal(C(`ui.quests.title`),()=>H(`div`,{class:`stack`},...pf(e,r,e=>{r=e,i()},()=>i())),n)}function hf(e){let{gold:t,exp:n,items:r}=e.reward;return[t?C(`ui.quests.rewardGold`,{gold:t}):``,n?C(`ui.quests.rewardExp`,{exp:n}):``,...Object.entries(r??{}).map(([e,t])=>C(`ui.quests.rewardItem`,{item:w(`items`,e),count:t}))].filter(Boolean).join(`, `)}function gf(e,t){let n=e.state.bestiary[t.id],r=du(t.sprite).cloneNode();r.className=`beast-sprite`,t.tint&&(r.style.filter=`hue-rotate(${t.tint}deg)`);let i=Object.entries(t.res??{}),a=e=>i.filter(([,t])=>e(t)).map(([e])=>C(`ui.element.${e}`)).join(`, `),o=a(e=>e>1),s=a(e=>e<1);return H(`div`,{class:`beast-row`},r,H(`div`,{class:`grow`},H(`div`,{class:`quest-head`},H(`b`,null,w(`enemies`,t.id),t.kind===`elite`?H(`span`,{class:`tag elite`},C(`ui.bestiary.elite`)):null),H(`small`,null,`${C(`ui.bestiary.level`,{level:t.level})} · ${C(`ui.bestiary.kills`,{count:n.kills})}`)),o?H(`small`,{class:`weak`},C(`ui.bestiary.weak`,{elements:o})):null,s?H(`small`,{class:`hint`},C(`ui.bestiary.resists`,{elements:s})):null,H(`div`,{class:`beast-drops`},...(t.drops??[]).map(t=>function(e,t,n){return H(`div`,{class:`drop ${t.when?`rare`:``}`},n&&e.content.items[t.item]?.icon?K(e,t.item):null,H(`span`,null,n?w(`items`,t.item):C(`ui.bestiary.unknown`)),t.when?H(`small`,null,function(e){let t=e.when;return`element`in t?C(`ui.bestiary.when.element`,{element:C(`ui.element.${t.element}`)}):`status`in t?C(`ui.bestiary.when.status`,{status:C(`ui.status.${t.status}`)}):C(`ui.bestiary.when.withinTurn`,{turn:t.withinTurn})}(t)):null)}(e,t,n.drops.includes(t.item))))))}var _f={guild:`guild_hall`,inn:`inn`,shop:`shop`};function ep(e,t,n){if(n===`town`)return`url(${hu(`town`)})`;if(n&&_f[n])return`url(${hu(_f[n])}), url(${hu(`town`)})`;if(n&&n!==`labyrinth`)return`url(${hu(n)})`;if(t.dungeon||n===`labyrinth`){let n=le(e,t.dungeon?.floor??Math.max(1,t.deepest));return n.backdrop?`url(${hu(n.backdrop)})`:`radial-gradient(ellipse at 50% 40%, ${n.theme.wallAccent}, ${n.theme.ceiling} 75%)`}return`url(${hu(`town`)})`}function tp(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}var np={cut:{sprite:`slash`,motion:`slash`},stab:{sprite:`shard`,motion:`thrust`},bash:{sprite:`impact`,motion:`burst`},fire:{sprite:`flame`,motion:`rise`},ice:{sprite:`frost`,motion:`burst`},volt:{sprite:`bolt`,motion:`fall`},pure:{sprite:`radiance`,motion:`pillar`}},rp={cut:{sprite:`claw`,motion:`slash`},stab:{sprite:`bite`,motion:`burst`},bash:{sprite:`impact`,motion:`burst`}},ip={poison:{sprite:`toxic`,motion:`rise`},blind:{sprite:`smoke`,motion:`puff`},sleep:{sprite:`bubbles`,motion:`rise`},paralyze:{sprite:`spark`,motion:`burst`},panic:{sprite:`sigil`,motion:`spin`,hue:300},curse:{sprite:`sigil`,motion:`spin`,hue:220},stun:{sprite:`impact`,motion:`burst`},petrify:{sprite:`crystals`,motion:`burst`},death:{sprite:`smoke`,motion:`puff`},head:{sprite:`hook`,motion:`spin`},arm:{sprite:`hook`,motion:`spin`},leg:{sprite:`hook`,motion:`spin`}},ap=520,op=class{el=H(`div`,{class:`fx-layer`});reduced=_l();play(e,t,n){if(!e||this.reduced)return;let{x:r,y:i,size:a}=this.centerOf(e),o=H(`img`,{class:`fx fx-${t.motion}`,src:lu(`fx/${t.sprite}.png`),alt:``,style:`left:${r}px;top:${i}px;--s:${a}px;--d:${ap/n}ms;${t.hue?`filter:hue-rotate(${t.hue}deg)`:``}`});o.onerror=()=>o.remove(),this.el.append(o),window.setTimeout(()=>o.remove(),ap/n+80)}pop(e,t,n,r){if(!e)return;let{x:i,y:a}=this.centerOf(e),o=(Math.random()-.5)*24,s=H(`div`,{class:`pop pop-${n}`,style:`left:${i+o}px;top:${a}px;--d:${900/r}ms`},t);this.el.append(s),window.setTimeout(()=>s.remove(),900/r+60)}centerOf(e){let t=e.getBoundingClientRect(),n=this.el.getBoundingClientRect();return{x:t.left-n.left+t.width/2,y:t.top-n.top+t.height*.45,size:Math.max(72,Math.min(220,Math.max(t.width,t.height)*.9))}}};function sp(e,t){if(_l())return;let n=t?`shake-strong`:`shake`;e.classList.remove(`shake`,`shake-strong`),e.offsetWidth,e.classList.add(n)}var cp=`#f6efdc`,lp=`#1a1720`,J={up:`#3f6f78`,down:`#3f6f78`,pole:`#2f7f95`,shortcut:`#3f6f78`,door:`#8a5a2b`,locked:`#8a5a2b`,secret:`#55606e`,chest:`#c98a2b`,opened:`#5d5348`,loot:`#b07a2a`,take:`#4f8a3a`,mine:`#6d7c96`,chop:`#7d5230`,spring:`#2f78b0`,foe:`#b8443a`,boss:`#8e1f2a`,danger:`#c0602a`,hazard:`#6a7d2e`,event:`#7a5fa0`,note:`#cdbf9a`,npc:`#4f7fb0`,star:`#d6a634`,cross:`#4a4652`,question:`#7a5fa0`,warp:`#5a4fb0`,pit:`#3a3440`,arrowN:`#3f6f78`,arrowE:`#3f6f78`,arrowS:`#3f6f78`,arrowW:`#3f6f78`,lever:`#6a6470`,key:`#b08a2a`,gem:`#2f8f8a`,trap:`#9a3a2e`,dark:`#262234`,skull:`#55505e`,eye:`#8a4f8a`,exclaim:`#c0602a`,heart:`#b84a6a`,camp:`#4f7a3a`,scroll:`#9a7a4a`,flag:`#b8443a`,n1:`#4a4652`,n2:`#4a4652`,n3:`#4a4652`,n4:`#4a4652`,n5:`#4a4652`,n6:`#4a4652`,n7:`#4a4652`,n8:`#4a4652`,n9:`#4a4652`,lA:`#5e5070`,lB:`#5e5070`,lC:`#5e5070`,lD:`#5e5070`,lE:`#5e5070`,lF:`#5e5070`,dotRed:`#c8484a`,dotBlue:`#3f78c0`,dotGreen:`#4f9a4a`,dotGold:`#d6a634`},up=[{id:`travel`,icons:[`up`,`down`,`pole`,`shortcut`,`warp`,`door`,`locked`,`secret`,`lever`,`pit`,`arrowN`,`arrowE`,`arrowS`,`arrowW`]},{id:`loot`,icons:[`chest`,`opened`,`loot`,`key`,`gem`,`take`,`mine`,`chop`,`spring`,`camp`]},{id:`danger`,icons:[`foe`,`boss`,`danger`,`hazard`,`trap`,`dark`,`skull`,`eye`]},{id:`notes`,icons:[`event`,`npc`,`scroll`,`note`,`exclaim`,`question`,`star`,`heart`,`flag`,`cross`]},{id:`marks`,icons:[`n1`,`n2`,`n3`,`n4`,`n5`,`n6`,`n7`,`n8`,`n9`,`lA`,`lB`,`lC`,`lD`,`lE`,`lF`,`dotRed`,`dotBlue`,`dotGreen`,`dotGold`]}];function Y(e,t,n=!0){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),n&&e.closePath()}function X(e,t,n,r){e.beginPath(),e.arc(t,n,r,0,Math.PI*2)}function dp(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function Z(e,t){e.font=`bold 0.78px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,0,.04)}function fp(e,t){e.save(),e.rotate(t),Y(e,[[0,-.36],[.28,-.04],[.1,-.04],[.1,.32],[-.1,.32],[-.1,-.04],[-.28,-.04]]),e.fill(),e.restore()}function n(e){e.lineWidth=.08,X(e,0,0,.2),e.stroke(),X(e,0,0,.08),e.fill()}function pp(e,t){Y(e,t?[[-.3,.28],[-.3,.12],[-.1,.12],[-.1,-.04],[.1,-.04],[.1,-.2],[.3,-.2],[.3,.28]]:[[-.3,.28],[-.3,-.2],[-.1,-.2],[-.1,-.04],[.1,-.04],[.1,.12],[.3,.12],[.3,.28]]),e.fill()}function mp(e,t){e.fillRect(-.3,-.02,.6,.28),t?(Y(e,[[-.3,-.04],[-.22,-.3],[.3,-.3],[.3,-.04]]),e.globalAlpha*=.6,e.fill(),e.globalAlpha/=.6):(dp(e,-.3,-.26,.6,.2,.08),e.fill(),e.fillStyle=lp,e.fillRect(-.3,-.06,.6,.05),e.fillRect(-.04,-.1,.08,.12))}var hp={up:e=>{pp(e,!0),Y(e,[[-.3,-.1],[-.18,-.3],[-.06,-.1]]),e.fill()},down:e=>{pp(e,!1),Y(e,[[.06,-.3],[.18,-.12],[.3,-.3]]),e.fill()},chest:e=>mp(e,!1),opened:e=>mp(e,!0),loot:e=>{X(e,0,.08,.24),e.fill(),Y(e,[[-.12,-.18],[0,-.1],[.12,-.18],[.08,-.32],[-.08,-.32]]),e.fill()},take:e=>{e.lineWidth=.07,Y(e,[[0,.32],[0,-.05]],!1),e.stroke(),e.beginPath(),e.ellipse(-.14,-.08,.16,.08,-.7,0,Math.PI*2),e.ellipse(.14,-.16,.16,.08,.7,0,Math.PI*2),e.fill(),X(e,0,-.3,.07),e.fill()},mine:e=>{Y(e,[[0,-.34],[.26,-.08],[.14,.3],[-.14,.3],[-.26,-.08]]),e.fill(),e.strokeStyle=J.mine,e.lineWidth=.05,Y(e,[[-.26,-.08],[0,.02],[.26,-.08]],!1),e.stroke(),Y(e,[[0,.02],[0,.3]],!1),e.stroke()},chop:e=>{Y(e,[[0,-.36],[.22,-.02],[.1,-.02],[.28,.2],[-.28,.2],[-.1,-.02],[-.22,-.02]]),e.fill(),e.fillRect(-.05,.2,.1,.14)},foe:e=>{X(e,0,.04,.24),e.fill(),Y(e,[[-.22,-.06],[-.32,-.34],[-.08,-.18]]),e.fill(),Y(e,[[.22,-.06],[.32,-.34],[.08,-.18]]),e.fill(),e.fillStyle=J.foe,X(e,-.09,.02,.05),e.fill(),X(e,.09,.02,.05),e.fill()},boss:e=>{Y(e,[[-.28,-.08],[-.28,-.34],[-.14,-.2],[0,-.36],[.14,-.2],[.28,-.34],[.28,-.08]]),e.fill(),X(e,0,.1,.22),e.fill(),e.fillStyle=J.boss,X(e,-.08,.08,.055),e.fill(),X(e,.08,.08,.055),e.fill()},danger:e=>{Y(e,[[0,-.34],[.34,.28],[-.34,.28]]),e.fill(),e.fillStyle=J.danger,e.fillRect(-.035,-.12,.07,.24),X(e,0,.2,.04),e.fill()},hazard:e=>{e.beginPath(),e.ellipse(0,.2,.32,.1,0,0,Math.PI*2),e.fill(),X(e,-.12,-.04,.09),e.fill(),X(e,.1,-.16,.07),e.fill(),X(e,.02,-.32,.045),e.fill()},event:e=>{Y(e,[[0,-.36],[.09,-.09],[.36,0],[.09,.09],[0,.36],[-.09,.09],[-.36,0],[-.09,-.09]]),e.fill()},note:e=>{e.fillStyle=lp;for(let t of[-.18,0,.18])e.fillRect(-.26,t-.03,t===.18?.34:.52,.06)},pole:e=>{e.fillRect(-.03,-.36,.06,.7),e.fillRect(-.18,-.36,.36,.06),dp(e,.04,-.26,.24,.3,.05),e.fill(),e.fillStyle=`#7fe0f0`,X(e,.16,-.1,.07),e.fill(),e.fillStyle=cp,e.fillRect(-.16,.3,.32,.06)},shortcut:e=>{e.lineWidth=.09,e.beginPath(),e.arc(0,.04,.22,Math.PI*.95,Math.PI*2.25),e.stroke(),Y(e,[[.06,.1],[.34,.1],[.2,.34]]),e.fill()},spring:e=>{e.beginPath(),e.moveTo(0,-.36),e.bezierCurveTo(.12,-.14,.26,0,.26,.1),e.arc(0,.1,.26,0,Math.PI),e.bezierCurveTo(-.26,0,-.12,-.14,0,-.36),e.fill()},door:e=>{dp(e,-.22,-.34,.44,.68,.1),e.fill(),e.fillStyle=J.door,X(e,.1,.04,.05),e.fill()},locked:e=>{e.lineWidth=.08,e.beginPath(),e.arc(0,-.08,.15,Math.PI,0),e.lineTo(.15,0),e.moveTo(-.15,0),e.lineTo(-.15,-.08),e.stroke(),dp(e,-.25,-.02,.5,.36,.06),e.fill(),e.fillStyle=J.locked,e.fillRect(-.035,.08,.07,.14)},secret:e=>{for(let[t,n,r]of[[-.34,-.3,.32],[.02,-.3,.32],[-.34,-.08,.16],[-.14,-.08,.32],[.22,-.08,.12],[-.34,.14,.32],[.02,.14,.32]])e.fillRect(t,n,r,.18);e.strokeStyle=lp,e.lineWidth=.07,Y(e,[[.04,-.36],[-.06,-.1],[.08,.04],[-.04,.36]],!1),e.stroke()},npc:e=>{X(e,0,-.14,.14),e.fill(),e.beginPath(),e.moveTo(-.28,.34),e.quadraticCurveTo(-.26,.04,0,.04),e.quadraticCurveTo(.26,.04,.28,.34),e.closePath(),e.fill()},star:e=>{let t=[];for(let e=0;e<10;e++){let n=e%2?.15:.36,r=-Math.PI/2+e*Math.PI/5;t.push([Math.cos(r)*n,Math.sin(r)*n+.03])}Y(e,t),e.fill()},cross:e=>{e.lineWidth=.12,e.lineCap=`round`,Y(e,[[-.22,-.22],[.22,.22]],!1),e.stroke(),Y(e,[[.22,-.22],[-.22,.22]],!1),e.stroke()},question:e=>Z(e,`?`),warp:e=>{e.lineWidth=.07,e.beginPath();for(let t=0;t<=40;t++){let n=t*.42,r=.02+t*.008,i=Math.cos(n)*r,a=Math.sin(n)*r;t?e.lineTo(i,a):e.moveTo(i,a)}e.stroke()},pit:e=>{e.beginPath(),e.ellipse(0,.04,.32,.22,0,0,Math.PI*2),e.fill(),e.fillStyle=lp,e.beginPath(),e.ellipse(0,.08,.24,.14,0,0,Math.PI*2),e.fill()},arrowN:e=>fp(e,0),arrowE:e=>fp(e,Math.PI/2),arrowS:e=>fp(e,Math.PI),arrowW:e=>fp(e,-Math.PI/2),lever:e=>{e.fillRect(-.28,.18,.56,.14),e.lineWidth=.08,e.lineCap=`round`,Y(e,[[0,.2],[.18,-.22]],!1),e.stroke(),X(e,.19,-.25,.09),e.fill()},key:e=>{e.lineWidth=.08,X(e,-.16,-.14,.13),e.stroke(),e.fillRect(-.08,-.06,.42,.08),e.fillRect(.18,.02,.06,.12),e.fillRect(.28,.02,.06,.16)},gem:e=>{Y(e,[[-.3,-.1],[-.16,-.3],[.16,-.3],[.3,-.1],[0,.34]]),e.fill(),e.strokeStyle=J.gem,e.lineWidth=.04,Y(e,[[-.3,-.1],[.3,-.1]],!1),e.stroke(),Y(e,[[-.1,-.1],[0,.34],[.1,-.1]],!1),e.stroke()},trap:e=>{e.fillRect(-.34,.2,.68,.1);for(let t of[-.22,0,.22])Y(e,[[t-.1,.2],[t,-.3],[t+.1,.2]]),e.fill()},dark:e=>{e.beginPath(),e.arc(0,0,.3,0,Math.PI*2),e.fill(),e.fillStyle=J.dark,e.beginPath(),e.arc(.13,-.08,.26,0,Math.PI*2),e.fill()},skull:e=>{X(e,0,-.06,.26),e.fill(),e.fillRect(-.14,.12,.28,.18),e.fillStyle=J.skull,X(e,-.1,-.06,.07),e.fill(),X(e,.1,-.06,.07),e.fill(),e.fillRect(-.02,.18,.04,.12)},eye:e=>{e.beginPath(),e.moveTo(-.36,0),e.quadraticCurveTo(0,-.34,.36,0),e.quadraticCurveTo(0,.34,-.36,0),e.fill(),e.fillStyle=J.eye,X(e,0,0,.12),e.fill(),e.fillStyle=lp,X(e,0,0,.05),e.fill()},exclaim:e=>Z(e,`!`),heart:e=>{e.beginPath(),e.moveTo(0,.32),e.bezierCurveTo(-.44,.02,-.26,-.4,0,-.14),e.bezierCurveTo(.26,-.4,.44,.02,0,.32),e.fill()},camp:e=>{Y(e,[[0,-.34],[.34,.28],[-.34,.28]]),e.fill(),e.fillStyle=J.camp,Y(e,[[0,-.02],[.12,.28],[-.12,.28]]),e.fill()},scroll:e=>{e.fillRect(-.2,-.26,.4,.52),X(e,-.2,-.26,.07),e.fill(),X(e,.2,.26,.07),e.fill(),e.fillStyle=J.scroll;for(let t of[-.12,0,.12])e.fillRect(-.12,t-.02,.24,.04)},flag:e=>{e.fillRect(-.22,-.34,.06,.68),Y(e,[[-.16,-.34],[.3,-.18],[-.16,-.02]]),e.fill()},n1:e=>Z(e,`1`),n2:e=>Z(e,`2`),n3:e=>Z(e,`3`),n4:e=>Z(e,`4`),n5:e=>Z(e,`5`),n6:e=>Z(e,`6`),n7:e=>Z(e,`7`),n8:e=>Z(e,`8`),n9:e=>Z(e,`9`),lA:e=>Z(e,`A`),lB:e=>Z(e,`B`),lC:e=>Z(e,`C`),lD:e=>Z(e,`D`),lE:e=>Z(e,`E`),lF:e=>Z(e,`F`),dotRed:n,dotBlue:n,dotGreen:n,dotGold:n};function gp(e,t,n,r,i){e.save(),e.translate(n,r),e.scale(i,i),e.fillStyle=J[t],dp(e,-.44,-.44,.88,.88,.2),e.fill(),e.strokeStyle=`rgba(14,13,18,0.9)`,e.lineWidth=Math.max(.06,1.2/i),e.stroke();let a=t===`note`?lp:cp;e.fillStyle=a,e.strokeStyle=a,e.lineJoin=`round`,hp[t](e),e.restore()}function _p(e,t){let n=document.createElement(`canvas`),r=Math.min(3,window.devicePixelRatio||1);n.width=n.height=Math.round(t*r),n.style.width=n.style.height=`${t}px`,n.className=`map-icon`;let i=n.getContext(`2d`);return i.scale(r,r),gp(i,e,t/2,t/2,t),n}var em=[``,`#4a4652`,`#5e7c78`,`#8c3b2e`,`#6b7a3a`],tm=12,nm=64,rm=62,im=2.4,am=8,om=.38;function sm(e,t){let n=[],r=Math.max(Math.abs(t.cx-e.cx),Math.abs(t.cy-e.cy));for(let i=1;i<=r;i++)n.push({cx:Math.round(e.cx+(t.cx-e.cx)*i/r),cy:Math.round(e.cy+(t.cy-e.cy)*i/r)});return n}var cm=class{getMap;getDungeon;onChange;canvas;tool=`floor`;icon=`chest`;edgeTool=B.door;paint=1;follow=!0;ctx;cell=22;sized=!1;ox=0;oy=0;pointers=new Map;gesture=null;touch=null;undoStack=[];dpr=1;constructor(e,t,n){this.getMap=e,this.getDungeon=t,this.onChange=n,this.canvas=document.createElement(`canvas`),this.canvas.className=`mapview`,this.ctx=this.canvas.getContext(`2d`),this.canvas.addEventListener(`pointerdown`,e=>this.down(e)),this.canvas.addEventListener(`pointermove`,e=>this.move(e)),this.canvas.addEventListener(`pointerup`,e=>this.up(e)),this.canvas.addEventListener(`pointercancel`,e=>this.cancel(e))}resize(e,t){if(this.dpr=Math.min(3,window.devicePixelRatio||1),this.canvas.width=Math.round(e*this.dpr),this.canvas.height=Math.round(t*this.dpr),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,!this.sized){let n=this.getMap();this.cell=Math.max(22,Math.floor(Math.min(e,t)/Math.max(n.width,n.height))),this.sized=!0}this.centerOnParty()}centerOnParty(){let e=this.getDungeon(),t=this.getMap(),n=e?e.x+.5:t.width/2,r=e?e.y+.5:t.height/2;this.ox=this.width/2-n*this.cell,this.oy=this.height/2-r*this.cell,this.draw()}zoom(e){let t=this.width/2,n=this.height/2,r=Math.max(tm,Math.min(nm,this.cell*e));this.ox=t-(t-this.ox)/this.cell*r,this.oy=n-(n-this.oy)/this.cell*r,this.cell=r,this.draw()}undo(){let e=this.undoStack.pop();e&&(Object.assign(this.getMap(),e),this.onChange(),this.draw())}get canUndo(){return this.undoStack.length>0}get width(){return this.canvas.width/this.dpr}get height(){return this.canvas.height/this.dpr}local(e){let t=this.canvas.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}down(e){this.canvas.setPointerCapture(e.pointerId);let t=this.local(e);if(this.pointers.set(e.pointerId,t),this.pointers.size===2){this.revertStroke();let[e,t]=[...this.pointers.values()];this.gesture={kind:`pinch`,startX:(e.x+t.x)/2,startY:(e.y+t.y)/2,ox:this.ox,oy:this.oy,dist:Math.hypot(e.x-t.x,e.y-t.y),scale:this.cell,moved:!0,changed:!1},this.touch=null,this.draw()}else this.pointers.size>2||(this.gesture={kind:this.tool===`pan`?`pan`:`tool`,startX:t.x,startY:t.y,ox:this.ox,oy:this.oy,moved:!1,changed:!1},this.gesture.kind===`tool`&&(this.gesture.snapshot=ta(this.getMap()),this.touch=e.pointerType===`mouse`?null:t,this.startStroke(t.x,t.y),this.draw()))}move(e){if(!this.pointers.has(e.pointerId)||!this.gesture)return;let t=this.local(e);this.pointers.set(e.pointerId,t);let n=this.gesture;if(n.kind===`pinch`&&this.pointers.size>=2){let[e,t]=[...this.pointers.values()],r={x:(e.x+t.x)/2,y:(e.y+t.y)/2},i=Math.max(tm,Math.min(nm,n.scale*Math.hypot(e.x-t.x,e.y-t.y)/n.dist));this.ox=r.x-(n.startX-n.ox)/n.scale*i,this.oy=r.y-(n.startY-n.oy)/n.scale*i,this.cell=i,this.follow=!1,this.draw()}else n.kind===`pan`?(this.ox=n.ox+t.x-n.startX,this.oy=n.oy+t.y-n.startY,this.follow=!1,this.draw()):n.kind===`tool`&&(Math.hypot(t.x-n.startX,t.y-n.startY)>am&&(n.moved=!0),this.touch&&=t,this.continueStroke(t.x,t.y),this.draw())}up(e){if(!this.pointers.has(e.pointerId))return;let t=this.local(e);if(this.pointers.delete(e.pointerId),this.pointers.size>0)return;let n=this.gesture;n?.kind===`tool`&&(this.finishStroke(t.x,t.y),n.changed&&(this.undoStack.push(n.snapshot),this.undoStack.length>60&&this.undoStack.shift(),this.onChange())),this.gesture=null,this.touch=null,this.draw()}cancel(e){this.pointers.delete(e.pointerId),this.pointers.size>0||(this.revertStroke(),this.gesture=null,this.touch=null,this.draw())}revertStroke(){let e=this.gesture;e?.kind===`tool`&&e.snapshot&&(e.changed&&Object.assign(this.getMap(),ta(e.snapshot)),e.changed=!1)}startStroke(e,t){let n=this.gesture;switch(this.tool){case`floor`:case`erase`:{let r=this.cellAt(e,t);n.lastCell=r??void 0,r&&this.paintCell(r,!0),n.target=r?{kind:`cell`,...r}:null;break}case`wall`:n.lastVertex=this.vertexNear(e,t,1)??void 0,n.target=this.edgeTarget(e,t);break;case`edge`:n.target=this.edgeTarget(e,t);break;case`icon`:n.target=this.cellTarget(e,t)}}continueStroke(e,t){let n=this.gesture;switch(this.tool){case`floor`:case`erase`:{let r=this.cellAt(e,t);if(!r)return;let i=n.lastCell?sm(n.lastCell,r):[r];for(let e of i)this.paintCell(e,!1);n.lastCell=r,n.target={kind:`cell`,...r};break}case`wall`:n.moved?this.traceWall(e,t):n.target=this.edgeTarget(e,t);break;case`edge`:n.target=this.edgeTarget(e,t);break;case`icon`:n.target=this.cellTarget(e,t)}}finishStroke(e,t){let n=this.gesture,r=this.getMap();if(this.tool===`wall`&&!n.moved){let i=this.edgeTarget(e,t)??n.target;i?.kind===`edge`&&(gi(r,i.ref,hi(r,i.ref)===B.wall?B.none:B.wall),n.changed=!0)}else if(this.tool===`edge`&&n.target?.kind===`edge`)gi(r,n.target.ref,this.nextEdgeMark(hi(r,n.target.ref))),n.changed=!0;else if(this.tool===`icon`&&n.target?.kind===`cell`){let e=n.target.cy*r.width+n.target.cx;ea(r,n.target.cx,n.target.cy,r.icons[e]===this.icon?null:this.icon),n.changed=!0}}nextEdgeMark(e){return this.edgeTool===B.oneWayNW?e===B.oneWayNW?B.oneWaySE:e===B.oneWaySE?B.none:B.oneWayNW:e===this.edgeTool?B.none:this.edgeTool}paintCell(e,t){let n=this.getMap(),r=this.gesture,i=e.cy*n.width+e.cx;this.tool===`erase`?((n.cells[i]||n.icons[i])&&(r.changed=!0),function(e,t,n){_i(e,t,n,0),ea(e,t,n,null)}(n,e.cx,e.cy)):(t&&(r.value=n.cells[i]===this.paint?0:this.paint),n.cells[i]!==r.value&&(r.changed=!0),_i(n,e.cx,e.cy,r.value))}traceWall(e,t){let n=this.gesture,r=this.getMap(),i=this.vertexNear(e,t,om);if(!i)return;if(!n.lastVertex){n.lastVertex=i;return}let{vx:a,vy:o}=n.lastVertex;for(;a!==i.vx||o!==i.vy;){let e=i.vx-a,t=i.vy-o,s=Math.abs(e)>=Math.abs(t),c=s?this.hEdgeRef(Math.min(a,a+Math.sign(e)),o):this.vEdgeRef(a,Math.min(o,o+Math.sign(t)));s?a+=Math.sign(e):o+=Math.sign(t),c&&(n.value===void 0&&(n.value=hi(r,c)===B.wall?B.none:B.wall),hi(r,c)!==n.value&&(n.changed=!0),gi(r,c,n.value),n.target={kind:`edge`,ref:c})}n.lastVertex=i}hEdgeRef(e,t){let n=this.getMap();return e>=0&&e<n.width&&t>=0&&t<=n.height?{axis:`h`,index:t*n.width+e}:null}vEdgeRef(e,t){let n=this.getMap();return e>=0&&e<=n.width&&t>=0&&t<n.height?{axis:`v`,index:t*(n.width+1)+e}:null}vertexNear(e,t,n){let r=this.getMap(),i=(e-this.ox)/this.cell,a=(t-this.oy)/this.cell,o=Math.round(i),s=Math.round(a);return o<0||s<0||o>r.width||s>r.height?null:Math.hypot(i-o,a-s)<=n?{vx:o,vy:s}:null}cellAt(e,t){let n=this.getMap(),r=Math.floor((e-this.ox)/this.cell),i=Math.floor((t-this.oy)/this.cell);return r>=0&&i>=0&&r<n.width&&i<n.height?{cx:r,cy:i}:null}cellTarget(e,t){let n=this.cellAt(e,t);return n?{kind:`cell`,...n}:null}edgeTarget(e,t){let n=(e-this.ox)/this.cell,r=(t-this.oy)/this.cell,i=n-Math.floor(n),a=r-Math.floor(r),o=Math.min(i,1-i)<Math.min(a,1-a)?this.vEdgeRef(Math.round(n),Math.floor(r)):this.hEdgeRef(Math.floor(n),Math.round(r));return o?{kind:`edge`,ref:o}:null}draw(){let{ctx:e}=this,t=this.getDungeon();if(this.follow&&t&&!this.gesture){let e=this.ox+(t.x+.5)*this.cell,n=this.oy+(t.y+.5)*this.cell;(e<this.width*.2||e>this.width*.8||n<this.height*.2||n>this.height*.8)&&(this.ox+=this.width/2-e,this.oy+=this.height/2-n)}e.setTransform(this.dpr,0,0,this.dpr,0,0),e.fillStyle=`#16141b`,e.fillRect(0,0,this.width,this.height);let n={ox:this.ox,oy:this.oy,cell:this.cell};this.drawScene(n),this.drawTarget(n),this.touch&&this.drawLoupe(this.touch)}loupeCenter(e){let t=e=>Math.max(66,Math.min(this.width-rm-4,e));if(e.y-96-rm>=0)return{x:t(e.x),y:e.y-96};let n=e.x>this.width/2?-1:1;return{x:t(e.x+n*96),y:Math.max(66,Math.min(this.height-rm-4,e.y))}}drawLoupe(e){let{ctx:t}=this,n=this.loupeCenter(e),r=this.cell*im,i=(e.x-this.ox)/this.cell,a=(e.y-this.oy)/this.cell,o={ox:n.x-i*r,oy:n.y-a*r,cell:r};t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.beginPath(),t.arc(n.x,n.y,rm,0,Math.PI*2),t.clip(),t.fillStyle=`#16141b`,t.fillRect(n.x-rm,n.y-rm,124,124),this.drawScene(o),this.drawTarget(o),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.strokeStyle=`rgba(255,243,224,0.85)`,t.lineWidth=1,t.beginPath(),t.moveTo(n.x-7,n.y),t.lineTo(n.x+7,n.y),t.moveTo(n.x,n.y-7),t.lineTo(n.x,n.y+7),t.stroke(),t.restore(),t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.strokeStyle=`#f2a541`,t.lineWidth=3,t.beginPath(),t.arc(n.x,n.y,rm,0,Math.PI*2),t.stroke(),t.restore()}drawTarget(e){let t=this.gesture?.kind===`tool`?this.gesture.target:null;if(!t)return;let{ctx:n}=this,r=this.getMap(),i=e.cell;if(n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.translate(e.ox,e.oy),n.strokeStyle=`#ffd27a`,n.shadowColor=`#f2a541`,n.shadowBlur=6,t.kind===`cell`)n.lineWidth=2,n.strokeRect(t.cx*i+1,t.cy*i+1,i-2,i-2);else{if(n.lineWidth=Math.max(3,i/6),n.lineCap=`round`,n.globalAlpha=.75,n.beginPath(),t.ref.axis===`h`){let e=t.ref.index%r.width,a=Math.floor(t.ref.index/r.width);n.moveTo(e*i+2,a*i),n.lineTo((e+1)*i-2,a*i)}else{let e=t.ref.index%(r.width+1),a=Math.floor(t.ref.index/(r.width+1));n.moveTo(e*i,a*i+2),n.lineTo(e*i,(a+1)*i-2)}n.stroke()}n.restore()}drawEdge(e,t,n,r,i,a,o){let{ctx:s}=this;if(e===B.none)return;if(e===B.wall){s.strokeStyle=`#d8cdb4`,s.lineWidth=Math.max(2,t/9),s.beginPath(),s.moveTo(n,r),s.lineTo(i,a),s.stroke();return}let c=(n+i)/2,l=(r+a)/2;if(e===B.secret){s.strokeStyle=`#7fd6e0`,s.lineWidth=Math.max(2,t/9),s.setLineDash([t/8,t/10]),s.beginPath(),s.moveTo(n,r),s.lineTo(i,a),s.stroke(),s.setLineDash([]);return}let u=t*.5,d=Math.max(3,t/6);if(s.fillStyle=e===B.door?`#f2a541`:e===B.locked?`#c8484a`:`#7fd6e0`,o?s.fillRect(c-u/2,l-d/2,u,d):s.fillRect(c-d/2,l-u/2,d,u),e===B.locked)s.fillStyle=`#0e0d12`,o?s.fillRect(c-d*.25,l-d/2,d*.5,d):s.fillRect(c-d/2,l-d*.25,d,d*.5);else if(e!==B.door){s.fillStyle=`#0e0d12`,s.font=`${Math.round(t*.4)}px sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`;let n=e===B.oneWayNW;s.fillText(o?n?`↑`:`↓`:n?`←`:`→`,c,l)}}drawScene(e){let{ctx:t}=this,n=this.getMap(),r=this.getDungeon(),i=e.cell;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.translate(e.ox,e.oy),t.fillStyle=`#1e1b24`,t.fillRect(0,0,n.width*i,n.height*i);for(let e=0;e<n.height;e++)for(let r=0;r<n.width;r++){let a=n.cells[e*n.width+r];a&&(t.fillStyle=em[a],t.fillRect(r*i,e*i,i,i))}t.fillStyle=`rgba(216,205,180,0.18)`;for(let e=0;e<=n.height;e++)for(let r=0;r<=n.width;r++)t.fillRect(r*i-1,e*i-1,2,2);for(let e=0;e<=n.height;e++)for(let t=0;t<n.width;t++)this.drawEdge(n.hEdges[e*n.width+t],i,t*i,e*i,(t+1)*i,e*i,!0);for(let e=0;e<n.height;e++)for(let t=0;t<=n.width;t++)this.drawEdge(n.vEdges[e*(n.width+1)+t],i,t*i,e*i,t*i,(e+1)*i,!1);for(let[e,r]of Object.entries(n.icons)){let a=Number(e)%n.width,o=Math.floor(Number(e)/n.width);gp(t,r,a*i+i/2,o*i+i/2,i*.9)}r&&this.drawActors(r,i)}drawActors(e,t){let{ctx:n}=this;for(let r of e.foes){let e=n.createRadialGradient(r.x*t+t/2,r.y*t+t/2,0,r.x*t+t/2,r.y*t+t/2,t*.45);e.addColorStop(0,`#ff8a5a`),e.addColorStop(1,`rgba(200,72,74,0)`),n.fillStyle=e,n.fillRect(r.x*t,r.y*t,t,t),(r.alert??0)>0&&(n.strokeStyle=`#ff5a4a`,n.lineWidth=Math.max(1.5,t/12),n.beginPath(),n.arc(r.x*t+t/2,r.y*t+t/2,t*.42,0,Math.PI*2),n.stroke())}n.save(),n.translate(e.x*t+t/2,e.y*t+t/2),n.rotate(e.dir*Math.PI/2),n.fillStyle=`#f2a541`,n.strokeStyle=`#0e0d12`,n.lineWidth=1.5,n.beginPath(),n.moveTo(0,-t*.38),n.lineTo(t*.3,t*.3),n.lineTo(0,t*.14),n.lineTo(-t*.3,t*.3),n.closePath(),n.fill(),n.stroke(),n.restore()}},$=64,lm=.66,um=9;function dm(e,t){let n=parseInt(e.slice(1),16),r=e=>Math.max(0,Math.min(255,Math.round(e*t)));return`rgb(${r(n>>16)},${r(n>>8&255)},${r(n&255)})`}function fm(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=$;let i=r.getContext(`2d`),a=n,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;i.fillStyle=e.wall,i.fillRect(0,0,$,$);let s=e.pattern===`tile`?4:e.pattern===`bone`?6:5,c=$/s;for(let t=0;t<s;t++){let n=t%2?$/4:0;for(let r=-1;r<3;r++){let a=$/2*r+n;i.fillStyle=dm(e.wall,.8+o()*.45),i.fillRect(a+1,t*c+1,$/2-2,c-2)}}i.strokeStyle=dm(e.wall,.45);for(let e=0;e<14;e++){i.beginPath();let e=o()*$,t=o()*$;i.moveTo(e,t),i.lineTo(e+(o()-.5)*12,t+o()*10),i.stroke()}if(e.pattern===`roots`||e.pattern===`wax`){i.strokeStyle=e.pattern===`roots`?dm(e.wallAccent,.8):`rgba(216,205,180,0.55)`,i.lineWidth=2;for(let e=0;e<4;e++){i.beginPath();let e=o()*$;i.moveTo(e,0);for(let t=0;t<=$;t+=8)i.lineTo(e+=(o()-.5)*6,t);i.stroke()}}return t!==`wall`&&(i.fillStyle=t===`door`?`#2b1f17`:`#1d2422`,i.fillRect(12,8,40,56),i.strokeStyle=t===`door`?`#f2a541`:e.wallAccent,i.lineWidth=2,i.strokeRect(12,8,40,56),i.fillStyle=t===`door`?`#f2a541`:e.wallAccent,t===`door`?i.fillRect(44,36,4,4):(i.beginPath(),i.moveTo(32,18),i.lineTo(44,34),i.lineTo(20,34),i.fill(),i.fillRect(28,34,8,16))),r}var pm=128;function mm(e,t){let n=document.createElement(`canvas`);n.width=n.height=pm;let r=n.getContext(`2d`);return r.drawImage(e,0,0,pm,pm),t?.(r),n}function hm(e){let t=e.canvas.width/64;e.fillStyle=`#2a2622`,e.fillRect(4*t,28*t,56*t,9*t),e.fillStyle=`#6d655c`,e.fillRect(4*t,28*t,56*t,2*t),e.fillStyle=`#8c3b2e`;for(let n of[10,50])e.fillRect((n-2)*t,26*t,5*t,13*t)}function gm(e){let t=e.canvas.width/64;e.fillStyle=`rgba(8,7,10,0.92)`,e.beginPath(),e.moveTo(24*t,64*t),e.lineTo(26*t,22*t),e.lineTo(32*t,10*t),e.lineTo(39*t,24*t),e.lineTo(41*t,64*t),e.closePath(),e.fill()}function _m(e,t){let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height;let r=n.getContext(`2d`);return r.drawImage(e,0,0),t(r),n}function eh(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=lu(e)})}function th(e,t){switch(e){case`door`:return`door`;case`oneway`:return`oneway`;case`locked`:return t?`door`:`locked`;case`secret`:return t?`secretOpen`:`secret`;default:return`wall`}}var nh={chest:{sprite:`chest`,size:.42,shadow:.75},upstairs:{sprite:`stairs_up`,size:.9,shadow:.5},downstairs:{sprite:`stairs_down`,size:.95,flat:!0},mine:{sprite:`mine`,size:.6,shadow:.8},take:{sprite:`take`,size:.42,shadow:.7},chop:{sprite:`chop`,size:.62,shadow:.7},spring:{sprite:`spring`,size:.6,shadow:.65,glow:`#6fb8e8`},pole:{sprite:`pole`,size:.95,shadow:.3,glow:`#7fd6e0`},event:{sprite:`event`,size:.6,flat:!0,glow:`#c8b8f0`},hazard:{sprite:`hazard`,size:.9,flat:!0},boss:{sprite:`boss_seal`,size:.62,shadow:.7,glow:`#c8484a`,dark:!0}},rh=class{content;getState;canvas;ctx;themeKey=``;textures=null;theme=null;zBuffer=new Float32Array;pose={x:0,y:0,angle:0};anim=null;frame=0;bob=0;ambient=0;motes=Array.from({length:22},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.004,vy:-.001-Math.random()*.003,r:.6+Math.random()*1.4,phase:Math.random()*Math.PI*2}));lastAmbient=0;constructor(e,t){this.content=e,this.getState=t,this.canvas=document.createElement(`canvas`),this.canvas.className=`view3d`,this.ctx=this.canvas.getContext(`2d`)}resize(e,t){let n=Math.min(2,window.devicePixelRatio||1)*.75;this.canvas.width=Math.max(160,Math.round(e*n)),this.canvas.height=Math.max(120,Math.round(t*n)),this.zBuffer=new Float32Array(this.canvas.width),this.draw()}setPose(e,t){if(!t){this.anim=null,this.pose=e,this.draw();return}let n={...e},r=n.angle-this.pose.angle;r>Math.PI&&(n={...n,angle:n.angle-Math.PI*2}),r<-Math.PI&&(n={...n,angle:n.angle+Math.PI*2}),this.anim={from:{...this.pose},to:n,start:performance.now(),duration:150},cancelAnimationFrame(this.frame);let i=()=>{if(!this.anim)return;let t=Math.min(1,(performance.now()-this.anim.start)/this.anim.duration),r=t*(2-t),{from:a}=this.anim,o=a.x!==n.x||a.y!==n.y;this.bob=o?Math.sin(t*Math.PI):0,this.pose={x:a.x+(n.x-a.x)*r,y:a.y+(n.y-a.y)*r,angle:a.angle+(n.angle-a.angle)*r},this.draw(),t<1?this.frame=requestAnimationFrame(i):(this.pose={...e},this.anim=null,this.bob=0,this.draw())};this.frame=requestAnimationFrame(i)}ensureTheme(e){let t=le(this.content,e);this.themeKey!==t.id&&(this.themeKey=t.id,this.theme=t.theme,this.textures=this.texturesFrom(fm(t.theme,`wall`,7+t.index),fm(t.theme,`door`,11+t.index),fm(t.theme,`oneway`,13+t.index)),this.loadWallArt(t.id,t.theme))}loadWallArt(e,t){eh(`walls/${e}.jpg`).then(n=>{this.themeKey===e&&this.textures&&(this.textures=this.texturesFrom(mm(n),this.textures.door,mm(n,function(e){return t=>{t.fillStyle=`rgba(14,13,18,0.55)`,t.fillRect(32,24,64,88),t.fillStyle=e,t.beginPath(),t.moveTo(64,36),t.lineTo(88,68),t.lineTo(40,68),t.fill(),t.fillRect(56,68,16,32)}}(t.wallAccent))),this.draw())},()=>{}),eh(`walls/${e}_door.jpg`).then(t=>{this.themeKey===e&&this.textures&&(this.textures=this.texturesFrom(this.textures.wall,mm(t),this.textures.oneway),this.draw())},()=>{})}texturesFrom(e,t,n){return{wall:e,door:t,oneway:n,locked:_m(t,hm),secret:_m(e,function(e){return t=>{let n=t.canvas.width/64;t.strokeStyle=`rgba(10,9,12,${e})`,t.lineWidth=1.6*n,t.beginPath(),t.moveTo(30*n,6*n),t.lineTo(34*n,20*n),t.lineTo(28*n,34*n),t.lineTo(35*n,48*n),t.lineTo(31*n,62*n),t.stroke(),t.strokeStyle=`rgba(127,214,224,${e*.35})`,t.lineWidth=.8*n,t.stroke()}}(.55)),secretOpen:_m(e,gm)}}startAmbient(){if(_l())return;let e=t=>{this.ambient=requestAnimationFrame(e),!this.canvas.isConnected||this.anim||t-this.lastAmbient<66||(this.lastAmbient=t,this.draw())};this.ambient=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.ambient),cancelAnimationFrame(this.frame)}draw(){let e=this.getState(),t=e.dungeon;if(!t)return;this.ensureTheme(t.floor);let n=this.content.floors[t.floor],r=e.floorProgress[t.floor],{ctx:i,canvas:a}=this,o=this.theme,s=a.width,c=a.height,l=c/2+this.bob*c*.018,u=i.createLinearGradient(0,0,0,l);u.addColorStop(0,o.ceiling),u.addColorStop(1,o.fog),i.fillStyle=u,i.fillRect(0,0,s,l);let d=i.createLinearGradient(0,l,0,c);d.addColorStop(0,o.fog),d.addColorStop(1,dm(o.floor,1.25)),i.fillStyle=d,i.fillRect(0,l,s,c-l),this.drawFloorGrid(o,s,c,l);let{x:f,y:p,angle:m}=this.pose,h=Math.sin(m),g=-Math.cos(m),_=Math.cos(m)*lm,v=Math.sin(m)*lm;for(let e=0;e<s;e++){let t=2*e/s-1,a=h+_*t,u=g+v*t,d=this.cast(n,r,f,p,a,u);if(this.zBuffer[e]=d.dist,!d.kind)continue;let m=c/Math.max(.05,d.dist),y=l-m/2,b=this.textures[d.kind],x=Math.min(b.width-1,Math.floor(d.u*b.width));i.drawImage(b,x,0,1,b.height,e,y,1,m),i.globalAlpha=Math.min(.92,d.dist/um+(d.side?.12:0)),i.fillStyle=o.fog,i.fillRect(e,y,1,m),i.globalAlpha=1}this.drawSprites(e,n,f,p,h,g,_,v);let y=performance.now()/1e3;this.drawMotes(s,c,y);let b=.1+Math.sin(y*7.3)*.012+Math.sin(y*13.1+1.7)*.008,x=i.createRadialGradient(s/2,c*.62,c*.15,s/2,c/2,Math.max(s,c)*(.75+b*.2));x.addColorStop(0,`rgba(242,165,65,${b.toFixed(3)})`),x.addColorStop(.5,`rgba(14,13,18,0)`),x.addColorStop(1,`rgba(14,13,18,0.85)`),i.fillStyle=x,i.fillRect(0,0,s,c)}drawMotes(e,t,n){let{ctx:r}=this;r.fillStyle=`#f2c27a`;for(let i of this.motes)i.x=(i.x+i.vx+Math.sin(n+i.phase)*8e-4+1)%1,i.y+=i.vy,i.y<0&&(i.y=1),r.globalAlpha=.15+.25*(.5+.5*Math.sin(n*2+i.phase)),r.beginPath(),r.arc(i.x*e,i.y*t,i.r*(t/300),0,Math.PI*2),r.fill();r.globalAlpha=1}drawFloorGrid(e,t,n,r){let{ctx:i}=this;i.strokeStyle=dm(e.floor,.6),i.globalAlpha=.35,i.lineWidth=1;for(let e=1;e<7;e++){let a=r+n/2/(e-.5+(this.pose.y+this.pose.x)%1*0);a>n||(i.beginPath(),i.moveTo(0,a),i.lineTo(t,a),i.stroke())}i.globalAlpha=1}cast(e,t,n,r,a,s){let c=Math.floor(n),l=Math.floor(r),u=Math.abs(1/(a||1e-9)),d=Math.abs(1/(s||1e-9)),f=a<0?-1:1,p=s<0?-1:1,m=(a<0?n-c:c+1-n)*u,h=(s<0?r-l:l+1-r)*d;for(let g=0;g<64;g++){let g=m<h,_=g?f>0?1:3:p>0?2:0,v=g?m:h;if(v>um)return{dist:um,kind:null,u:0,side:!1};if(!rg(e,c,l))return{dist:v,kind:`wall`,u:0,side:g};let y=i(e,c,l,_);if(y.kind!==`open`){let i=g?r+v*s:n+v*a,u=i-Math.floor(i);return{dist:v,kind:th(y.kind,!!t?.opened.includes(o(e,c,l,_))),u:(g?f>0:p<0)?u:1-u,side:g}}g?(m+=u,c+=f):(h+=d,l+=p)}return{dist:um,kind:null,u:0,side:!1}}drawSprites(e,t,n,r,i,a,o,s){let c=e.dungeon,l=this.visibleObjects(e,t);for(let e of c.foes)l.push({x:e.x+.5,y:e.y+.5,foe:e.enemy,alert:(e.alert??0)>0});l.sort((e,t)=>(t.x-n)**2+(t.y-r)**2-((e.x-n)**2+(e.y-r)**2));let{ctx:u,canvas:d}=this,f=d.width,p=d.height,m=p/2+this.bob*p*.018,h=1/(o*a-i*s),g=performance.now()/1e3;for(let e of l){let t=e.x-n,c=e.y-r,l=h*(a*t-i*c),d=h*(-s*t+o*c);if(d<=.2)continue;let _=p/d,v=Math.round(f/2*(1+l/d)),y=_*(e.foe?.9:e.object.size),b=Math.round(v-y/2),x=m+_/2-(e.object?.sink??0)*_,S=[];for(let e=Math.max(0,b);e<Math.min(f,b+y);e++)this.zBuffer[e]>d&&S.push(e);if(S.length===0)continue;u.save(),u.beginPath(),u.rect(S[0],0,S[S.length-1]-S[0]+1,p),u.clip();let ee=Math.max(.18,1-d/um);e.object?.glow&&this.drawGroundGlow(v,x,y,e.object.glow,ee,g),e.object?.flat||this.drawShadow(v,x,y*(e.object?.shadow??.6),ee),u.globalAlpha=ee*(e.object?.dim?.5:1);let te=e.foe?du(this.content.enemies[e.foe].sprite):this.objectImage(e.object.sprite);te.complete&&te.naturalWidth&&((e.foe||e.object?.dark)&&(u.filter=`brightness(0.75)`),u.drawImage(te,b,x-y,y,y),u.filter=`none`),u.restore(),e.alert&&this.drawAlertMark(v,x-y*1.02,y,g)}}drawAlertMark(e,t,n,r){let{ctx:i}=this,a=Math.max(8,n*.09)*(1+Math.sin(r*9)*.08);i.save(),i.globalAlpha=1,i.fillStyle=`#d8403a`,i.strokeStyle=`#140d0d`,i.lineWidth=Math.max(2,a*.22),i.beginPath(),i.arc(e,t,a,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=`#fff3e0`,i.font=`bold ${Math.round(a*1.5)}px sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`!`,e,t+a*.06),i.restore()}visibleObjects(e,t){let n=e.dungeon,r=e.floorProgress[t.number],i=[];for(let a=Math.max(0,n.y-6);a<=Math.min(t.height-1,n.y+6);a++)for(let o=Math.max(0,n.x-6);o<=Math.min(t.width-1,n.x+6);o++){if(o===n.x&&a===n.y)continue;let s=this.objectAt(e,t,r,Q(t,o,a));s&&i.push({x:o+.5,y:a+.5,object:s})}return i}objectAt(e,t,n,r){let i=t.cells[r];switch(i){case`chest`:return n?.chests.includes(r)?{...nh.chest,sprite:`chest_open`}:nh.chest;case`event`:return n?.events.includes(r)&&t.events[r]?.once?null:nh.event;case`boss`:return n?.bossDefeated?null:nh.boss;case`take`:case`mine`:case`chop`:return uo(n?.gathered[r],e.day,this.content)?{...nh[i],dim:!0}:nh[i];default:return nh[i]??null}}objectImage(e){return uu(`objects/${e}.png`)}drawShadow(e,t,n,r){let{ctx:i}=this;i.globalAlpha=.45*r,i.fillStyle=`#050407`,i.beginPath(),i.ellipse(e,t-n*.04,n/2,n*.1,0,0,Math.PI*2),i.fill(),i.globalAlpha=1}drawGroundGlow(e,t,n,r,i,a){let{ctx:o}=this,s=.75+.25*Math.sin(a*2.4);o.save(),o.translate(e,t-n*.05),o.scale(1,.25);let c=o.createRadialGradient(0,0,0,0,0,n*.6);c.addColorStop(0,r),c.addColorStop(1,`rgba(0,0,0,0)`),o.globalAlpha=.55*i*s,o.fillStyle=c,o.fillRect(-n,-n,n*2,n*2),o.restore()}},ih=[`N`,`E`,`S`,`W`],ah=[1,2,3,4],oh=[],sh=!1,ch=[{mark:B.door,icon:`door`},{mark:B.locked,icon:`locked`},{mark:B.secret,icon:`secret`},{mark:B.oneWayNW,icon:`arrowN`}],lh={ArrowUp:{type:`move`,move:`forward`},KeyW:{type:`move`,move:`forward`},ArrowDown:{type:`move`,move:`back`},KeyS:{type:`move`,move:`back`},KeyQ:{type:`move`,move:`strafeLeft`},KeyE:{type:`move`,move:`strafeRight`},ArrowLeft:{type:`turn`,side:`left`},KeyA:{type:`turn`,side:`left`},ArrowRight:{type:`turn`,side:`right`},KeyD:{type:`turn`,side:`right`},Space:{type:`interact`},Enter:{type:`interact`}};function uh(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function dh(e,t){let n=H(`div`,{class:`sparkle ${t}`},...Array.from({length:12},(e,t)=>H(`i`,{style:`--a:${t*30}deg;--d:${40+t%3*18}px`})));e.append(n),window.setTimeout(()=>n.remove(),900)}var fh=[`all`,`weapon`,`armor`,`accessory`,`consumable`];function ph(e,t){return t===`all`?!0:t===`consumable`?!ft(e):e.type===t}function mh(e,t){return j(e.state).map(n=>function(e,t,n){let r=ft(n);if(!r)return null;let i=pt(e,t,n),a=t.equip[r]===n.id,o=i&&!a?nd(e,t,r,n.id):[];return{member:t,slot:r,canUse:i,wearing:a,changes:o,verdict:function(e){let t=e.filter(([e])=>ed.has(e)),n=t.length?t:e,r=n.some(([,e])=>e>0),i=n.some(([,e])=>e<0);return r&&i?`mixed`:r?`better`:i?`worse`:`same`}(o)}}(e.content,n,t)).filter(e=>!!e)}function hh(e,t){let n=mh(e,t);if(n.length===0)return null;let r=n.filter(e=>e.canUse);return r.length===0?H(`small`,{class:`hint`},C(`ui.shop.noUser`)):H(`div`,{class:`fit-strip`},...r.map(e=>H(`span`,{class:`fit`},G(e.member.portrait,`tiny`),function(e){if(!e.canUse)return H(`i`,{class:`fit-badge no`},`✕`);if(e.wearing)return H(`i`,{class:`fit-badge worn`},C(`ui.shop.worn`));let t=function(e){let t=e.changes.filter(([e])=>ed.has(e));return(t.length?t:e.changes).slice().sort((e,t)=>Math.abs(t[1])-Math.abs(e[1]))[0]??null}(e),n=e.verdict===`better`?`▲`:e.verdict===`worse`?`▼`:e.verdict===`mixed`?`◆`:`=`;return H(`i`,{class:`fit-badge ${e.verdict}`},t?`${n}${Math.abs(t[1])}`:n)}(e))))}function gh(e,t,n,r,i,a,o=!0){return H(`div`,{class:`item-row shop-row`},K(e,t.id),H(`div`,{class:`grow`,onClick:a},H(`b`,null,w(`items`,t.id)),H(`small`,null,`${n}  ·  ${C(`ui.shop.owned`,{count:r})}`),W(t)?H(`small`,{class:`summary`},W(t)):null,o?hh(e,t):null),...i)}function _h(e,{item:t,needs:n}){return H(`div`,{class:`item-row shop-row upcoming`},K(e,t.id),H(`div`,{class:`grow`},H(`b`,null,w(`items`,t.id)),W(t)?H(`small`,{class:`summary`},W(t)):null,H(`div`,{class:`needs`},...n.map(e=>H(`span`,{class:`need ${e.sold>=e.need?`met`:``}`},`${w(`items`,e.material)} ${e.sold}/${e.need}`)))))}function eg(e,t,n){let r=mh(e,t),i=ft(t)?e.content.classOrder.filter(n=>pt(e.content,{classId:n},t)).map(e=>w(`classes`,e)).join(`, `):``,a=e.openModal(w(`items`,t.id),()=>H(`div`,{class:`stack`},H(`div`,{class:`row-gap`},K(e,t.id),H(`p`,{class:`grow`},T(`items`,t.id))),W(t)?H(`p`,{class:`hint`},W(t)):null,H(`p`,{class:`hint`},C(`ui.shop.priceLine`,{gold:t.price,owned:e.state.inventory[t.id]??0,purse:e.state.gold})),r.length?H(`h3`,null,C(`ui.shop.forParty`)):null,...mh(e,t).sort((e,t)=>Number(t.canUse)-Number(e.canUse)).map(r=>function(e,t,n,r){let{state:i}=e,a=n.member.equip[n.slot],o=(i.inventory[t.id]??0)>0,s=!n.canUse||n.wearing?null:U(C(o?`ui.shop.equip`:`ui.shop.buyEquip`),()=>{(o||!e.dispatch({type:`buy`,itemId:t.id,count:1}).some(e=>e.t===`error`))&&(e.dispatch({type:`equip`,memberId:n.member.id,slot:n.slot,itemId:t.id}),e.toast(C(`ui.shop.equipped`,{name:n.member.name,item:w(`items`,t.id)})),r())},n.verdict===`worse`?`small`:`small primary`,!o&&i.gold<t.price);return H(`div`,{class:`fit-row ${n.canUse?``:`cannot`}`},G(n.member.portrait,`small`),H(`div`,{class:`grow`},H(`b`,null,n.member.name),H(`small`,null,a?C(`ui.shop.now`,{item:w(`items`,a)}):C(`ui.shop.nowNone`)),n.canUse?n.wearing?H(`small`,{class:`hint`},C(`ui.shop.wearing`)):n.changes.length===0?H(`small`,{class:`hint`},C(`ui.shop.noChange`)):rd(n.changes):H(`small`,{class:`down`},C(`ui.shop.cannotEquip`))),s)}(e,t,r,()=>{a(),n()})),i?H(`p`,{class:`hint`},C(`ui.shop.usableBy`,{classes:i})):null))}var tg=[`guild`,`party`,`shop`,`inn`,`quests`,`labyrinth`],ng={title:function(e){let t=!!ou(`auto`),n=H(`div`,{class:`screen title`,style:`background-image:url(${hu(`title`)})`},H(`div`,{class:`title-logo`},H(`h1`,null,C(`ui.title.name`)),H(`p`,null,C(`ui.title.tagline`))),H(`div`,{class:`title-menu`},t?U(C(`ui.title.continue`),()=>e.loadSlot(`auto`),`primary`):null,U(C(`ui.title.newGame`),()=>function(e){let t=H(`input`,{class:`text-input`,maxLength:16,placeholder:C(`ui.title.guildPlaceholder`),value:``});e.openModal(C(`ui.title.newGame`),H(`div`,{class:`stack`},H(`p`,null,C(`ui.title.guildPrompt`)),t,U(C(`ui.title.begin`),()=>e.newGame(t.value||C(`ui.title.defaultGuild`)),`primary`))),setTimeout(()=>t.focus(),50)}(e),t?``:`primary`),U(C(`ui.title.load`),()=>function(e){e.openModal(C(`ui.title.load`),H(`div`,{class:`stack`},...rf.map(t=>H(`button`,{class:`btn slot`,disabled:!ou(t),onClick:()=>e.loadSlot(t)},af(t)))))}(e))),H(`div`,{class:`title-foot`},C(`ui.title.footer`)));return n.prepend(H(`div`,{class:`embers`},...Array.from({length:24},()=>H(`i`,{style:[`--x:${(Math.random()*100).toFixed(1)}%`,`--r:${(2+Math.random()*3).toFixed(1)}px`,`--t:${(7+Math.random()*8).toFixed(1)}s`,`--delay:${(-Math.random()*15).toFixed(1)}s`,`--drift:${((Math.random()-.5)*120).toFixed(0)}px`].join(`;`)})))),{el:n,refresh:()=>{}}},town:function(e){let t={view:`home`,shop:{tab:`buy`,filter:`all`},party:fd(),formationSlot:null,requestsTab:`board`},n=H(`div`,{class:`town-header`}),r=H(`div`,{class:`town-body`}),i=H(`div`,{class:`town-nav`}),a=H(`div`,{class:`screen town`,style:`background-image:url(${hu(`town`)})`},n,r,i),o=!0,s=e=>{t.view=e,o=!0,c()};function c(){let a=e.state;n.replaceChildren(H(`div`,null,H(`b`,null,a.guildName),H(`small`,null,C(`ui.town.day`,{day:a.day}))),H(`div`,{class:`gold`},C(`ui.common.gold`,{gold:a.gold})),U(`☰`,()=>q(e),`icon`)),i.replaceChildren(...tg.map(e=>U(C(`ui.town.nav.${e}`),()=>s(t.view===e?`home`:e),t.view===e?`on`:``)));let c={home:l,guild:u,inn:f,shop:p,party:m,quests:d,labyrinth:g}[t.view]();o&&c.classList.add(`enter`),o=!1,r.replaceChildren(c)}function l(){let t=e.state;return H(`div`,{class:`town-home panel`},H(`h2`,null,C(`ui.town.name`)),H(`p`,null,t.roster.length===0?C(`ui.town.welcomeNew`):C(`ui.town.welcome`)),t.deepest>0?H(`p`,{class:`hint`},C(`ui.town.deepest`,{floor:tf(t.deepest),name:ef(e.content,t.deepest)})):null)}function u(){let n=e.state;return H(`div`,{class:`panel view`},H(`h2`,null,C(`ui.guild.title`)),H(`p`,{class:`hint`},C(`ui.guild.formationHint`)),function(){let n=e.state,r=r=>{let i=n.party[r],a=i?M(n,i):null;return H(`button`,{class:`btn slot-cell ${t.formationSlot===r?`on`:``}`,onClick:()=>function(n){let r=e.state;if(t.formationSlot===null)t.formationSlot=n;else if(t.formationSlot===n)r.party[n]&&e.dispatch({type:`setPartySlot`,slot:n,memberId:null}),t.formationSlot=null;else{let i=r.party[t.formationSlot],a=r.party[n];i?e.dispatch({type:`setPartySlot`,slot:n,memberId:i}):a&&e.dispatch({type:`setPartySlot`,slot:t.formationSlot,memberId:a}),t.formationSlot=null}c()}(r)},a?G(a.portrait,`small`):H(`span`,{class:`slot-empty`},`+`),H(`small`,null,a?.name??C(`ui.guild.empty`)))};return H(`div`,{class:`formation`},H(`div`,{class:`frow`},H(`span`,{class:`row-label`},C(`ui.guild.front`)),r(0),r(1),r(2)),H(`div`,{class:`frow`},H(`span`,{class:`row-label`},C(`ui.guild.back`)),r(3),r(4),r(5)))}(),H(`div`,{class:`row-gap`},U(C(`ui.guild.create`),()=>function(e,t){let{content:n}=e,r={classId:n.classOrder.find(t=>dt(e.state,n,t)),portrait:0,name:``},i=H(`input`,{class:`text-input`,maxLength:12,placeholder:C(`ui.create.namePlaceholder`)});i.addEventListener(`input`,()=>{r.name=i.value});let a=e.openModal(C(`ui.guild.create`),()=>{let o=n.classes[r.classId],s=o.portraits[r.portrait%o.portraits.length];return H(`div`,{class:`stack create`},H(`div`,{class:`class-grid`},...n.classOrder.map(t=>{let i=dt(e.state,n,t);return U(i?w(`classes`,t):C(`ui.create.locked`),()=>{r.classId=t,r.portrait=0,a()},`small ${r.classId===t?`on`:``}`,!i)})),H(`div`,{class:`create-preview`},H(`button`,{class:`btn portrait-pick`,onClick:()=>{r.portrait++,a()}},G(s,`large`),H(`small`,null,C(`ui.create.tapPortrait`))),H(`div`,{class:`grow`},H(`h3`,null,w(`classes`,r.classId)),H(`p`,null,T(`classes`,r.classId)),H(`small`,null,C(`ui.create.row`,{row:C(o.front?`ui.guild.front`:`ui.guild.back`)})))),i,U(C(`ui.create.confirm`),()=>{e.dispatch({type:`createMember`,name:r.name||C(`ui.create.defaultName`),classId:r.classId,portrait:s}),e.closeModal(),t()},`primary`))})}(e,c),`primary`,n.roster.length>=24),H(`small`,null,C(`ui.guild.count`,{count:n.roster.length,max:24}))),H(`div`,{class:`list`},...n.roster.map(r=>sf(e,r,()=>function(n){let r=e.state;if(t.formationSlot!==null)e.dispatch({type:`setPartySlot`,slot:t.formationSlot,memberId:n.id}),t.formationSlot=null,c();else{if(r.party.includes(n.id))e.dispatch({type:`setPartySlot`,slot:r.party.indexOf(n.id),memberId:null});else{let t=(e.content.classes[n.classId].front?[0,1,2,3,4,5]:[3,4,5,0,1,2]).find(e=>r.party[e]===null);t!==void 0&&e.dispatch({type:`setPartySlot`,slot:t,memberId:n.id})}c()}}(r),H(`div`,{class:`card-actions`},n.party.includes(r.id)?H(`span`,{class:`badge`},C(`ui.guild.inParty`)):null,U(C(`ui.guild.dismiss`),()=>function(t){e.openModal(C(`ui.guild.dismiss`),H(`div`,{class:`stack`},H(`p`,null,C(`ui.guild.dismissConfirm`,{name:t.name})),U(C(`ui.guild.dismiss`),()=>{e.closeModal(),e.dispatch({type:`dismissMember`,memberId:t.id}),c()},`danger`),U(C(`ui.common.cancel`),()=>e.closeModal())))}(r),`small danger`))))))}function d(){return function(e,t,n,r){return H(`div`,{class:`panel view`},H(`h2`,null,C(`ui.quests.title`)),...pf(e,t,n,r))}(e,t.requestsTab,e=>{t.requestsTab=e,c()},c)}function f(){let t=e.state,n=ss(t,e.content);return H(`div`,{class:`panel view`},H(`h2`,null,C(`ui.inn.title`)),H(`p`,null,C(`ui.inn.body`)),H(`div`,{class:`list`},...t.party.filter(e=>!!e).map(n=>sf(e,M(t,n)))),U(C(`ui.inn.rest`,{cost:n}),()=>{e.dispatch({type:`innRest`}),c()},`primary`,t.gold<n),U(C(`ui.inn.save`),()=>e.saveSlot(`quick`)))}function p(){return function(e,t,n){let r=H(`div`,{class:`tabs`},U(C(`ui.shop.buy`),()=>{t.tab=`buy`,n()},t.tab===`buy`?`on`:``),U(C(`ui.shop.sell`),()=>{t.tab=`sell`,n()},t.tab===`sell`?`on`:``));return H(`div`,{class:`panel view`},H(`h2`,null,C(`ui.shop.title`)),r,t.tab===`buy`?function(e,t,n){let r=e.state,i=us(r,e.content).filter(e=>ph(e,t.filter));return H(`div`,{class:`stack`},H(`div`,{class:`seg shop-filter`},...fh.map(e=>U(C(`ui.shop.filter.${e}`),()=>{t.filter=e,n()},t.filter===e?`on small`:`small`))),H(`p`,{class:`hint`},C(`ui.shop.fitHint`)),i.length?null:cf(C(`ui.shop.noStock`)),H(`div`,{class:`list`},...i.map(t=>gh(e,t,C(`ui.common.gold`,{gold:t.price}),r.inventory[t.id]??0,[U(C(`ui.shop.buyOne`),()=>{e.dispatch({type:`buy`,itemId:t.id,count:1}),n()},`small`,r.gold<t.price)],()=>eg(e,t,n)))),function(e,t){let n=function(e,t){let n=[];for(let r of t.itemOrder){let i=t.items[r];if(!i.unlock||ls(e,i))continue;let a=Object.entries(i.unlock).map(([t,n])=>({material:t,need:n,sold:Math.min(n,e.soldMaterials[t]??0)}));a.some(e=>e.sold>0)&&n.push({item:i,needs:a})}return n}(e.state,e.content).filter(({item:e})=>ph(e,t.filter));return n.length===0?null:H(`div`,{class:`stack`},H(`h3`,null,C(`ui.shop.upcoming`)),H(`p`,{class:`hint`},C(`ui.shop.upcomingHint`)),H(`div`,{class:`list`},...n.map(t=>_h(e,t))))}(e,t))}(e,t,n):function(e,t,n){let r=e.state,i=_s(r,e.content,e=>e.type!==`key`),a=function(e,t){let n={};for(let[r,i]of Object.entries(e.quests)){let e=t.quests[r]?.goal;i.status===`active`&&e?.kind===`deliver`&&(n[e.item]=(n[e.item]??0)+e.count)}return n}(r,e.content),o=i.filter(([e])=>e.type===`material`).map(([e,t])=>[e,Math.max(0,t-(a[e.id]??0))]).filter(([,e])=>e>0),s=o.reduce((t,[n,r])=>t+ds(e.content,n)*r,0),c=Object.keys(a).filter(e=>r.inventory[e]).map(e=>w(`items`,e)).join(`, `),l=()=>{t.tab=`buy`,t.filter=`all`,n()},u=t=>{let r=t.flatMap(([t,n])=>e.dispatch({type:`sell`,itemId:t.id,count:n}));n(),function(e,t,n){let r=t.flatMap(e=>e.t===`stocked`?e.items:[]);r.length!==0&&e.openModal(C(`ui.shop.newStock`),H(`div`,{class:`stack`},H(`p`,null,C(`ui.shop.newStockBody`)),H(`div`,{class:`list`},...r.map(t=>{let n=e.content.items[t];return H(`div`,{class:`item-row shop-row`},K(e,t),H(`div`,{class:`grow`},H(`b`,null,w(`items`,t)),H(`small`,null,C(`ui.common.gold`,{gold:n.price})),W(n)?H(`small`,{class:`summary`},W(n)):null,hh(e,n)))})),n?U(C(`ui.shop.viewStock`),()=>{e.closeModal(),n()},`primary`):null))}(e,r,l)};return i.length===0?cf(C(`ui.shop.nothing`)):H(`div`,{class:`stack`},o.length?U(C(`ui.shop.sellMaterials`,{gold:s}),()=>u(o),`primary`):null,H(`p`,{class:`hint`},C(`ui.shop.sellHint`)),c?H(`p`,{class:`hint`},C(`ui.quests.reserved`,{items:c})):null,H(`div`,{class:`list`},...i.map(([t,r])=>gh(e,t,C(`ui.common.gold`,{gold:ds(e.content,t)}),r,[U(C(`ui.shop.sellOne`),()=>u([[t,1]]),`small`)],()=>eg(e,t,n),!1))))}(e,t,n))}(e,t.shop,c)}function m(){return H(`div`,{class:`panel view`},gd(e,t.party,{members:e.state.roster,inTown:!0,onRespec:h},c))}function h(t){e.openModal(C(`ui.skills.respec`),H(`div`,{class:`stack`},H(`p`,null,C(`ui.skills.respecConfirm`,{name:t.name,levels:e.content.balance.respecLevelLoss})),U(C(`ui.skills.respec`),()=>{e.closeModal(),e.dispatch({type:`respec`,memberId:t.id}),c()},`danger`),U(C(`ui.common.cancel`),()=>e.closeModal())))}function g(){let t=e.state,n=ec(t);return H(`div`,{class:`panel view`},H(`h2`,null,C(`ui.labyrinth.title`)),H(`p`,null,C(n?`ui.labyrinth.body`:`ui.labyrinth.needParty`)),H(`div`,{class:`list`},...gs(t).map(t=>H(`button`,{class:`btn row-btn`,disabled:!n,onClick:()=>e.dispatch({type:`enterLabyrinth`,floor:t})},H(`b`,{class:`floor-tag`},tf(t)),H(`span`,{class:`grow`},H(`b`,null,ef(e.content,t)),H(`small`,null,function(e,t){return C(`places.${le(e,t).id}.name`)}(e.content,t)))))))}return{el:a,refresh:()=>c()}},dungeon:function(e){let{content:t}=e,n=new rh(t,()=>e.state),r=()=>e.state.maps[e.state.dungeon.floor],i=new cm(r,()=>e.state.dungeon,()=>e.autosave()),o=-1,s=H(`div`,{class:`hud-floor`}),c=H(`div`,{class:`hud-compass`}),l=H(`div`,{class:`danger-orb`}),u=H(`button`,{class:`btn interact primary`,onClick:t=>{t.stopPropagation(),e.dispatch({type:`interact`})}}),d=U(`☰`,()=>q(e),`icon hud-menu`),f=H(`div`,{class:`view-wrap`},n.canvas,H(`div`,{class:`hud-top`},H(`div`,null,s),H(`div`,{class:`hud-right`},l,c,d)),u);(function(e,t,n){let r=null;e.addEventListener(`pointerdown`,e=>{r={x:e.clientX,y:e.clientY,id:e.pointerId}}),e.addEventListener(`pointerup`,e=>{if(!r||r.id!==e.pointerId)return;let i=e.clientX-r.x,a=e.clientY-r.y;r=null,Math.max(Math.abs(i),Math.abs(a))<28||(Math.abs(i)>Math.abs(a)?n(i>0?`left`:`right`):t(a<0?`forward`:`back`))}),e.addEventListener(`pointercancel`,()=>{r=null})})(f,t=>e.dispatch({type:`move`,move:t}),t=>e.dispatch({type:`turn`,side:t}));let p=H(`div`,{class:`dpad`},U(`↶`,()=>e.dispatch({type:`turn`,side:`left`}),`pad`),U(`▲`,()=>e.dispatch({type:`move`,move:`forward`}),`pad`),U(`↷`,()=>e.dispatch({type:`turn`,side:`right`}),`pad`),U(`◀`,()=>e.dispatch({type:`move`,move:`strafeLeft`}),`pad`),U(`▼`,()=>e.dispatch({type:`move`,move:`back`}),`pad`),U(`▶`,()=>e.dispatch({type:`move`,move:`strafeRight`}),`pad`)),m=H(`div`,{class:`strip-holder`}),h=H(`div`,{class:`controls`},m,p),g=H(`div`,{class:`map-toolbar`}),_=H(`div`,{class:`map-completion`}),v=H(`div`,{class:`map-wrap`},i.canvas,_),y=H(`div`,{class:`screen dungeon`},f,h,v,g),b=null,x=()=>{b?.remove(),b=null},S=(...e)=>{x(),b=H(`div`,{class:`map-picker`,style:`bottom:${g.offsetHeight}px`},...e),y.append(b)};v.addEventListener(`pointerdown`,x,!0);let ee=e=>{i.tool=e,x(),T()},te=e=>{i.icon=e,oh.splice(0,oh.length,e,...oh.filter(t=>t!==e).slice(0,5)),ee(`icon`)},ne=e=>H(`button`,{class:`btn icon-pick ${i.icon===e?`on`:``}`,onClick:()=>te(e)},_p(e,30),H(`small`,null,C(`ui.map.icon.${e}`))),re=()=>S(oh.length?H(`h4`,null,C(`ui.map.group.recent`)):null,oh.length?H(`div`,{class:`icon-grid`},...oh.map(ne)):null,...up.flatMap(e=>[H(`h4`,null,C(`ui.map.group.${e.id}`)),H(`div`,{class:`icon-grid`},...e.icons.map(ne))])),ie=()=>S(H(`h4`,null,C(`ui.map.edgeTitle`)),H(`div`,{class:`edge-grid`},...ch.map(({mark:e,icon:t})=>H(`button`,{class:`btn icon-pick ${i.edgeTool===e?`on`:``}`,onClick:()=>{i.edgeTool=e,ee(`edge`)}},_p(t,30),H(`small`,null,C(`ui.map.edge.${e}`))))),H(`p`,{class:`hint`},C(`ui.map.edgeHint`))),ae=()=>S(H(`h4`,null,C(`ui.map.paintTitle`)),H(`div`,{class:`edge-grid`},...ah.map(e=>H(`button`,{class:`btn icon-pick ${i.paint===e?`on`:``}`,onClick:()=>{i.paint=e,ee(`floor`)}},H(`span`,{class:`swatch big paint${e}`}),H(`small`,null,C(`ui.map.paint.${e}`)))))),w=(t,n,r)=>{let a=i.tool===t,o=U(typeof n==`string`?n:``,()=>{a&&r?b?x():r():(ee(t),r&&!sh&&(sh=!0,e.toast(C(`ui.map.optionsHint`))))},`tool ${a?`on`:``} ${r?`has-options`:``}`);return typeof n!=`string`&&o.append(n),o};function T(){let e=ch.find(e=>e.mark===i.edgeTool).icon;g.replaceChildren(w(`floor`,H(`span`,{class:`swatch paint${i.paint}`}),ae),w(`wall`,`┃`),w(`edge`,_p(e,22),ie),w(`icon`,_p(i.icon,22),re),w(`erase`,`⌫`),w(`pan`,`✥`),U(`↺`,()=>i.undo(),`tool`),U(`◎`,()=>{i.follow=!0,i.centerOnParty()},`tool`),U(`+`,()=>i.zoom(1.25),`tool`),U(`−`,()=>i.zoom(.8),`tool`))}let E=()=>{let t=f.getBoundingClientRect();n.resize(t.width,t.height);let r=v.getBoundingClientRect();e.state.dungeon&&i.resize(r.width,r.height)},oe=new ResizeObserver(E);oe.observe(f),oe.observe(v);let se=d=>{let p=e.state,h=p.dungeon;if(!h)return;let g=function(e,t,n){return{x:e+.5,y:t+.5,angle:n*Math.PI/2}}(h.x,h.y,h.dir);if(o!==h.floor){let e=o!==-1;o=h.floor,n.setPose(g,!1),requestAnimationFrame(E),e&&uh(f,`floor-fade`),d.some(e=>e.t===`floor`)&&function(e,t,n){if(_l())return;let r=H(`div`,{class:`title-card`},H(`b`,null,t),H(`span`,null,n));e.append(r),window.setTimeout(()=>r.remove(),2200)}(f,tf(h.floor),ef(t,h.floor))}else n.setPose(g,d.some(e=>e.t===`moved`||e.t===`turned`));d.some(e=>e.t===`blocked`)&&uh(f,`bump`),d.some(e=>e.t===`items`)&&dh(f,`gold`),d.some(e=>e.t===`heal`||e.t===`revealed`)&&dh(f,`heal`),d.some(e=>e.t===`hazard`)&&uh(f,`hurt`),s.replaceChildren(H(`b`,null,tf(h.floor)),H(`span`,null,ef(t,h.floor))),c.textContent=ih[h.dir],l.className=`danger-orb level${function(e){let t=e.dungeon?.danger??0;return t<40?0:t<70?1:t<90?2:3}(p)}`;let v=function(e,t){let{state:n,content:r}=e;switch(t){case`upstairs`:return n.dungeon.floor===1?`ui.dungeon.toTown`:`ui.dungeon.upstairs`;case`downstairs`:return`ui.dungeon.downstairs`;case`chest`:return co(n,r)?da(n,r)?`ui.dungeon.search`:null:`ui.dungeon.openChest`;case`take`:case`mine`:case`chop`:return fo(n,r)>0?`ui.dungeon.gather.${t}`:null;case`spring`:return`ui.dungeon.spring`;case`pole`:return`ui.dungeon.pole`;default:return da(n,r)?`ui.dungeon.search`:null}}(e,oo(p,t));u.hidden=!v,v&&(u.textContent=C(v)),m.replaceChildren(function(e){let{content:t}=e;return H(`div`,{class:`party-strip`,onClick:()=>_d(e)},...j(e.state).map(e=>H(`div`,{class:`mini ${e.hp<=0?`down`:``}`},G(e.portrait,`tiny`),ml(e.hp,I(t,e),`hp`),ml(e.tp,L(t,e),`tp`))))}(e)),_.textContent=C(`ui.map.completion`,{pct:Math.round(function(e,t){let n=0,r=0;for(let i=0;i<t.height;i++)for(let o=0;o<t.width;o++){let s=Q(t,o,i);t.cells[s]!==`void`&&[0,1,2,3].some(e=>a(t,o,i,e))&&(n++,e.cells[s]!==0&&r++)}return n===0?1:r/n}(r(),t.floors[h.floor])*100)}),i.follow?i.centerOnParty():i.draw()},D=t=>{let n=lh[t.code];!n||t.target instanceof HTMLInputElement||document.querySelector(`.modal-backdrop`)||(t.preventDefault(),e.dispatch(n))};return window.addEventListener(`keydown`,D),T(),n.startAmbient(),{el:y,refresh:se,destroy:()=>{n.stop(),oe.disconnect(),window.removeEventListener(`keydown`,D),x()}}},combat:function(e){let{content:t}=e,n=H(`div`,{class:`battle-bg`}),r=H(`div`,{class:`enemies`}),i=H(`div`,{class:`battle-banner`}),a=H(`div`,{class:`battlefield`},n,r,i),o=H(`div`,{class:`battle-log panel`}),s=H(`div`,{class:`commands`}),c=H(`div`,{class:`battle-party`}),l=new op,u=H(`div`,{class:`screen combat`},a,o,s,c,l.el),d=new Map,f=null,p=0,m=null,h=null,g=!1,_={},v=0,y=()=>e.state.combat,b=()=>or(e.state),x=()=>b()[p];function S(t){let n=pi(y(),t);if(!n)return`?`;if(n.side===`party`)return M(e.state,n.ref).name;let r=di(y()).filter(e=>e.ref===n.ref),i=w(`enemies`,n.ref);return r.length>1?`${i} ${String.fromCharCode(65+r.indexOf(n))}`:i}function ee(e){let t=pi(y(),e.actor);return e.kind===`item`&&e.id?w(`items`,e.id):e.id?t?.side===`enemy`?w(`enemySkills`,e.id):w(`skills`,e.id):``}function te(e){return g?Math.min(e.maxHp,_[e.uid]??e.hp):e.hp}function ne(e,t){if(!e)return;let n=u.querySelector(`[data-uid="${e}"]`);n&&(n.classList.remove(t),n.offsetWidth,n.classList.add(t))}function re(e){o.replaceChildren(...e.slice(-3).map(e=>H(`div`,null,e)))}function ie(t){let n=x();n&&(e.dispatch({type:`command`,memberId:n.ref,command:t}),m=null,h=null,++p>=b().length?ae():O())}function ae(){_=Object.fromEntries(y().units.map(e=>[e.uid,e.hp])),g=!0,e.dispatch({type:`resolveTurn`})}function E(e,t){let n=x(),r=function(e){switch(e){case`one`:case`spread`:case`row`:return`enemy`;case`ally`:case`allyRow`:return`ally`;case`allyDead`:return`dead`;default:return null}}(t);r?(m=e,h=r,O()):ie(oe(e,t===`self`||t===`allyAll`?n.uid:di(y()).find(R)?.uid??``))}function oe(e,t){return e.kind===`attack`?{kind:`attack`,target:t}:e.kind===`skill`?{kind:`skill`,skill:e.skill,target:t}:{kind:`item`,item:e.item,target:t}}function se(e){m&&!g&&(h===`enemy`?e.side===`enemy`&&R(e):h===`ally`?e.side===`party`&&R(e):h===`dead`&&e.side===`party`&&e.hp<=0)&&ie(oe(m,e.uid))}function D(){let t=di(y()).find(R)?.uid??``;for(let n of b().slice(p))e.dispatch({type:`command`,memberId:n.ref,command:{kind:`attack`,target:t}});p=b().length,ae()}function ce(){m?(m=null,h=null):p>0&&p--,O()}function ue(n,r){let i=function(n,r){let i=d.get(n.uid);if(i)return i;let a=t.enemies[n.ref],o=H(`img`,{class:`enemy-sprite`,src:du(a.sprite).src,alt:``,draggable:!1});return a.tint&&(o.style.filter=`hue-rotate(${a.tint}deg)`),o.style.setProperty(`--scale`,String(a.scale??1)),i=H(`div`,{class:`enemy enter ${a.kind}`,"data-uid":n.uid,style:`--enter-delay:${r*90}ms;--idle-delay:${-(r*.7+Math.random()).toFixed(2)}s`,onClick:()=>se(pi(y(),n.uid))},H(`div`,{class:`enemy-body`},o),H(`div`,{class:`enemy-tag`})),hl(i,()=>function(e,t){let n=e.content.enemies[t];e.state.bestiary[t]?e.openModal(C(`ui.menu.bestiary`),H(`div`,{class:`list`},gf(e,n))):e.toast(C(`ui.bestiary.notYet`,{name:w(`enemies`,t)}))}(e,n.ref)),d.set(n.uid,i),i}(n,r),a=te(n),o=n.ailment?C(`ui.status.${n.ailment.id}`):``,s=Object.keys(n.binds).map(e=>C(`ui.status.${e}`)).join(` `);i.classList.toggle(`dead`,a<=0),i.classList.toggle(`pickable`,h===`enemy`&&a>0),i.classList.toggle(`afflicted`,!!o||!!s);let c=i.querySelector(`.enemy-tag`);return c.replaceChildren(H(`span`,null,S(n.uid)),ml(a,n.maxHp,`hp`)),(o||s)&&c.append(H(`small`,null,`${o} ${s}`.trim())),i}function O(){let n=y();if(!n)return;let i=di(n).map(ue);i.some((e,t)=>r.children[t]!==e)&&r.replaceChildren(...i),function(){let t=fi(y()),n=n=>H(`div`,{class:`prow`},...n.map(n=>{let r=t.find(e=>e.slot===n);return r?function(t){let n=M(e.state,t.ref),r=te(t),i=!g&&x()?.uid===t.uid,a=h===`ally`&&r>0||h===`dead`&&r<=0,o=e.state.combat.commands[n.id],s=[t.ailment?C(`ui.status.${t.ailment.id}`):``,...Object.keys(t.binds).map(e=>C(`ui.status.${e}`))].filter(Boolean).join(` `);return H(`div`,{class:`pcard ${r<=0?`down`:``} ${i?`current`:``} ${a?`pickable`:``}`,"data-uid":t.uid,onClick:()=>se(t)},G(n.portrait,`small`),H(`div`,{class:`pcard-info`},H(`b`,null,n.name),ml(r,t.maxHp,`hp`),H(`em`,{class:`num`},`${r}/${t.maxHp}`),ml(t.tp,t.maxTp,`tp`),H(`em`,{class:`num tp`},`${t.tp}`),s?H(`small`,{class:`status`},s):!g&&o?H(`small`,{class:`queued`},C(`ui.combat.queued.${o.kind}`)):null))}(r):H(`div`,{class:`pcard empty`})}));c.replaceChildren(n([0,1,2]),n([3,4,5]))}(),function(){let n=e.state,r=y();if(g){s.replaceChildren();return}if(r.outcome){s.replaceChildren(function(){let t=y(),n=()=>e.dispatch({type:`finishCombat`});if(t.outcome===`defeat`)return H(`div`,{class:`results`},H(`h3`,null,C(`ui.combat.defeat`)),U(C(`ui.common.ok`),n,`primary wide`));if(t.outcome===`escaped`)return H(`div`,{class:`results`},H(`h3`,null,C(`ui.combat.fled`)),U(C(`ui.common.ok`),n,`primary wide`));let r=t.rewards;return H(`div`,{class:`results`},H(`h3`,null,C(`ui.combat.victory`)),r?H(`p`,null,C(`ui.combat.expGained`,{exp:r.exp})):null,...Object.entries(r?.drops??{}).map(([t,n])=>H(`div`,{class:`drop`},e.content.items[t]?.icon?K(e,t):null,C(`ui.toast.obtained`,{item:w(`items`,t),count:n}))),...(r?.levelUps??[]).map(t=>H(`div`,{class:`levelup`},C(`ui.combat.levelUp`,{name:M(e.state,t).name,level:M(e.state,t).level}))),U(C(`ui.common.ok`),n,`primary wide`))}());return}let i=x();if(!i){s.replaceChildren(U(C(`ui.combat.continue`),ae,`primary wide`));return}let a=M(n,i.ref);h?s.replaceChildren(H(`p`,{class:`cmd-prompt`},C(`ui.combat.pick.${h}`)),U(C(`ui.common.back`),ce,`wide`)):s.replaceChildren(H(`div`,{class:`cmd-actor`},H(`b`,null,a.name),H(`small`,null,C(`ui.combat.whatWill`))),H(`div`,{class:`cmd-grid`},U(C(`ui.combat.attack`),()=>E({kind:`attack`},`one`),`primary`),U(C(`ui.combat.skills`),()=>function(n){let r=M(e.state,n.ref),i=t.classes[r.classId].skills.filter(e=>(r.skills[e]??0)>0&&t.skills[e].type===`active`);s.replaceChildren(H(`div`,{class:`cmd-list`},...i.map(n=>{let i=ir(e.state,t,r.id,n);return H(`button`,{class:`btn row-btn`,disabled:!!i,onClick:()=>E({kind:`skill`,skill:n},t.skills[n].target)},t.skills[n].icon?H(`img`,{class:`icon`,src:pu(t.skills[n].icon),alt:``}):null,H(`span`,{class:`grow`},H(`b`,null,w(`skills`,n)),H(`small`,null,i?C(`ui.combat.block.${i}`):T(`skills`,n))),H(`em`,null,C(`ui.combat.tpCost`,{tp:rr(e.state,t,r.id,n)})))})),U(C(`ui.common.back`),()=>O(),`wide`)),i.length===0&&s.prepend(H(`p`,{class:`empty-note`},C(`ui.combat.noSkills`)))}(i)),U(C(`ui.combat.items`),()=>function(){let n=_s(e.state,t,e=>!!e.use?.battle);s.replaceChildren(H(`div`,{class:`cmd-list`},...n.map(([t,n])=>H(`button`,{class:`btn row-btn`,onClick:()=>E({kind:`item`,item:t.id},t.use.target)},K(e,t.id),H(`span`,{class:`grow`},H(`b`,null,w(`items`,t.id)),H(`small`,null,T(`items`,t.id))),H(`em`,null,`×${n}`)))),U(C(`ui.common.back`),()=>O(),`wide`)),n.length===0&&s.prepend(H(`p`,{class:`empty-note`},C(`ui.items.none`)))}()),U(C(`ui.combat.defend`),()=>ie({kind:`defend`})),U(C(`ui.combat.escape`),()=>ie({kind:`escape`}),``,!r.canEscape),U(C(`ui.combat.auto`),D),p>0?U(C(`ui.common.back`),ce):U(`☰`,()=>q(e))))}()}function k(){let t=y();return t.kind===`boss`?C(`ui.combat.bossAppears`):t.ambush?C(`ui.combat.ambush`):t.preemptive?C(`ui.combat.preemptive`):t.kind===`foe`?C(`ui.combat.foeAppears`):C(di(t).some(t=>e.content.enemies[t.ref]?.kind===`elite`)?`ui.combat.eliteAppears`:`ui.combat.enemiesAppear`)}return{el:u,refresh:r=>{if(!e.state.combat)return;let s=r.flatMap(e=>e.t===`combat`?e.events:[]);if(s.length>0){g=!0;let t=[],n=[...s],r=e.state.settings.battleSpeed||1,i=()=>{let e=n.shift();if(!e){g=!1,p=0,O(),b().length===0&&!y().outcome&&(v=window.setTimeout(ae,400));return}let o=function(e){switch(e.t){case`turn`:return null;case`act`:return C(`ui.combat.act.${e.kind}`,{actor:S(e.actor),skill:ee(e)});case`skip`:return C(`ui.combat.skip.${e.reason}`,{actor:S(e.actor)});case`damage`:{let t=[e.crit?C(`ui.combat.crit`):``,e.weak?C(`ui.combat.weak`):``,e.resist?C(`ui.combat.resist`):``].filter(Boolean).join(` `);return`${C(`ui.combat.damage`,{target:S(e.target),amount:e.amount})} ${t}`.trim()}case`nullify`:return C(`ui.combat.nullify`,{target:S(e.target)});case`miss`:return C(`ui.combat.miss`,{target:S(e.target)});case`heal`:return C(`ui.combat.heal`,{target:S(e.target),amount:e.amount});case`tp`:return C(`ui.combat.tp`,{target:S(e.target),amount:e.amount});case`status`:return C(e.on?`ui.combat.statusOn`:`ui.combat.statusOff`,{target:S(e.target),status:C(`ui.status.${e.status}`)});case`resisted`:return C(`ui.combat.resisted`,{target:S(e.target),status:C(`ui.status.${e.status}`)});case`buff`:return C(e.amount>=0?`ui.combat.buffUp`:`ui.combat.buffDown`,{target:S(e.target)});case`state`:return C(`ui.combat.state.${e.key}`,{target:S(e.target)});case`cover`:return C(`ui.combat.cover`,{target:S(e.target),by:S(e.by)});case`endure`:return C(`ui.combat.endure`,{target:S(e.target)});case`death`:return C(pi(y(),e.target)?.side===`party`?`ui.combat.fallen`:`ui.combat.defeated`,{target:S(e.target)});case`revive`:return C(`ui.combat.revive`,{target:S(e.target)});case`escape`:return C(e.success?`ui.combat.escaped`:`ui.combat.escapeFailed`);case`outcome`:return null}}(e),s=(e.t===`damage`?_[e.target]=Math.max(0,(_[e.target]??0)-e.amount):e.t===`heal`||e.t===`revive`?_[e.target]=(_[e.target]??0)+e.amount:e.t===`death`&&(_[e.target]=0),`target`in e?e.target:null);O(),e.t===`damage`?ne(s,`hit`):e.t===`heal`||e.t===`revive`?ne(s,`healed`):e.t===`act`&&(ne(e.actor,`acting`),f=pi(y(),e.actor)?.side??null),function(e,t){let n=`target`in e?e.target:null;if(!n)return;let r=function(e){return u.querySelector(`[data-uid="${e}"]`)}(n),i=function(e,t){switch(e.t){case`damage`:return e.element===`pure`&&!t&&e.amount>0?np.pure:t&&rp[e.element]||np[e.element];case`heal`:return{sprite:`heal`,motion:`rise`};case`revive`:return{sprite:`pillar`,motion:`pillar`};case`tp`:return{sprite:`orb`,motion:`rise`,hue:180};case`status`:return e.on?ip[e.status]:null;case`buff`:return e.amount>=0?{sprite:`shield`,motion:`spin`}:{sprite:`sigil`,motion:`spin`,hue:200};case`nullify`:return{sprite:`shield`,motion:`burst`};case`death`:return{sprite:`smoke`,motion:`puff`};default:return null}}(e,f===`enemy`);i&&l.play(r?.querySelector(`.enemy-sprite, .portrait`)??r,i,t),function(e,t,n){switch(e.t){case`damage`:{let r=e.crit?`crit`:e.weak?`weak`:e.resist?`resist`:`dmg`;l.pop(t,String(e.amount),r,n),(e.crit||e.weak)&&l.pop(t,C(e.crit?`ui.combat.crit`:`ui.combat.weak`),`status`,n),e.crit?sp(pi(y(),e.target)?.side===`enemy`?a:u,!0):pi(y(),e.target)?.side===`party`&&sp(c,!1);return}case`heal`:case`revive`:l.pop(t,`+${e.amount}`,`heal`,n);return;case`tp`:l.pop(t,`+${e.amount} ${C(`ui.stat.tp`)}`,`tp`,n);return;case`miss`:l.pop(t,C(`ui.combat.popMiss`),`miss`,n);return;case`nullify`:l.pop(t,C(`ui.combat.popNull`),`miss`,n);return;case`status`:e.on&&l.pop(t,C(`ui.status.${e.status}`),`status`,n);return;case`resisted`:l.pop(t,C(`ui.combat.popResist`),`miss`,n)}}(e,r,t)}(e,r),o?(t.push(o),re(t),v=window.setTimeout(i,520/r)):i()};i()}else{if(r.some(e=>e.t===`encounter`)||!o.childElementCount){let r=e.state.dungeon?.floor??1;n.style.backgroundImage=ep(t,e.state,le(t,r).backdrop??`labyrinth`),i.textContent=k(),i.classList.add(`show`),setTimeout(()=>i.classList.remove(`show`),1400),re([k()]),p=0,b().length===0&&!y().outcome&&setTimeout(ae,600)}g||O()}},destroy:()=>clearTimeout(v)}},scene:function(e){let{content:t}=e,n=H(`div`,{class:`scene-bg`}),r=H(`img`,{class:`scene-figure`,alt:``}),i=H(`div`,{class:`scene-speaker`}),a=H(`div`,{class:`scene-text`}),o=H(`div`,{class:`scene-choices`}),s=H(`div`,{class:`scene-more`},`▼`),c=H(`div`,{class:`scene-box panel`},i,a,s),l=H(`div`,{class:`screen scene`},n,r,c,o),u=``,d=0,f=0,p=null,m=``,h=()=>{clearInterval(f),d=u.length,a.textContent=u,s.hidden=!1},g=t=>{clearInterval(f),u=t,d=0,s.hidden=!0;let n=70*e.state.settings.textSpeed;f=window.setInterval(()=>{d+=Math.max(1,Math.round(n/30)),a.textContent=u.slice(0,d),d>=u.length&&h()},33)};return l.addEventListener(`click`,()=>{let n=ts(e.state,t);n&&n.op===`say`&&(d<u.length?h():e.dispatch({type:`advanceScene`}))}),{el:l,refresh:()=>{let a=e.state,l=a.scene,u=ts(a,t);if(!l||!u)return;let d=ep(t,a,l.bg);m!==d&&(m=d,n.style.backgroundImage=d,tp(n,`enter`));let f=l.shown?t.npcs[l.shown]:void 0;if(r.hidden=!f?.portrait,f?.portrait&&p!==f.id&&(r.src=fu(f.portrait),tp(r,`enter`)),p=f?.id??null,u.op===`say`){let e=u.speaker?t.npcs[u.speaker]:void 0;i.hidden=!u.speaker,i.textContent=u.speaker?w(`npcs`,u.speaker):``,i.style.color=e?.color??``,c.classList.toggle(`narration`,!u.speaker),o.replaceChildren(),g(ae(u.text,{guild:a.guildName}))}else u.op===`choice`&&(h(),s.hidden=!0,o.replaceChildren(...u.options.map((t,n)=>H(`button`,{class:`btn choice`,onClick:t=>{t.stopPropagation(),e.dispatch({type:`advanceScene`,choice:n})}},ae(t.text,{guild:a.guildName})))))},destroy:()=>clearInterval(f)}},gameover:function(e){return{el:H(`div`,{class:`screen gameover`},H(`div`,{class:`gameover-panel panel`},H(`h1`,null,C(`ui.gameover.title`)),H(`p`,null,C(`ui.gameover.body`)),U(C(`ui.gameover.retry`),()=>e.retryBattle(),`primary`),ou(`quick`)?U(C(`ui.gameover.loadQuick`),()=>e.loadSlot(`quick`)):null,U(C(`ui.gameover.retreat`),()=>e.dispatch({type:`retreatToTown`})),H(`small`,null,C(`ui.gameover.retreatHint`)))),refresh:()=>{}}},ending:function(e){let{stats:t,day:n,guildName:r}=e.state;return{el:H(`div`,{class:`screen ending`,style:`background-image:url(${hu(`title`)})`},H(`div`,{class:`ending-panel panel`},H(`h1`,null,C(`ui.ending.title`)),H(`p`,null,C(`ui.ending.body`,{guild:r})),H(`dl`,{class:`stats`},H(`dt`,null,C(`ui.ending.days`)),H(`dd`,null,String(n)),H(`dt`,null,C(`ui.ending.steps`)),H(`dd`,null,String(t.steps)),H(`dt`,null,C(`ui.ending.battles`)),H(`dd`,null,String(t.battles)),H(`dt`,null,C(`ui.ending.wipes`)),H(`dd`,null,String(t.wipes)),H(`dt`,null,C(`ui.ending.time`)),H(`dd`,null,nf(t.playSeconds))),U(C(`ui.ending.continue`),()=>e.dispatch({type:`continueAfterEnding`}),`primary`))),refresh:()=>{}}}},r=class{content;root;game=null;screen=null;screenKey=null;modal=null;toasts;stage;lastTick=performance.now();transitions;pendingEvents=[];constructor(e,t){this.content=e,this.root=t,this.stage=H(`div`,{class:`stage`}),this.toasts=H(`div`,{class:`toasts`}),t.append(this.stage,this.toasts),this.transitions=new eu(t),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&this.autosave()}),setInterval(()=>this.trackPlayTime(),15e3)}get state(){return this.game.state}start(e){this.game=e,this.closeModal(),this.render()}newGame(e){let t=new cc(this.content,sc(this.content,e));this.game=t;let n=t.dispatch({type:`newGame`,guildName:e});this.after(n)}loadSlot(e){let t=au(e);return t?(this.start(new cc(this.content,t)),this.toast(C(`ui.save.loaded`)),!0):!1}saveSlot(e){this.game&&(iu(e,this.game.state),this.toast(C(`ui.save.saved`,{slot:C(`ui.save.slot.${e}`)})))}retryBattle(){let e=this.game?.preCombatSnapshot;if(e){let t=new cc(this.content,JSON.parse(e));t.preCombatSnapshot=e,this.start(t)}else this.loadSlot(`battle`)||this.toast(C(`ui.gameover.noRetry`))}toTitle(){this.autosave(),this.start(null)}dispatch(e){if(!this.game)return[];let t=this.game.dispatch(e);return this.after(t),t}after(e){e.some(e=>e.t===`encounter`)&&this.game?.preCombatSnapshot&&iu(`battle`,this.game.preCombatSnapshot),this.autosave(),this.announce(e),this.render(e)}autosave(){this.game&&iu(`auto`,this.game.state)}trackPlayTime(){let e=performance.now(),t=Math.round((e-this.lastTick)/1e3);this.lastTick=e,this.game&&document.visibilityState===`visible`&&this.game.dispatch({type:`playTime`,seconds:t})}announce(e){for(let t of e)if(t.t===`error`||t.t===`message`)this.toast(C(t.key,`params`in t?t.params:void 0));else if(t.t===`items`)for(let[e,n]of Object.entries(t.items))this.toast(C(`ui.toast.obtained`,{item:w(`items`,e),count:n}));else t.t===`hazard`&&this.toast(C(`ui.toast.hazard`,{damage:t.damage}))}render(e=[]){let t=this.currentKey();if(this.transitions.active){this.pendingEvents.push(...e);return}if(t===this.screenKey&&this.screen){this.screen.refresh(e);return}let n=function(e,t){return e===null||e===t?null:t===`combat`?`battle`:t===`gameover`?`bleed`:t===`ending`?`dawn`:e===`town`&&t===`dungeon`||e===`dungeon`&&t===`town`?`lantern`:`fade`}(this.screenKey,t);this.pendingEvents=[...e],n?this.transitions.run(n,()=>this.swapScreen()):this.swapScreen()}currentKey(){return this.game?this.game.state.mode:`title`}swapScreen(){let e=this.pendingEvents;this.pendingEvents=[];let t=this.currentKey();t===this.screenKey&&this.screen||(this.screen?.destroy?.(),this.closeModal(),this.screenKey=t,this.screen=ng[t](this),this.stage.replaceChildren(this.screen.el)),this.screen.refresh(e)}toast(e){let t=H(`div`,{class:`toast`},e);for(this.toasts.append(t);this.toasts.children.length>4;)this.toasts.firstElementChild?.remove();setTimeout(()=>t.classList.add(`fade`),2200),setTimeout(()=>t.remove(),2800)}openModal(e,t,n){this.closeModal();let r=typeof t==`function`?t:()=>t,i=H(`div`,{class:`modal-body`},r()),a=()=>{this.modal===o&&(this.closeModal(),n?.())},o=H(`div`,{class:`modal-backdrop`,onClick:e=>e.target===o&&a()},H(`div`,{class:`modal panel`},H(`div`,{class:`modal-head`},H(`h2`,null,e),H(`button`,{class:`btn icon`,onClick:a,"aria-label":C(`ui.common.close`)},`✕`)),i));return this.modal=o,this.root.append(o),()=>i.replaceChildren(r())}closeModal(){this.modal?.remove(),this.modal=null}};function ig(){(window.scrollX!==0||window.scrollY!==0)&&window.scrollTo(0,0),document.documentElement.scrollTop!==0&&(document.documentElement.scrollTop=0),document.body.scrollTop!==0&&(document.body.scrollTop=0)}var ag=function(e){let t=D(e,`classes.json`),n={},r={};for(let t of Object.keys(e).sort()){let i=/^skills\/([a-z_]+)\.json$/.exec(t);if(i)for(let a of se(t,e[t])){if(a.id in n)throw new E(`duplicate skill id "${a.id}"`);n[a.id]=a,r[a.id]=i[1]}}let i=oe(e,`items`),a={};for(let t of Object.keys(e)){let n=/^floors\/F(\d+)\.txt$/.exec(t);if(!n)continue;let r=Number(n[1]);try{a[r]=_(r,e[t])}catch(e){throw new E(`${t}: ${e.message}`)}}let o={};for(let t of Object.keys(e).sort())if(t.startsWith(`scenes/`)&&t.endsWith(`.scene`))for(let n of ee(t,e[t])){if(n.id in o)throw new E(`duplicate scene "${n.id}" in ${t} and ${o[n.id].file}`);o[n.id]=n}let s={};for(let t of Object.keys(e).sort()){let n=/^text\/([a-zA-Z]+)\.json$/.exec(t);n&&ie(n[1],se(t,e[t]),s)}let c=D(e,`quests.json`),l={};for(let t of D(e,`floors.json`))l[t.floor]=t;return{classes:ce(t,`class`),classOrder:t.map(e=>e.id),skills:n,skillClass:r,enemySkills:ce(oe(e,`enemy-skills`),`enemy skill`),enemies:ce(oe(e,`enemies`),`enemy`),items:ce(i,`item`),itemOrder:i.map(e=>e.id),strata:D(e,`strata.json`),floorDefs:l,floors:a,npcs:ce(D(e,`npcs.json`),`npc`),quests:ce(c,`quest`),questOrder:c.map(e=>e.id),triggers:D(e,`triggers.json`),scenes:o,start:D(e,`start.json`),balance:D(e,`balance.json`),text:s}}(Object.fromEntries(Object.entries(Object.assign({"../content/balance.json":`{
  "levelCap": 70,
  "innBaseCost": 5,
  "innCostPerLevel": 2,
  "sellRatio": 0.5,
  "skillPointsAtLevel1": 3,
  "expCurveBase": 40,
  "expCurveExponent": 1.9,
  "respecLevelLoss": 5,
  "gathersPerRestock": 2,
  "partySize": 5,
  "rowSize": 3,
  "enemyCurve":       { "hp": 30, "tp": 50, "str": 11, "tec": 8, "vit": 7, "wis": 7, "agi": 8, "luc": 8 },
  "enemyCurveGrowth": { "hp": 9.5, "tp": 2, "str": 2.1, "tec": 1.7, "vit": 1.6, "wis": 1.6, "agi": 1.3, "luc": 1.2 },
  "enemyLateRamp": { "fromLevel": 30, "pctPerLevel": { "hp": 3.5, "str": 0.8, "tec": 0.8 } },
  "enemyExpBase": 20,
  "enemyExpGrowth": 1.85,
  "foeRepeatExp": 0.4
}
`,"../content/classes.json":`[
  {
    "id": "sellsword", "color": "#c0602f", "front": true,
    "portraits": ["sellsword_a", "sellsword_b"],
    "weapons": ["sword", "axe"], "armor": ["heavy", "light"],
    "base":   { "hp": 62, "tp": 18, "str": 12, "tec": 4, "vit": 9, "wis": 5, "agi": 8, "luc": 7 },
    "growth": { "hp": 6.4, "tp": 1.3, "str": 1.6, "tec": 0.5, "vit": 1.2, "wis": 0.6, "agi": 1.0, "luc": 0.9 },
    "startingGear": ["s1_sword", "s1_heavy"],
    "skills": ["ss_mastery", "ss_vigor", "ss_cleave", "ss_rend", "ss_fire_link", "ss_ice_link", "ss_volt_link", "ss_war_cry", "ss_whirlwind", "ss_last_stand", "ss_riposte", "ss_second_wind"]
  },
  {
    "id": "bulwark", "color": "#7d8fa0", "front": true,
    "portraits": ["bulwark_a", "bulwark_b"],
    "weapons": ["sword", "mace"], "armor": ["heavy"],
    "base":   { "hp": 70, "tp": 16, "str": 9, "tec": 5, "vit": 13, "wis": 8, "agi": 5, "luc": 6 },
    "growth": { "hp": 7.2, "tp": 1.2, "str": 1.1, "tec": 0.6, "vit": 1.7, "wis": 1.0, "agi": 0.6, "luc": 0.8 },
    "startingGear": ["s1_mace", "s1_heavy"],
    "skills": ["bw_mastery", "bw_fortitude", "bw_provoke", "bw_line_guard", "bw_bastion", "bw_fire_ward", "bw_ice_ward", "bw_volt_ward", "bw_sentinel", "bw_shield_bash", "bw_aegis", "bw_iron_will"]
  },
  {
    "id": "physician", "color": "#3d9a86", "front": false,
    "portraits": ["physician_a", "physician_b"],
    "weapons": ["staff", "mace"], "armor": ["light", "robe"],
    "base":   { "hp": 46, "tp": 30, "str": 7, "tec": 12, "vit": 7, "wis": 11, "agi": 7, "luc": 9 },
    "growth": { "hp": 4.6, "tp": 2.4, "str": 0.8, "tec": 1.5, "vit": 0.9, "wis": 1.4, "agi": 0.9, "luc": 1.0 },
    "startingGear": ["s1_staff", "s1_robe"],
    "skills": ["ph_arts", "ph_composure", "ph_mend", "ph_ward_mend", "ph_benediction", "ph_purge", "ph_release", "ph_resuscitate", "ph_triage", "ph_heavy_hand", "ph_salve_circle", "ph_calm_mind"]
  },
  {
    "id": "censer", "color": "#9d6cc8", "front": false,
    "portraits": ["censer_a", "censer_b"],
    "weapons": ["staff"], "armor": ["robe"],
    "base":   { "hp": 42, "tp": 34, "str": 5, "tec": 14, "vit": 6, "wis": 11, "agi": 8, "luc": 8 },
    "growth": { "hp": 4.2, "tp": 2.7, "str": 0.5, "tec": 1.8, "vit": 0.7, "wis": 1.3, "agi": 1.0, "luc": 0.9 },
    "startingGear": ["s1_staff", "s1_robe"],
    "skills": ["cs_lore", "cs_reserves", "cs_ignis", "cs_glacies", "cs_fulmen", "cs_ignis_wave", "cs_glacies_wave", "cs_fulmen_wave", "cs_miasma", "cs_analysis", "cs_recycle", "cs_starfall"]
  },
  {
    "id": "ranger", "color": "#7f9a3a", "front": false,
    "portraits": ["ranger_a", "ranger_b"],
    "weapons": ["bow"], "armor": ["light"],
    "base":   { "hp": 50, "tp": 22, "str": 10, "tec": 6, "vit": 7, "wis": 7, "agi": 13, "luc": 10 },
    "growth": { "hp": 5.0, "tp": 1.6, "str": 1.3, "tec": 0.7, "vit": 0.9, "wis": 0.8, "agi": 1.7, "luc": 1.2 },
    "startingGear": ["s1_bow", "s1_light"],
    "skills": ["rg_mastery", "rg_fleetfoot", "rg_twin_shot", "rg_arrow_rain", "rg_pinning_shot", "rg_drowsing_shot", "rg_quickstep", "rg_forage", "rg_stalker", "rg_keen_senses", "rg_retreat", "rg_heartseeker"]
  },
  {
    "id": "binder", "color": "#a8443a", "front": true,
    "portraits": ["binder_a", "binder_b"],
    "weapons": ["whip", "sword"], "armor": ["light"],
    "base":   { "hp": 54, "tp": 22, "str": 11, "tec": 6, "vit": 8, "wis": 6, "agi": 11, "luc": 9 },
    "growth": { "hp": 5.4, "tp": 1.6, "str": 1.4, "tec": 0.6, "vit": 1.0, "wis": 0.7, "agi": 1.4, "luc": 1.1 },
    "startingGear": ["s1_whip", "s1_light"],
    "skills": ["bd_mastery", "bd_shadowstep", "bd_head_snare", "bd_arm_snare", "bd_leg_snare", "bd_rapture", "bd_viper_lash", "bd_stone_coil", "bd_predator", "bd_hold_fast", "bd_bloodlash", "bd_torment"]
  },
  {
    "id": "cantor", "color": "#d8b04a", "front": false,
    "portraits": ["cantor_a", "cantor_b"],
    "weapons": ["bow", "staff"], "armor": ["light", "robe"],
    "base":   { "hp": 48, "tp": 28, "str": 8, "tec": 9, "vit": 7, "wis": 9, "agi": 9, "luc": 11 },
    "growth": { "hp": 4.8, "tp": 2.1, "str": 0.9, "tec": 1.1, "vit": 0.9, "wis": 1.1, "agi": 1.1, "luc": 1.3 },
    "startingGear": ["s1_bow", "s1_robe"],
    "skills": ["ct_voice", "ct_battle_hymn", "ct_stone_chorale", "ct_quickening", "ct_mending_hymn", "ct_clarity", "ct_canticle", "ct_dirge", "ct_breath", "ct_ballad_shot", "ct_chronicler", "ct_lullaby"]
  },
  {
    "id": "augur", "color": "#5e9c94", "front": false, "unlockFlag": "s1_clear",
    "portraits": ["augur_a", "augur_b"],
    "weapons": ["staff"], "armor": ["robe"],
    "base":   { "hp": 44, "tp": 30, "str": 6, "tec": 12, "vit": 6, "wis": 12, "agi": 8, "luc": 13 },
    "growth": { "hp": 4.4, "tp": 2.4, "str": 0.6, "tec": 1.5, "vit": 0.8, "wis": 1.4, "agi": 1.0, "luc": 1.6 },
    "startingGear": ["s1_staff", "s1_robe"],
    "skills": ["au_lore", "au_reserves", "au_enfeeble", "au_crumble", "au_lull", "au_darken", "au_stiffen", "au_madness", "au_echoes", "au_retribution", "au_final_word", "au_plague_chant"]
  },
  {
    "id": "duelist", "color": "#c8484a", "front": true, "unlockFlag": "s2_clear",
    "portraits": ["duelist_a", "duelist_b"],
    "weapons": ["katana"], "armor": ["light"],
    "base":   { "hp": 56, "tp": 20, "str": 14, "tec": 5, "vit": 7, "wis": 5, "agi": 11, "luc": 8 },
    "growth": { "hp": 5.6, "tp": 1.4, "str": 1.8, "tec": 0.5, "vit": 0.9, "wis": 0.6, "agi": 1.3, "luc": 1.0 },
    "startingGear": ["s2_katana", "s2_light"],
    "skills": ["dl_discipline", "dl_high_stance", "dl_still_stance", "dl_moonslash", "dl_gale_sweep", "dl_iaido", "dl_needles", "dl_swallow", "dl_swiftblade", "dl_follow_through", "dl_hardened", "dl_killing_intent"]
  },
  {
    "id": "arbalist", "color": "#4a6aa8", "front": false, "unlockFlag": "s3_clear",
    "portraits": ["arbalist_a", "arbalist_b"],
    "weapons": ["crossbow"], "armor": ["light"],
    "base":   { "hp": 52, "tp": 24, "str": 13, "tec": 6, "vit": 8, "wis": 7, "agi": 7, "luc": 9 },
    "growth": { "hp": 5.2, "tp": 1.7, "str": 1.7, "tec": 0.7, "vit": 1.0, "wis": 0.8, "agi": 0.8, "luc": 1.0 },
    "startingGear": ["s3_crossbow", "s3_light"],
    "skills": ["ab_mastery", "ab_charged", "ab_fire_bolt", "ab_frost_bolt", "ab_shock_bolt", "ab_ricochet", "ab_skullcracker", "ab_wristbreaker", "ab_kneecap", "ab_remedy", "ab_deadeye", "ab_steady_aim"]
  }
]
`,"../content/enemies/s1.json":`[
  {
    "id": "candle_rat",
    "sprite": "candle_rat",
    "level": 2,
    "kind": "normal",
    "stats": {
      "hp": 0.75,
      "str": 0.9,
      "agi": 1.1
    },
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "rat_tail",
        "chance": 55
      },
      {
        "item": "wax_nub",
        "chance": 18
      },
      {
        "item": "candle_rat_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 3
      },
      {
        "skill": "bite",
        "weight": 2
      },
      {
        "skill": "venom_bite",
        "weight": 1
      }
    ]
  },
  {
    "id": "moss_hound",
    "sprite": "moss_hound",
    "level": 2,
    "kind": "normal",
    "stats": {
      "hp": 0.95,
      "str": 1.05,
      "agi": 1.2
    },
    "res": {
      "ice": 1.25
    },
    "drops": [
      {
        "item": "hound_pelt",
        "chance": 55
      },
      {
        "item": "hound_fang",
        "chance": 18
      },
      {
        "item": "moss_hound_rare",
        "chance": 50,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 3
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "howl",
        "weight": 1
      }
    ]
  },
  {
    "id": "bog_toad",
    "sprite": "bog_toad",
    "level": 3,
    "kind": "normal",
    "stats": {
      "hp": 1.1,
      "str": 0.95,
      "agi": 0.85
    },
    "res": {
      "ice": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "toad_skin",
        "chance": 55
      },
      {
        "item": "lantern_fly",
        "chance": 18
      },
      {
        "item": "bog_toad_rare",
        "chance": 50,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "tongue_lash",
        "weight": 3
      },
      {
        "skill": "venom_bite",
        "weight": 1
      }
    ]
  },
  {
    "id": "hooded_novice",
    "sprite": "hooded_novice",
    "level": 4,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "tec": 1.2,
      "wis": 1.2
    },
    "res": {
      "cut": 1.25
    },
    "drops": [
      {
        "item": "novice_cord",
        "chance": 55
      },
      {
        "item": "ash_bell",
        "chance": 18
      },
      {
        "item": "hooded_novice_rare",
        "chance": 50,
        "when": {
          "element": "cut"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "ember",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      }
    ]
  },
  {
    "id": "fen_cultist",
    "sprite": "fen_cultist",
    "level": 5,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "tec": 1.2,
      "wis": 1.15
    },
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "reed_token",
        "chance": 55
      },
      {
        "item": "fen_censer",
        "chance": 18
      },
      {
        "item": "fen_cultist_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "ember",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      }
    ]
  },
  {
    "id": "lantern_wisp",
    "sprite": "lantern_wisp",
    "level": 6,
    "kind": "normal",
    "stats": {
      "hp": 0.7,
      "tec": 1.2,
      "agi": 1.3
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "fire": 1.5
    },
    "drops": [
      {
        "item": "wisp_glass",
        "chance": 55
      },
      {
        "item": "cold_ember",
        "chance": 18
      },
      {
        "item": "lantern_wisp_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 2
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 1
      }
    ]
  },
  {
    "id": "bramble_archer",
    "sprite": "bramble_archer",
    "level": 6,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "str": 1.1
    },
    "res": {
      "bash": 1.5,
      "stab": 0.75
    },
    "drops": [
      {
        "item": "brittle_bone",
        "chance": 55
      },
      {
        "item": "bramble_shaft",
        "chance": 18
      },
      {
        "item": "bramble_archer_rare",
        "chance": 50,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "arrow",
        "weight": 3
      },
      {
        "skill": "volley",
        "weight": 1
      },
      {
        "skill": "leg_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "mire_witch",
    "sprite": "mire_witch",
    "level": 7,
    "kind": "normal",
    "stats": {
      "hp": 0.95,
      "tec": 1.3,
      "wis": 1.2
    },
    "res": {
      "fire": 1.25,
      "ice": 0.75
    },
    "drops": [
      {
        "item": "mire_root",
        "chance": 55
      },
      {
        "item": "witch_knot",
        "chance": 18
      },
      {
        "item": "mire_witch_rare",
        "chance": 50,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 3
      },
      {
        "skill": "lullaby",
        "weight": 2
      },
      {
        "skill": "toxic_cloud",
        "weight": 1
      }
    ]
  },
  {
    "id": "moss_crone",
    "sprite": "moss_crone",
    "level": 8,
    "kind": "normal",
    "stats": {
      "hp": 1.05,
      "tec": 1.25
    },
    "res": {
      "fire": 1.5,
      "ice": 0.75
    },
    "drops": [
      {
        "item": "crone_moss",
        "chance": 55
      },
      {
        "item": "witch_vial",
        "chance": 18
      },
      {
        "item": "moss_crone_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "ember",
        "weight": 1
      },
      {
        "skill": "spore_burst",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "toxic_cloud",
        "weight": 1
      }
    ]
  },
  {
    "id": "lichen_engine",
    "sprite": "lichen_engine",
    "level": 9,
    "kind": "normal",
    "stats": {
      "hp": 1.3,
      "str": 1.15,
      "vit": 1.35,
      "agi": 0.6
    },
    "res": {
      "volt": 1.5,
      "bash": 0.75,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "lichen_gear",
        "chance": 55
      },
      {
        "item": "moss_spring",
        "chance": 18
      },
      {
        "item": "lichen_engine_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "spore_burst",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "thornling_brute",
    "sprite": "thornling_brute",
    "level": 4,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "thornling_brute_hide",
        "chance": 50
      },
      {
        "item": "thornling_brute_relic",
        "chance": 15
      },
      {
        "item": "thornling_brute_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "thorn_bind",
        "weight": 2
      },
      {
        "skill": "attack",
        "weight": 2
      }
    ]
  },
  {
    "id": "fen_leech",
    "sprite": "fen_leech",
    "level": 4,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "fen_leech_hide",
        "chance": 50
      },
      {
        "item": "fen_leech_relic",
        "chance": 15
      },
      {
        "item": "fen_leech_rare",
        "chance": 40,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "leech_bite",
        "weight": 3
      },
      {
        "skill": "attack",
        "weight": 2
      }
    ]
  },
  {
    "id": "rot_stag",
    "sprite": "rot_stag",
    "level": 5,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "stab": 0.75
    },
    "drops": [
      {
        "item": "rot_stag_hide",
        "chance": 50
      },
      {
        "item": "rot_stag_relic",
        "chance": 15
      },
      {
        "item": "rot_stag_rare",
        "chance": 40,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "antler_charge",
        "weight": 2
      },
      {
        "skill": "trample",
        "weight": 2
      },
      {
        "skill": "howl",
        "weight": 1
      }
    ]
  },
  {
    "id": "mushroom_shaman",
    "sprite": "mushroom_shaman",
    "level": 5,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.75
    },
    "drops": [
      {
        "item": "mushroom_shaman_hide",
        "chance": 50
      },
      {
        "item": "mushroom_shaman_relic",
        "chance": 15
      },
      {
        "item": "mushroom_shaman_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "rot_spores",
        "weight": 2
      },
      {
        "skill": "spore_burst",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "ember",
        "weight": 2
      }
    ]
  },
  {
    "id": "briar_wolf",
    "sprite": "briar_wolf",
    "level": 8,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "briar_wolf_hide",
        "chance": 50
      },
      {
        "item": "briar_wolf_relic",
        "chance": 15
      },
      {
        "item": "briar_wolf_rare",
        "chance": 40,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "thorn_bind",
        "weight": 2
      },
      {
        "skill": "howl",
        "weight": 1
      }
    ]
  },
  {
    "id": "peat_golem",
    "sprite": "peat_golem",
    "level": 8,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "bash": 0.5
    },
    "drops": [
      {
        "item": "peat_golem_hide",
        "chance": 50
      },
      {
        "item": "peat_golem_relic",
        "chance": 15
      },
      {
        "item": "peat_golem_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "peat_slam",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 1
      }
    ]
  },
  {
    "id": "gloom_heron",
    "sprite": "gloom_heron",
    "level": 10,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5
    },
    "drops": [
      {
        "item": "gloom_heron_hide",
        "chance": 50
      },
      {
        "item": "gloom_heron_relic",
        "chance": 15
      },
      {
        "item": "gloom_heron_rare",
        "chance": 40,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "antler_charge",
        "weight": 1
      },
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      }
    ]
  },
  {
    "id": "root_strangler",
    "sprite": "root_strangler",
    "level": 10,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "fire": 1.75,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "root_strangler_hide",
        "chance": 50
      },
      {
        "item": "root_strangler_relic",
        "chance": 15
      },
      {
        "item": "root_strangler_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "strangle",
        "weight": 3
      },
      {
        "skill": "leech_bite",
        "weight": 1
      },
      {
        "skill": "arm_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "marsh_ogre",
    "sprite": "marsh_ogre",
    "level": 11,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "marsh_ogre_hide",
        "chance": 50
      },
      {
        "item": "marsh_ogre_relic",
        "chance": 15
      },
      {
        "item": "marsh_ogre_rare",
        "chance": 40,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "peat_slam",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      }
    ]
  },
  {
    "id": "willow_wight",
    "sprite": "willow_wight",
    "level": 11,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "cut": 0.5,
      "stab": 0.5
    },
    "drops": [
      {
        "item": "willow_wight_hide",
        "chance": 50
      },
      {
        "item": "willow_wight_relic",
        "chance": 15
      },
      {
        "item": "willow_wight_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "willow_dirge",
        "weight": 2
      },
      {
        "skill": "drain",
        "weight": 2
      },
      {
        "skill": "frost",
        "weight": 2
      }
    ]
  },
  {
    "id": "mosshelm_knight",
    "sprite": "mosshelm_knight",
    "scale": 1.15,
    "level": 7,
    "kind": "foe",
    "stats": {
      "hp": 4.2,
      "str": 1.35,
      "vit": 1.3
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "mosshelm_crest",
        "chance": 100
      },
      {
        "item": "coral_antler",
        "chance": 35
      },
      {
        "item": "mosshelm_knight_rare",
        "chance": 100,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 3
      },
      {
        "skill": "rending_slash",
        "weight": 2
      },
      {
        "skill": "sweep",
        "weight": 2
      }
    ]
  },
  {
    "id": "thornback_hound",
    "sprite": "thornback_hound",
    "scale": 1.3,
    "level": 11,
    "kind": "foe",
    "stats": {
      "hp": 3.8,
      "str": 1.3,
      "agi": 1.4
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "thornback_spine",
        "chance": 100
      },
      {
        "item": "thorn_hide",
        "chance": 35
      },
      {
        "item": "thornback_hound_rare",
        "chance": 100,
        "when": {
          "status": "poison"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "howl",
        "weight": 1
      },
      {
        "skill": "trample",
        "weight": 2
      }
    ]
  },
  {
    "id": "reed_mother",
    "sprite": "reed_mother",
    "scale": 1.3,
    "level": 12,
    "kind": "boss",
    "stats": {
      "hp": 11.7,
      "str": 1.2,
      "tec": 1.24,
      "vit": 1.15,
      "wis": 1.15,
      "agi": 0.9
    },
    "res": {
      "fire": 1.5
    },
    "exp": 12,
    "drops": [
      {
        "item": "reed_heart",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "spore_burst",
        "weight": 2
      },
      {
        "skill": "toxic_cloud",
        "weight": 2
      },
      {
        "skill": "sweep",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 1
      },
      {
        "skill": "rampage",
        "weight": 3,
        "hpBelow": 50
      }
    ]
  }
]
`,"../content/enemies/s2.json":`[
  {
    "id": "bilge_rat",
    "sprite": "bilge_rat",
    "level": 13,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "str": 1,
      "agi": 1.15
    },
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "bilge_tail",
        "chance": 55
      },
      {
        "item": "pearl_grit",
        "chance": 18
      },
      {
        "item": "bilge_rat_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 3
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "bite",
        "weight": 1
      }
    ]
  },
  {
    "id": "brine_hexer",
    "sprite": "brine_hexer",
    "level": 13,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "tec": 1.25,
      "wis": 1.2
    },
    "res": {
      "ice": 0.5,
      "volt": 1.5
    },
    "drops": [
      {
        "item": "hexer_salt",
        "chance": 55
      },
      {
        "item": "tide_glass",
        "chance": 18
      },
      {
        "item": "brine_hexer_rare",
        "chance": 50,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 3
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "ice_wave",
        "weight": 1
      }
    ]
  },
  {
    "id": "chain_warden",
    "sprite": "chain_warden",
    "level": 13,
    "kind": "normal",
    "stats": {
      "hp": 1.1,
      "str": 1.15,
      "vit": 1.2,
      "agi": 0.85
    },
    "res": {
      "cut": 0.75,
      "volt": 1.5
    },
    "drops": [
      {
        "item": "rusted_link",
        "chance": 55
      },
      {
        "item": "warden_key",
        "chance": 18
      },
      {
        "item": "chain_warden_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "chain_lash",
        "weight": 2
      },
      {
        "skill": "arm_lock",
        "weight": 1
      },
      {
        "skill": "leg_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "grave_rat",
    "sprite": "grave_rat",
    "level": 14,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "str": 1.05,
      "agi": 1.2
    },
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "grave_tail",
        "chance": 55
      },
      {
        "item": "coffin_nail",
        "chance": 18
      },
      {
        "item": "grave_rat_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "attack",
        "weight": 1
      }
    ]
  },
  {
    "id": "nave_crawler",
    "sprite": "nave_crawler",
    "level": 15,
    "kind": "normal",
    "stats": {
      "hp": 0.95,
      "str": 1.1,
      "agi": 1.2
    },
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "crawler_leg",
        "chance": 55
      },
      {
        "item": "crawler_eye",
        "chance": 18
      },
      {
        "item": "nave_crawler_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 2
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "paralyzing_sting",
        "weight": 1
      }
    ]
  },
  {
    "id": "crypt_eel",
    "sprite": "crypt_eel",
    "level": 15,
    "kind": "normal",
    "stats": {
      "hp": 1.0,
      "str": 1.1,
      "agi": 1.25
    },
    "res": {
      "volt": 1.75,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "eel_slime",
        "chance": 55
      },
      {
        "item": "lamprey_ring",
        "chance": 18
      },
      {
        "item": "crypt_eel_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "drain",
        "weight": 1
      }
    ]
  },
  {
    "id": "barnacle_monk",
    "sprite": "barnacle_monk",
    "level": 16,
    "kind": "normal",
    "stats": {
      "hp": 1.15,
      "tec": 1.15,
      "vit": 1.3,
      "agi": 0.8
    },
    "res": {
      "bash": 0.5,
      "cut": 1.25,
      "volt": 1.25
    },
    "drops": [
      {
        "item": "barnacle_crust",
        "chance": 55
      },
      {
        "item": "sea_censer",
        "chance": 18
      },
      {
        "item": "barnacle_monk_rare",
        "chance": 50,
        "when": {
          "status": "blind"
        }
      }
    ],
    "actions": [
      {
        "skill": "brine_spray",
        "weight": 3
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "ward_magic",
        "weight": 1
      }
    ]
  },
  {
    "id": "drowned_wisp",
    "sprite": "drowned_wisp",
    "level": 17,
    "kind": "normal",
    "stats": {
      "hp": 0.75,
      "tec": 1.25,
      "agi": 1.3
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "volt": 1.5
    },
    "drops": [
      {
        "item": "drowned_glass",
        "chance": 55
      },
      {
        "item": "still_flame",
        "chance": 18
      },
      {
        "item": "drowned_wisp_rare",
        "chance": 50,
        "when": {
          "status": "paralyze"
        }
      }
    ],
    "actions": [
      {
        "skill": "spark",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 2
      }
    ]
  },
  {
    "id": "tide_acolyte",
    "sprite": "tide_acolyte",
    "level": 17,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "tec": 1.15,
      "wis": 1.3
    },
    "res": {
      "fire": 1.25
    },
    "drops": [
      {
        "item": "acolyte_beads",
        "chance": 55
      },
      {
        "item": "tidal_censer",
        "chance": 18
      },
      {
        "item": "tide_acolyte_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 2
      },
      {
        "skill": "ward_magic",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 1
      }
    ]
  },
  {
    "id": "lantern_wraith",
    "sprite": "lantern_wraith",
    "level": 18,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "tec": 1.35,
      "agi": 1.3
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "fire": 1.5
    },
    "drops": [
      {
        "item": "wraith_veil",
        "chance": 55
      },
      {
        "item": "drowned_lamp",
        "chance": 18
      },
      {
        "item": "lantern_wraith_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "drain",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "frost",
        "weight": 3
      }
    ]
  },
  {
    "id": "drowned_sexton",
    "sprite": "drowned_sexton",
    "level": 16,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "drowned_sexton_hide",
        "chance": 50
      },
      {
        "item": "drowned_sexton_relic",
        "chance": 15
      },
      {
        "item": "drowned_sexton_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "attack",
        "weight": 3
      }
    ]
  },
  {
    "id": "coral_crab",
    "sprite": "coral_crab",
    "level": 16,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "cut": 0.5,
      "stab": 0.5
    },
    "drops": [
      {
        "item": "coral_crab_hide",
        "chance": 50
      },
      {
        "item": "coral_crab_relic",
        "chance": 15
      },
      {
        "item": "coral_crab_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "arm_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "kelp_hangman",
    "sprite": "kelp_hangman",
    "level": 17,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "kelp_hangman_hide",
        "chance": 50
      },
      {
        "item": "kelp_hangman_relic",
        "chance": 15
      },
      {
        "item": "kelp_hangman_rare",
        "chance": 40,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "strangle",
        "weight": 3
      },
      {
        "skill": "rending_slash",
        "weight": 2
      }
    ]
  },
  {
    "id": "bell_jelly",
    "sprite": "bell_jelly",
    "level": 17,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "volt": 1.75,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "bell_jelly_hide",
        "chance": 50
      },
      {
        "item": "bell_jelly_relic",
        "chance": 15
      },
      {
        "item": "bell_jelly_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "paralyzing_sting",
        "weight": 2
      },
      {
        "skill": "spark",
        "weight": 2
      },
      {
        "skill": "ink_cloud",
        "weight": 1
      }
    ]
  },
  {
    "id": "tide_gargoyle",
    "sprite": "tide_gargoyle",
    "level": 19,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "tide_gargoyle_hide",
        "chance": 50
      },
      {
        "item": "tide_gargoyle_relic",
        "chance": 15
      },
      {
        "item": "tide_gargoyle_rare",
        "chance": 40,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "tide_crush",
        "weight": 1
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "sunken_squire",
    "sprite": "sunken_squire",
    "level": 19,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "sunken_squire_hide",
        "chance": 50
      },
      {
        "item": "sunken_squire_relic",
        "chance": 15
      },
      {
        "item": "sunken_squire_rare",
        "chance": 40,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "anchor_swing",
        "weight": 2
      },
      {
        "skill": "rending_slash",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      }
    ]
  },
  {
    "id": "abyss_angler",
    "sprite": "abyss_angler",
    "level": 19,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "abyss_angler_hide",
        "chance": 50
      },
      {
        "item": "abyss_angler_relic",
        "chance": 15
      },
      {
        "item": "abyss_angler_rare",
        "chance": 40,
        "when": {
          "status": "blind"
        }
      }
    ],
    "actions": [
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      }
    ]
  },
  {
    "id": "silt_siren",
    "sprite": "silt_siren",
    "level": 19,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "silt_siren_hide",
        "chance": 50
      },
      {
        "item": "silt_siren_relic",
        "chance": 15
      },
      {
        "item": "silt_siren_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "siren_song",
        "weight": 2
      },
      {
        "skill": "tide_crush",
        "weight": 2
      },
      {
        "skill": "frost",
        "weight": 1
      }
    ]
  },
  {
    "id": "anchor_brute",
    "sprite": "anchor_brute",
    "level": 20,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "anchor_brute_hide",
        "chance": 50
      },
      {
        "item": "anchor_brute_relic",
        "chance": 15
      },
      {
        "item": "anchor_brute_rare",
        "chance": 40,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "anchor_swing",
        "weight": 3
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "crypt_octopus",
    "sprite": "crypt_octopus",
    "level": 20,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "volt": 1.75,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "crypt_octopus_hide",
        "chance": 50
      },
      {
        "item": "crypt_octopus_relic",
        "chance": 15
      },
      {
        "item": "crypt_octopus_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "ink_cloud",
        "weight": 2
      },
      {
        "skill": "arm_lock",
        "weight": 1
      },
      {
        "skill": "tide_crush",
        "weight": 2
      }
    ]
  },
  {
    "id": "tidewarden",
    "sprite": "tidewarden",
    "scale": 1.2,
    "level": 18,
    "kind": "foe",
    "stats": {
      "hp": 4.3,
      "str": 1.35,
      "vit": 1.4,
      "agi": 0.8
    },
    "res": {
      "bash": 0.5,
      "volt": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "tide_helm",
        "chance": 100
      },
      {
        "item": "brine_iron",
        "chance": 35
      },
      {
        "item": "tidewarden_rare",
        "chance": 100,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "stunning_blow",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "rampage",
        "weight": 1
      }
    ]
  },
  {
    "id": "weeping_crone",
    "sprite": "weeping_crone",
    "scale": 1.3,
    "level": 22,
    "kind": "foe",
    "stats": {
      "hp": 3.6,
      "tec": 1.4,
      "wis": 1.3
    },
    "res": {
      "ice": 0.5,
      "fire": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "crone_tear",
        "chance": 100
      },
      {
        "item": "weeping_veil",
        "chance": 35
      },
      {
        "item": "weeping_crone_rare",
        "chance": 100,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "ice_wave",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 2
      }
    ]
  },
  {
    "id": "drowned_bishop",
    "sprite": "drowned_bishop",
    "scale": 1.3,
    "level": 23,
    "kind": "boss",
    "stats": {
      "hp": 11.7,
      "str": 1.14,
      "tec": 1.36,
      "vit": 1.1,
      "wis": 1.3
    },
    "res": {
      "ice": 0.25,
      "volt": 1.5
    },
    "exp": 12,
    "drops": [
      {
        "item": "bishop_mitre",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 2
      },
      {
        "skill": "ice_wave",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 1
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "dark_hymn",
        "weight": 3,
        "hpBelow": 50
      }
    ]
  }
]
`,"../content/enemies/s3.json":`[
  {
    "id": "salt_sentinel",
    "sprite": "salt_sentinel",
    "level": 23,
    "kind": "normal",
    "stats": {
      "hp": 1.2,
      "str": 1.15,
      "vit": 1.35,
      "agi": 0.75
    },
    "res": {
      "bash": 0.5,
      "volt": 1.5
    },
    "drops": [
      {
        "item": "salt_shard",
        "chance": 55
      },
      {
        "item": "sentinel_core",
        "chance": 18
      },
      {
        "item": "salt_sentinel_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "stunning_blow",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "ossuary_crawler",
    "sprite": "ossuary_crawler",
    "level": 23,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "str": 1.1,
      "agi": 1.25
    },
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "bone_leg",
        "chance": 55
      },
      {
        "item": "skull_lamp",
        "chance": 18
      },
      {
        "item": "ossuary_crawler_rare",
        "chance": 50,
        "when": {
          "status": "blind"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 2
      },
      {
        "skill": "leg_lock",
        "weight": 1
      },
      {
        "skill": "venom_bite",
        "weight": 2
      }
    ]
  },
  {
    "id": "marrow_acolyte",
    "sprite": "marrow_acolyte",
    "level": 23,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "tec": 1.2,
      "wis": 1.3
    },
    "res": {
      "fire": 1.25
    },
    "drops": [
      {
        "item": "marrow_wax",
        "chance": 55
      },
      {
        "item": "bone_rosary",
        "chance": 18
      },
      {
        "item": "marrow_acolyte_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "mend_ally",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      }
    ]
  },
  {
    "id": "salt_moth",
    "sprite": "salt_moth",
    "level": 24,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "tec": 1.2,
      "agi": 1.4
    },
    "res": {
      "fire": 1.75,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "moth_dust",
        "chance": 55
      },
      {
        "item": "bone_wing",
        "chance": 18
      },
      {
        "item": "salt_moth_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "dust_wings",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 1
      },
      {
        "skill": "claw",
        "weight": 3
      }
    ]
  },
  {
    "id": "salt_archer",
    "sprite": "salt_archer",
    "level": 25,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "str": 1.15,
      "agi": 1.1
    },
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "salt_bone",
        "chance": 55
      },
      {
        "item": "white_fletch",
        "chance": 18
      },
      {
        "item": "salt_archer_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "arrow",
        "weight": 3
      },
      {
        "skill": "volley",
        "weight": 2
      },
      {
        "skill": "head_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "brine_skull",
    "sprite": "brine_skull",
    "level": 26,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "tec": 1.35,
      "wis": 1.2
    },
    "res": {
      "bash": 1.5,
      "ice": 0.25,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "salt_crystal",
        "chance": 55
      },
      {
        "item": "ghost_ember",
        "chance": 18
      },
      {
        "item": "brine_skull_rare",
        "chance": 50,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 2
      },
      {
        "skill": "ice_wave",
        "weight": 2
      },
      {
        "skill": "death_touch",
        "weight": 1
      }
    ]
  },
  {
    "id": "ossuary_hound",
    "sprite": "ossuary_hound",
    "level": 27,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "str": 1.2,
      "agi": 1.25
    },
    "res": {
      "fire": 1.25
    },
    "drops": [
      {
        "item": "salt_pelt",
        "chance": 55
      },
      {
        "item": "grave_fang",
        "chance": 18
      },
      {
        "item": "ossuary_hound_rare",
        "chance": 50,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "trample",
        "weight": 2
      },
      {
        "skill": "howl",
        "weight": 1
      }
    ]
  },
  {
    "id": "bone_archer",
    "sprite": "bone_archer",
    "level": 27,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "str": 1.2,
      "agi": 1.15
    },
    "res": {
      "bash": 1.5,
      "stab": 0.5
    },
    "drops": [
      {
        "item": "bone_shaft",
        "chance": 55
      },
      {
        "item": "archer_ring",
        "chance": 18
      },
      {
        "item": "bone_archer_rare",
        "chance": 50,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "arrow",
        "weight": 3
      },
      {
        "skill": "volley",
        "weight": 2
      },
      {
        "skill": "leg_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "salt_hexer",
    "sprite": "salt_hexer",
    "level": 29,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "tec": 1.3,
      "wis": 1.25
    },
    "res": {
      "ice": 0.5,
      "fire": 1.5
    },
    "drops": [
      {
        "item": "hex_salt",
        "chance": 55
      },
      {
        "item": "salt_eye",
        "chance": 18
      },
      {
        "item": "salt_hexer_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "petrify_gaze",
        "weight": 1
      },
      {
        "skill": "frost",
        "weight": 2
      },
      {
        "skill": "ice_wave",
        "weight": 2
      }
    ]
  },
  {
    "id": "carrion_knight",
    "sprite": "carrion_knight",
    "level": 30,
    "kind": "normal",
    "stats": {
      "hp": 1.25,
      "str": 1.3,
      "vit": 1.3,
      "agi": 0.85
    },
    "res": {
      "fire": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "carrion_plate",
        "chance": 55
      },
      {
        "item": "black_pennant",
        "chance": 18
      },
      {
        "item": "carrion_knight_rare",
        "chance": 50,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      }
    ]
  },
  {
    "id": "salt_golem",
    "sprite": "salt_golem",
    "level": 26,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "cut": 0.5,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "salt_golem_hide",
        "chance": 50
      },
      {
        "item": "salt_golem_relic",
        "chance": 15
      },
      {
        "item": "salt_golem_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "salt_storm",
        "weight": 1
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "bone_vulture",
    "sprite": "bone_vulture",
    "level": 26,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "fire": 1.25
    },
    "drops": [
      {
        "item": "bone_vulture_hide",
        "chance": 50
      },
      {
        "item": "bone_vulture_relic",
        "chance": 15
      },
      {
        "item": "bone_vulture_rare",
        "chance": 40,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "wing_gale",
        "weight": 1
      },
      {
        "skill": "dust_wings",
        "weight": 1
      }
    ]
  },
  {
    "id": "ossuary_abbot",
    "sprite": "ossuary_abbot",
    "level": 27,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "bash": 1.25
    },
    "drops": [
      {
        "item": "ossuary_abbot_hide",
        "chance": 50
      },
      {
        "item": "ossuary_abbot_relic",
        "chance": 15
      },
      {
        "item": "ossuary_abbot_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "lich_curse",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "frost",
        "weight": 2
      }
    ]
  },
  {
    "id": "crystal_scorpion",
    "sprite": "crystal_scorpion",
    "level": 27,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "crystal_scorpion_hide",
        "chance": 50
      },
      {
        "item": "crystal_scorpion_relic",
        "chance": 15
      },
      {
        "item": "crystal_scorpion_rare",
        "chance": 40,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "crystal_sting",
        "weight": 2
      },
      {
        "skill": "claw",
        "weight": 3
      }
    ]
  },
  {
    "id": "marrow_drake",
    "sprite": "marrow_drake",
    "level": 29,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "fire": 1.25
    },
    "drops": [
      {
        "item": "marrow_drake_hide",
        "chance": 50
      },
      {
        "item": "marrow_drake_relic",
        "chance": 15
      },
      {
        "item": "marrow_drake_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 2
      },
      {
        "skill": "salt_storm",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 2
      }
    ]
  },
  {
    "id": "salt_widow",
    "sprite": "salt_widow",
    "level": 29,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "salt_widow_hide",
        "chance": 50
      },
      {
        "item": "salt_widow_relic",
        "chance": 15
      },
      {
        "item": "salt_widow_rare",
        "chance": 40,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "leg_lock",
        "weight": 2
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "crystal_sting",
        "weight": 1
      }
    ]
  },
  {
    "id": "reliquary_knight",
    "sprite": "reliquary_knight",
    "level": 31,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "reliquary_knight_hide",
        "chance": 50
      },
      {
        "item": "reliquary_knight_relic",
        "chance": 15
      },
      {
        "item": "reliquary_knight_rare",
        "chance": 40,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      },
      {
        "skill": "ward_magic",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 2
      }
    ]
  },
  {
    "id": "skull_totem",
    "sprite": "skull_totem",
    "level": 31,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "bash": 1.75
    },
    "drops": [
      {
        "item": "skull_totem_hide",
        "chance": 50
      },
      {
        "item": "skull_totem_relic",
        "chance": 15
      },
      {
        "item": "skull_totem_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "bone_rain",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "ice_wave",
        "weight": 1
      }
    ]
  },
  {
    "id": "brine_lich",
    "sprite": "brine_lich",
    "level": 32,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5,
      "ice": 0.25
    },
    "drops": [
      {
        "item": "brine_lich_hide",
        "chance": 50
      },
      {
        "item": "brine_lich_relic",
        "chance": 15
      },
      {
        "item": "brine_lich_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "lich_curse",
        "weight": 1
      },
      {
        "skill": "salt_storm",
        "weight": 2
      },
      {
        "skill": "drain",
        "weight": 2
      }
    ]
  },
  {
    "id": "femur_giant",
    "sprite": "femur_giant",
    "level": 32,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "stab": 0.5
    },
    "drops": [
      {
        "item": "femur_giant_hide",
        "chance": 50
      },
      {
        "item": "femur_giant_relic",
        "chance": 15
      },
      {
        "item": "femur_giant_rare",
        "chance": 40,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "trample",
        "weight": 2
      },
      {
        "skill": "bone_rain",
        "weight": 1
      }
    ]
  },
  {
    "id": "salted_knight",
    "sprite": "salted_knight",
    "scale": 1.2,
    "level": 28,
    "kind": "foe",
    "stats": {
      "hp": 4.4,
      "str": 1.4,
      "vit": 1.35
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "salted_plume",
        "chance": 100
      },
      {
        "item": "knight_salt",
        "chance": 35
      },
      {
        "item": "salted_knight_rare",
        "chance": 100,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "sweep",
        "weight": 2
      },
      {
        "skill": "arm_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "the_gaoler",
    "sprite": "the_gaoler",
    "scale": 1.35,
    "level": 32,
    "kind": "foe",
    "stats": {
      "hp": 4.2,
      "str": 1.35,
      "vit": 1.3,
      "agi": 1.1
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "gaoler_ring",
        "chance": 100
      },
      {
        "item": "iron_tongue",
        "chance": 35
      },
      {
        "item": "the_gaoler_rare",
        "chance": 100,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "chain_lash",
        "weight": 3
      },
      {
        "skill": "head_lock",
        "weight": 1
      },
      {
        "skill": "arm_lock",
        "weight": 1
      },
      {
        "skill": "leg_lock",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "salt_abbess",
    "sprite": "salt_abbess",
    "scale": 1.3,
    "level": 33,
    "kind": "boss",
    "stats": {
      "hp": 11.7,
      "str": 1.1,
      "tec": 1.4,
      "vit": 1.2,
      "wis": 1.35
    },
    "res": {
      "ice": 0.5,
      "fire": 1.5
    },
    "exp": 12,
    "drops": [
      {
        "item": "abbess_veil",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "frost",
        "weight": 2
      },
      {
        "skill": "ice_wave",
        "weight": 2
      },
      {
        "skill": "petrify_gaze",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "cataclysm",
        "weight": 2,
        "hpBelow": 40
      }
    ]
  }
]
`,"../content/enemies/s4.json":`[
  {
    "id": "tallow_rat",
    "sprite": "tallow_rat",
    "level": 34,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "str": 1.05,
      "agi": 1.15
    },
    "res": {
      "fire": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "tallow_tail",
        "chance": 55
      },
      {
        "item": "melted_bell",
        "chance": 18
      },
      {
        "item": "tallow_rat_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "attack",
        "weight": 2
      },
      {
        "skill": "bite",
        "weight": 2
      },
      {
        "skill": "venom_bite",
        "weight": 1
      }
    ]
  },
  {
    "id": "wick_cultist",
    "sprite": "wick_cultist",
    "level": 34,
    "kind": "normal",
    "stats": {
      "hp": 0.95,
      "tec": 1.25,
      "wis": 1.15
    },
    "res": {
      "fire": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "wick_cord",
        "chance": 55
      },
      {
        "item": "ash_mask",
        "chance": 18
      },
      {
        "item": "wick_cultist_rare",
        "chance": 50,
        "when": {
          "status": "poison"
        }
      }
    ],
    "actions": [
      {
        "skill": "ember",
        "weight": 2
      },
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "curse_mark",
        "weight": 1
      }
    ]
  },
  {
    "id": "foundry_wisp",
    "sprite": "foundry_wisp",
    "level": 34,
    "kind": "normal",
    "stats": {
      "hp": 0.75,
      "tec": 1.3,
      "agi": 1.35
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "ice": 1.5,
      "fire": 0
    },
    "drops": [
      {
        "item": "furnace_glass",
        "chance": 55
      },
      {
        "item": "living_flame",
        "chance": 18
      },
      {
        "item": "foundry_wisp_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "ember",
        "weight": 2
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 1
      }
    ]
  },
  {
    "id": "slag_imp",
    "sprite": "slag_imp",
    "level": 35,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "tec": 1.2,
      "agi": 1.35
    },
    "res": {
      "fire": 0,
      "ice": 1.75
    },
    "drops": [
      {
        "item": "slag_bead",
        "chance": 55
      },
      {
        "item": "forge_tongs",
        "chance": 18
      },
      {
        "item": "slag_imp_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "molten_spit",
        "weight": 3
      },
      {
        "skill": "ember",
        "weight": 2
      },
      {
        "skill": "attack",
        "weight": 1
      }
    ]
  },
  {
    "id": "foundry_warden",
    "sprite": "foundry_warden",
    "level": 36,
    "kind": "normal",
    "stats": {
      "hp": 1.15,
      "str": 1.2,
      "vit": 1.25,
      "agi": 0.85
    },
    "res": {
      "cut": 0.75,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "hot_link",
        "chance": 55
      },
      {
        "item": "foundry_key",
        "chance": 18
      },
      {
        "item": "foundry_warden_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "chain_lash",
        "weight": 2
      },
      {
        "skill": "heavy_blow",
        "weight": 1
      },
      {
        "skill": "arm_lock",
        "weight": 1
      },
      {
        "skill": "leg_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "drip_mimic",
    "sprite": "drip_mimic",
    "level": 37,
    "kind": "normal",
    "stats": {
      "hp": 1.15,
      "str": 1.35,
      "vit": 1.1,
      "agi": 0.9
    },
    "res": {
      "fire": 0.5,
      "ice": 1.5,
      "bash": 1.25
    },
    "drops": [
      {
        "item": "mimic_wax",
        "chance": 55
      },
      {
        "item": "brass_candelabra",
        "chance": 18
      },
      {
        "item": "drip_mimic_rare",
        "chance": 50,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "mimic_snap",
        "weight": 3
      },
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "tallow_crone",
    "sprite": "tallow_crone",
    "level": 38,
    "kind": "normal",
    "stats": {
      "hp": 1.05,
      "tec": 1.35,
      "wis": 1.2
    },
    "res": {
      "fire": 0.5,
      "volt": 1.25
    },
    "drops": [
      {
        "item": "tallow_lump",
        "chance": 55
      },
      {
        "item": "crone_ladle",
        "chance": 18
      },
      {
        "item": "tallow_crone_rare",
        "chance": 50,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "fire_wave",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "ember",
        "weight": 1
      }
    ]
  },
  {
    "id": "wax_sentinel",
    "sprite": "wax_sentinel",
    "level": 38,
    "kind": "normal",
    "stats": {
      "hp": 1.25,
      "str": 1.2,
      "vit": 1.35,
      "agi": 0.7
    },
    "res": {
      "fire": 1.5,
      "bash": 0.5
    },
    "drops": [
      {
        "item": "wax_plate",
        "chance": 55
      },
      {
        "item": "sentinel_wick",
        "chance": 18
      },
      {
        "item": "wax_sentinel_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "rampage",
        "weight": 1
      }
    ]
  },
  {
    "id": "hollow_hound",
    "sprite": "hollow_hound",
    "level": 38,
    "kind": "normal",
    "stats": {
      "hp": 1.0,
      "str": 1.25,
      "agi": 1.3
    },
    "res": {
      "ice": 1.5,
      "fire": 0.75
    },
    "drops": [
      {
        "item": "hollow_pelt",
        "chance": 55
      },
      {
        "item": "wax_fang",
        "chance": 18
      },
      {
        "item": "hollow_hound_rare",
        "chance": 50,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "howl",
        "weight": 1
      },
      {
        "skill": "rampage",
        "weight": 1
      }
    ]
  },
  {
    "id": "forge_bellows",
    "sprite": "forge_bellows",
    "level": 40,
    "kind": "normal",
    "stats": {
      "hp": 1.2,
      "tec": 1.25,
      "vit": 1.2,
      "agi": 0.8
    },
    "res": {
      "fire": 0.5,
      "cut": 1.5
    },
    "drops": [
      {
        "item": "bellows_leather",
        "chance": 55
      },
      {
        "item": "spark_nozzle",
        "chance": 18
      },
      {
        "item": "forge_bellows_rare",
        "chance": 50,
        "when": {
          "element": "cut"
        }
      }
    ],
    "actions": [
      {
        "skill": "scald",
        "weight": 3
      },
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "ember",
        "weight": 2
      }
    ]
  },
  {
    "id": "tallow_ogre",
    "sprite": "tallow_ogre",
    "level": 37,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "fire": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "tallow_ogre_hide",
        "chance": 50
      },
      {
        "item": "tallow_ogre_relic",
        "chance": 15
      },
      {
        "item": "tallow_ogre_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "wax_drench",
        "weight": 2
      }
    ]
  },
  {
    "id": "kiln_toad",
    "sprite": "kiln_toad",
    "level": 37,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 0,
      "ice": 1.75
    },
    "drops": [
      {
        "item": "kiln_toad_hide",
        "chance": 50
      },
      {
        "item": "kiln_toad_relic",
        "chance": 15
      },
      {
        "item": "kiln_toad_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "cinder_breath",
        "weight": 2
      },
      {
        "skill": "tongue_lash",
        "weight": 2
      },
      {
        "skill": "molten_spit",
        "weight": 1
      }
    ]
  },
  {
    "id": "candle_knight",
    "sprite": "candle_knight",
    "level": 38,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "candle_knight_hide",
        "chance": 50
      },
      {
        "item": "candle_knight_relic",
        "chance": 15
      },
      {
        "item": "candle_knight_rare",
        "chance": 40,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "ember",
        "weight": 1
      },
      {
        "skill": "rally",
        "weight": 1
      }
    ]
  },
  {
    "id": "anvil_beetle",
    "sprite": "anvil_beetle",
    "level": 38,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "bash": 0.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "anvil_beetle_hide",
        "chance": 50
      },
      {
        "item": "anvil_beetle_relic",
        "chance": 15
      },
      {
        "item": "anvil_beetle_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "anvil_drop",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "trample",
        "weight": 2
      }
    ]
  },
  {
    "id": "wax_effigy",
    "sprite": "wax_effigy",
    "level": 40,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "fire": 1.75,
      "bash": 1.25
    },
    "drops": [
      {
        "item": "wax_effigy_hide",
        "chance": 50
      },
      {
        "item": "wax_effigy_relic",
        "chance": 15
      },
      {
        "item": "wax_effigy_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "curse_mark",
        "weight": 2
      },
      {
        "skill": "wax_drench",
        "weight": 2
      },
      {
        "skill": "death_touch",
        "weight": 1
      }
    ]
  },
  {
    "id": "cinder_wyrm",
    "sprite": "cinder_wyrm",
    "level": 40,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.75,
      "fire": 0
    },
    "drops": [
      {
        "item": "cinder_wyrm_hide",
        "chance": 50
      },
      {
        "item": "cinder_wyrm_relic",
        "chance": 15
      },
      {
        "item": "cinder_wyrm_rare",
        "chance": 40,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "cinder_breath",
        "weight": 2
      },
      {
        "skill": "bite",
        "weight": 3
      }
    ]
  },
  {
    "id": "foundry_golem",
    "sprite": "foundry_golem",
    "level": 40,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "fire": 0,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "foundry_golem_hide",
        "chance": 50
      },
      {
        "item": "foundry_golem_relic",
        "chance": 15
      },
      {
        "item": "foundry_golem_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "furnace_blast",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "wick_witch",
    "sprite": "wick_witch",
    "level": 40,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "fire": 0.5
    },
    "drops": [
      {
        "item": "wick_witch_hide",
        "chance": 50
      },
      {
        "item": "wick_witch_relic",
        "chance": 15
      },
      {
        "item": "wick_witch_rare",
        "chance": 40,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "fire_wave",
        "weight": 2
      },
      {
        "skill": "wax_drench",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      }
    ]
  },
  {
    "id": "smelter_brute",
    "sprite": "smelter_brute",
    "level": 42,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "fire": 0.5
    },
    "drops": [
      {
        "item": "smelter_brute_hide",
        "chance": 50
      },
      {
        "item": "smelter_brute_relic",
        "chance": 15
      },
      {
        "item": "smelter_brute_rare",
        "chance": 40,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "anvil_drop",
        "weight": 2
      },
      {
        "skill": "scald",
        "weight": 2
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "ingot_mimic",
    "sprite": "ingot_mimic",
    "level": 42,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "cut": 0.5,
      "stab": 0.5
    },
    "drops": [
      {
        "item": "ingot_mimic_hide",
        "chance": 50
      },
      {
        "item": "ingot_mimic_relic",
        "chance": 15
      },
      {
        "item": "ingot_mimic_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "mimic_snap",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "devour",
        "weight": 1
      }
    ]
  },
  {
    "id": "wax_spinner",
    "sprite": "wax_spinner",
    "scale": 1.4,
    "level": 39,
    "kind": "foe",
    "stats": {
      "hp": 4.3,
      "str": 1.35,
      "agi": 1.35
    },
    "res": {
      "fire": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "spinner_silk",
        "chance": 100
      },
      {
        "item": "spinner_fang",
        "chance": 35
      },
      {
        "item": "wax_spinner_rare",
        "chance": 100,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "paralyzing_sting",
        "weight": 2
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "trample",
        "weight": 1
      }
    ]
  },
  {
    "id": "candle_abbot",
    "sprite": "candle_abbot",
    "scale": 1.3,
    "level": 43,
    "kind": "foe",
    "stats": {
      "hp": 3.8,
      "tec": 1.45,
      "wis": 1.4
    },
    "res": {
      "fire": 0.25,
      "ice": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "abbot_candle",
        "chance": 100
      },
      {
        "item": "tallow_crown",
        "chance": 35
      },
      {
        "item": "candle_abbot_rare",
        "chance": 100,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "fire_wave",
        "weight": 3
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "ember",
        "weight": 2
      }
    ]
  },
  {
    "id": "wick_engine",
    "sprite": "wick_engine",
    "scale": 1.3,
    "level": 44,
    "kind": "boss",
    "stats": {
      "hp": 10,
      "str": 1.36,
      "tec": 1.3,
      "vit": 1.4,
      "wis": 1.1,
      "agi": 0.8
    },
    "res": {
      "fire": 0.25,
      "ice": 1.5,
      "bash": 0.75
    },
    "exp": 12,
    "drops": [
      {
        "item": "engine_heart",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "fire_wave",
        "weight": 2
      },
      {
        "skill": "rampage",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "cataclysm",
        "weight": 2,
        "hpBelow": 40
      }
    ]
  }
]
`,"../content/enemies/s5.json":`[
  {
    "id": "choir_knight",
    "sprite": "choir_knight",
    "level": 44,
    "kind": "normal",
    "stats": {
      "hp": 1.15,
      "str": 1.2,
      "vit": 1.25
    },
    "res": {
      "volt": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "rust_plate",
        "chance": 55
      },
      {
        "item": "choir_plume",
        "chance": 18
      },
      {
        "item": "choir_knight_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "rending_slash",
        "weight": 2
      },
      {
        "skill": "sweep",
        "weight": 1
      },
      {
        "skill": "attack",
        "weight": 2
      }
    ]
  },
  {
    "id": "bell_archer",
    "sprite": "bell_archer",
    "level": 44,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "str": 1.15,
      "agi": 1.15
    },
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "bell_bone",
        "chance": 55
      },
      {
        "item": "iron_fletch",
        "chance": 18
      },
      {
        "item": "bell_archer_rare",
        "chance": 50,
        "when": {
          "status": "paralyze"
        }
      }
    ],
    "actions": [
      {
        "skill": "arrow",
        "weight": 2
      },
      {
        "skill": "volley",
        "weight": 2
      },
      {
        "skill": "arm_lock",
        "weight": 1
      }
    ]
  },
  {
    "id": "rust_hexer",
    "sprite": "rust_hexer",
    "level": 44,
    "kind": "normal",
    "stats": {
      "hp": 0.9,
      "tec": 1.3,
      "wis": 1.2
    },
    "res": {
      "volt": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "rust_dust",
        "chance": 55
      },
      {
        "item": "hex_bell",
        "chance": 18
      },
      {
        "item": "rust_hexer_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "spark",
        "weight": 2
      },
      {
        "skill": "volt_wave",
        "weight": 1
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      }
    ]
  },
  {
    "id": "clapper_bat",
    "sprite": "clapper_bat",
    "level": 45,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "str": 1.15,
      "agi": 1.45
    },
    "res": {
      "volt": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "bat_bell",
        "chance": 55
      },
      {
        "item": "rust_membrane",
        "chance": 18
      },
      {
        "item": "clapper_bat_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "toll",
        "weight": 2
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      }
    ]
  },
  {
    "id": "iron_hound",
    "sprite": "iron_hound",
    "level": 46,
    "kind": "normal",
    "stats": {
      "hp": 1.05,
      "str": 1.25,
      "agi": 1.3
    },
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "iron_pelt",
        "chance": 55
      },
      {
        "item": "iron_fang",
        "chance": 18
      },
      {
        "item": "iron_hound_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "howl",
        "weight": 1
      }
    ]
  },
  {
    "id": "rust_cherub",
    "sprite": "rust_cherub",
    "level": 46,
    "kind": "normal",
    "stats": {
      "hp": 1.1,
      "tec": 1.25,
      "wis": 1.25
    },
    "res": {
      "volt": 1.5,
      "bash": 0.75,
      "ice": 1.25
    },
    "drops": [
      {
        "item": "cherub_scrap",
        "chance": 55
      },
      {
        "item": "broken_trumpet",
        "chance": 18
      },
      {
        "item": "rust_cherub_rare",
        "chance": 50,
        "when": {
          "status": "paralyze"
        }
      }
    ],
    "actions": [
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "spark",
        "weight": 3
      }
    ]
  },
  {
    "id": "choir_crawler",
    "sprite": "choir_crawler",
    "level": 48,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "str": 1.2,
      "agi": 1.25
    },
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "pipe_leg",
        "chance": 55
      },
      {
        "item": "choir_eye",
        "chance": 18
      },
      {
        "item": "choir_crawler_rare",
        "chance": 50,
        "when": {
          "status": "blind"
        }
      }
    ],
    "actions": [
      {
        "skill": "paralyzing_sting",
        "weight": 2
      },
      {
        "skill": "leg_lock",
        "weight": 1
      },
      {
        "skill": "bite",
        "weight": 2
      }
    ]
  },
  {
    "id": "hollow_cantor",
    "sprite": "hollow_cantor",
    "level": 48,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "tec": 1.25,
      "wis": 1.3
    },
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "cantor_beads",
        "chance": 55
      },
      {
        "item": "hymnal_page",
        "chance": 18
      },
      {
        "item": "hollow_cantor_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      },
      {
        "skill": "mend_ally",
        "weight": 1
      },
      {
        "skill": "lullaby",
        "weight": 1
      }
    ]
  },
  {
    "id": "organ_spider",
    "sprite": "organ_spider",
    "level": 48,
    "kind": "normal",
    "stats": {
      "hp": 1.05,
      "str": 1.25,
      "agi": 1.3
    },
    "res": {
      "bash": 1.5,
      "fire": 1.25
    },
    "drops": [
      {
        "item": "organ_pipe",
        "chance": 55
      },
      {
        "item": "steam_gland",
        "chance": 18
      },
      {
        "item": "organ_spider_rare",
        "chance": 50,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "leg_lock",
        "weight": 1
      },
      {
        "skill": "shrapnel",
        "weight": 2
      },
      {
        "skill": "paralyzing_sting",
        "weight": 1
      },
      {
        "skill": "claw",
        "weight": 2
      }
    ]
  },
  {
    "id": "tolling_monk",
    "sprite": "tolling_monk",
    "level": 50,
    "kind": "normal",
    "stats": {
      "hp": 1.3,
      "str": 1.35,
      "vit": 1.3,
      "agi": 0.75
    },
    "res": {
      "volt": 1.5,
      "stab": 1.25,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "bell_rope",
        "chance": 55
      },
      {
        "item": "monk_mallet",
        "chance": 18
      },
      {
        "item": "tolling_monk_rare",
        "chance": 50,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "toll",
        "weight": 2
      },
      {
        "skill": "stunning_blow",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 3
      }
    ]
  },
  {
    "id": "chime_knight",
    "sprite": "chime_knight",
    "level": 47,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "chime_knight_hide",
        "chance": 50
      },
      {
        "item": "chime_knight_relic",
        "chance": 15
      },
      {
        "item": "chime_knight_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "chime_burst",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "gargoyle_cantor",
    "sprite": "gargoyle_cantor",
    "level": 47,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "gargoyle_cantor_hide",
        "chance": 50
      },
      {
        "item": "gargoyle_cantor_relic",
        "chance": 15
      },
      {
        "item": "gargoyle_cantor_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "dirge",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      }
    ]
  },
  {
    "id": "bellhead_brute",
    "sprite": "bellhead_brute",
    "level": 48,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "bash": 0.5
    },
    "drops": [
      {
        "item": "bellhead_brute_hide",
        "chance": 50
      },
      {
        "item": "bellhead_brute_relic",
        "chance": 15
      },
      {
        "item": "bellhead_brute_rare",
        "chance": 40,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "toll",
        "weight": 2
      },
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "stunning_blow",
        "weight": 1
      }
    ]
  },
  {
    "id": "rust_raven",
    "sprite": "rust_raven",
    "level": 48,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "rust_raven_hide",
        "chance": 50
      },
      {
        "item": "rust_raven_relic",
        "chance": 15
      },
      {
        "item": "rust_raven_rare",
        "chance": 40,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "wing_gale",
        "weight": 2
      }
    ]
  },
  {
    "id": "organ_golem",
    "sprite": "organ_golem",
    "level": 50,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "organ_golem_hide",
        "chance": 50
      },
      {
        "item": "organ_golem_relic",
        "chance": 15
      },
      {
        "item": "organ_golem_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "shrapnel",
        "weight": 2
      },
      {
        "skill": "chime_burst",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "censer_monk",
    "sprite": "censer_monk",
    "level": 50,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5
    },
    "drops": [
      {
        "item": "censer_monk_hide",
        "chance": 50
      },
      {
        "item": "censer_monk_relic",
        "chance": 15
      },
      {
        "item": "censer_monk_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "toxic_cloud",
        "weight": 1
      },
      {
        "skill": "fire_wave",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 1
      }
    ]
  },
  {
    "id": "choir_automaton",
    "sprite": "choir_automaton",
    "level": 50,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "volt": 1.75,
      "bash": 1.25
    },
    "drops": [
      {
        "item": "choir_automaton_hide",
        "chance": 50
      },
      {
        "item": "choir_automaton_relic",
        "chance": 15
      },
      {
        "item": "choir_automaton_rare",
        "chance": 40,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "clockwork_volley",
        "weight": 2
      },
      {
        "skill": "dirge",
        "weight": 1
      },
      {
        "skill": "spark",
        "weight": 2
      }
    ]
  },
  {
    "id": "tuning_fork_imp",
    "sprite": "tuning_fork_imp",
    "level": 50,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "tuning_fork_imp_hide",
        "chance": 50
      },
      {
        "item": "tuning_fork_imp_relic",
        "chance": 15
      },
      {
        "item": "tuning_fork_imp_rare",
        "chance": 40,
        "when": {
          "status": "paralyze"
        }
      }
    ],
    "actions": [
      {
        "skill": "chime_burst",
        "weight": 2
      },
      {
        "skill": "stunning_blow",
        "weight": 1
      },
      {
        "skill": "claw",
        "weight": 2
      }
    ]
  },
  {
    "id": "requiem_knight",
    "sprite": "requiem_knight",
    "level": 52,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "stab": 1.25
    },
    "drops": [
      {
        "item": "requiem_knight_hide",
        "chance": 50
      },
      {
        "item": "requiem_knight_relic",
        "chance": 15
      },
      {
        "item": "requiem_knight_rare",
        "chance": 40,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "toll",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "dirge",
        "weight": 1
      }
    ]
  },
  {
    "id": "bronze_lion",
    "sprite": "bronze_lion",
    "level": 52,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5,
      "bash": 0.75
    },
    "drops": [
      {
        "item": "bronze_lion_hide",
        "chance": 50
      },
      {
        "item": "bronze_lion_relic",
        "chance": 15
      },
      {
        "item": "bronze_lion_rare",
        "chance": 40,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "bronze_roar",
        "weight": 1
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "rampage",
        "weight": 1
      }
    ]
  },
  {
    "id": "bell_colossus",
    "sprite": "bell_colossus",
    "scale": 1.45,
    "level": 49,
    "kind": "foe",
    "stats": {
      "hp": 4.6,
      "str": 1.45,
      "vit": 1.4,
      "agi": 0.75
    },
    "res": {
      "bash": 0.5,
      "volt": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "great_clapper",
        "chance": 100
      },
      {
        "item": "bell_bronze",
        "chance": 35
      },
      {
        "item": "bell_colossus_rare",
        "chance": 100,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "rampage",
        "weight": 2
      },
      {
        "skill": "stunning_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "requiem_wraith",
    "sprite": "requiem_wraith",
    "scale": 1.4,
    "level": 53,
    "kind": "foe",
    "stats": {
      "hp": 3.6,
      "tec": 1.5,
      "agi": 1.4
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "fire": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "requiem_lamp",
        "chance": 100
      },
      {
        "item": "grave_wick",
        "chance": 35
      },
      {
        "item": "requiem_wraith_rare",
        "chance": 100,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "death_touch",
        "weight": 1
      },
      {
        "skill": "volt_wave",
        "weight": 2
      },
      {
        "skill": "drain",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      }
    ]
  },
  {
    "id": "choirmaster",
    "sprite": "choirmaster",
    "scale": 1.5,
    "level": 54,
    "kind": "boss",
    "stats": {
      "hp": 11.7,
      "str": 1.44,
      "tec": 1.24,
      "vit": 1.3,
      "wis": 1.2
    },
    "res": {
      "volt": 1.5,
      "cut": 0.5
    },
    "exp": 12,
    "drops": [
      {
        "item": "choir_baton",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "rending_slash",
        "weight": 2
      },
      {
        "skill": "sweep",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      },
      {
        "skill": "volt_wave",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "cataclysm",
        "weight": 2,
        "hpBelow": 40
      }
    ]
  }
]
`,"../content/enemies/s6.json":`[
  {
    "id": "haloed_warden",
    "sprite": "haloed_warden",
    "level": 55,
    "kind": "normal",
    "stats": {
      "hp": 1.2,
      "str": 1.25,
      "vit": 1.3
    },
    "res": {
      "cut": 0.75
    },
    "drops": [
      {
        "item": "halo_link",
        "chance": 55
      },
      {
        "item": "warden_halo",
        "chance": 18
      },
      {
        "item": "haloed_warden_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "chain_lash",
        "weight": 2
      },
      {
        "skill": "head_lock",
        "weight": 1
      },
      {
        "skill": "arm_lock",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 2
      }
    ]
  },
  {
    "id": "starved_crone",
    "sprite": "starved_crone",
    "level": 55,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "tec": 1.4,
      "wis": 1.25
    },
    "res": {
      "volt": 0.5,
      "fire": 1.25
    },
    "drops": [
      {
        "item": "starved_hair",
        "chance": 55
      },
      {
        "item": "void_vial",
        "chance": 18
      },
      {
        "item": "starved_crone_rare",
        "chance": 50,
        "when": {
          "status": "leg"
        }
      }
    ],
    "actions": [
      {
        "skill": "volt_wave",
        "weight": 2
      },
      {
        "skill": "curse_mark",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 2
      },
      {
        "skill": "mend_ally",
        "weight": 1
      }
    ]
  },
  {
    "id": "unhaloed_pilgrim",
    "sprite": "unhaloed_pilgrim",
    "level": 55,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "tec": 1.3,
      "wis": 1.2,
      "agi": 1.1
    },
    "res": {
      "ice": 1.5
    },
    "drops": [
      {
        "item": "pilgrim_ash",
        "chance": 55
      },
      {
        "item": "broken_halo",
        "chance": 18
      },
      {
        "item": "unhaloed_pilgrim_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "petrify_gaze",
        "weight": 1
      },
      {
        "skill": "spark",
        "weight": 1
      }
    ]
  },
  {
    "id": "halo_wisp",
    "sprite": "halo_wisp",
    "level": 56,
    "kind": "normal",
    "stats": {
      "hp": 0.8,
      "tec": 1.45,
      "agi": 1.45
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "halo_mote",
        "chance": 55
      },
      {
        "item": "weeping_lens",
        "chance": 18
      },
      {
        "item": "halo_wisp_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "blinding_glare",
        "weight": 2
      },
      {
        "skill": "spark",
        "weight": 3
      },
      {
        "skill": "volt_wave",
        "weight": 1
      }
    ]
  },
  {
    "id": "seraph_husk",
    "sprite": "seraph_husk",
    "level": 57,
    "kind": "normal",
    "stats": {
      "hp": 1.3,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "res": {
      "bash": 0.5,
      "fire": 1.5
    },
    "drops": [
      {
        "item": "husk_shell",
        "chance": 55
      },
      {
        "item": "seraph_feather",
        "chance": 18
      },
      {
        "item": "seraph_husk_rare",
        "chance": 50,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 2
      },
      {
        "skill": "rampage",
        "weight": 1
      },
      {
        "skill": "harden",
        "weight": 1
      },
      {
        "skill": "stunning_blow",
        "weight": 1
      }
    ]
  },
  {
    "id": "shattered_cherub",
    "sprite": "shattered_cherub",
    "level": 57,
    "kind": "normal",
    "stats": {
      "hp": 1.2,
      "tec": 1.35,
      "vit": 1.3
    },
    "res": {
      "bash": 1.5,
      "cut": 0.5,
      "stab": 0.75
    },
    "drops": [
      {
        "item": "marble_shard",
        "chance": 55
      },
      {
        "item": "violet_core",
        "chance": 18
      },
      {
        "item": "shattered_cherub_rare",
        "chance": 50,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "shrapnel",
        "weight": 2
      },
      {
        "skill": "petrify_gaze",
        "weight": 1
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      }
    ]
  },
  {
    "id": "halo_eater",
    "sprite": "halo_eater",
    "level": 59,
    "kind": "normal",
    "stats": {
      "hp": 1,
      "str": 1.3,
      "agi": 1.4
    },
    "res": {
      "ice": 1.5
    },
    "drops": [
      {
        "item": "eater_tooth",
        "chance": 55
      },
      {
        "item": "light_gland",
        "chance": 18
      },
      {
        "item": "halo_eater_rare",
        "chance": 50,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "devour",
        "weight": 1
      },
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "bite",
        "weight": 2
      }
    ]
  },
  {
    "id": "fallen_light",
    "sprite": "fallen_light",
    "level": 59,
    "kind": "normal",
    "stats": {
      "hp": 0.85,
      "tec": 1.45,
      "agi": 1.4
    },
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "fallen_glass",
        "chance": 55
      },
      {
        "item": "pure_light",
        "chance": 18
      },
      {
        "item": "fallen_light_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "ice_wave",
        "weight": 1
      },
      {
        "skill": "volt_wave",
        "weight": 1
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 1
      }
    ]
  },
  {
    "id": "feather_drake",
    "sprite": "feather_drake",
    "level": 59,
    "kind": "normal",
    "stats": {
      "hp": 1.1,
      "str": 1.35,
      "agi": 1.4
    },
    "res": {
      "ice": 1.5,
      "fire": 0.75
    },
    "drops": [
      {
        "item": "drake_quill",
        "chance": 55
      },
      {
        "item": "halo_horn",
        "chance": 18
      },
      {
        "item": "feather_drake_rare",
        "chance": 50,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "feather_storm",
        "weight": 2
      },
      {
        "skill": "claw",
        "weight": 3
      },
      {
        "skill": "fire_wave",
        "weight": 1
      }
    ]
  },
  {
    "id": "penitent_giant",
    "sprite": "penitent_giant",
    "level": 61,
    "kind": "normal",
    "stats": {
      "hp": 1.5,
      "str": 1.45,
      "vit": 1.4,
      "agi": 0.65
    },
    "res": {
      "fire": 1.5,
      "bash": 0.75,
      "stab": 0.75
    },
    "drops": [
      {
        "item": "sackcloth",
        "chance": 55
      },
      {
        "item": "carved_slab",
        "chance": 18
      },
      {
        "item": "penitent_giant_rare",
        "chance": 50,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "penance",
        "weight": 2
      },
      {
        "skill": "trample",
        "weight": 2
      },
      {
        "skill": "weaken",
        "weight": 1
      }
    ]
  },
  {
    "id": "fallen_paladin",
    "sprite": "fallen_paladin",
    "level": 58,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "cut": 0.75
    },
    "drops": [
      {
        "item": "fallen_paladin_hide",
        "chance": 50
      },
      {
        "item": "fallen_paladin_relic",
        "chance": 15
      },
      {
        "item": "fallen_paladin_rare",
        "chance": 40,
        "when": {
          "status": "arm"
        }
      }
    ],
    "actions": [
      {
        "skill": "holy_smite",
        "weight": 2
      },
      {
        "skill": "rending_slash",
        "weight": 2
      },
      {
        "skill": "rally",
        "weight": 1
      }
    ]
  },
  {
    "id": "halo_serpent",
    "sprite": "halo_serpent",
    "level": 58,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "fire": 0.5
    },
    "drops": [
      {
        "item": "halo_serpent_hide",
        "chance": 50
      },
      {
        "item": "halo_serpent_relic",
        "chance": 15
      },
      {
        "item": "halo_serpent_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "venom_bite",
        "weight": 2
      },
      {
        "skill": "volt_wave",
        "weight": 1
      },
      {
        "skill": "holy_smite",
        "weight": 1
      }
    ]
  },
  {
    "id": "throne_watcher",
    "sprite": "throne_watcher",
    "level": 59,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "cut": 0.5,
      "stab": 0.5,
      "ice": 1.5
    },
    "drops": [
      {
        "item": "throne_watcher_hide",
        "chance": 50
      },
      {
        "item": "throne_watcher_relic",
        "chance": 15
      },
      {
        "item": "throne_watcher_rare",
        "chance": 40,
        "when": {
          "withinTurn": 2
        }
      }
    ],
    "actions": [
      {
        "skill": "watching_gaze",
        "weight": 2
      },
      {
        "skill": "blinding_glare",
        "weight": 1
      },
      {
        "skill": "holy_smite",
        "weight": 2
      }
    ]
  },
  {
    "id": "ashen_seraph",
    "sprite": "ashen_seraph",
    "level": 59,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "fire": 0.25
    },
    "drops": [
      {
        "item": "ashen_seraph_hide",
        "chance": 50
      },
      {
        "item": "ashen_seraph_relic",
        "chance": 15
      },
      {
        "item": "ashen_seraph_rare",
        "chance": 40,
        "when": {
          "element": "ice"
        }
      }
    ],
    "actions": [
      {
        "skill": "wing_gale",
        "weight": 2
      },
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "claw",
        "weight": 2
      }
    ]
  },
  {
    "id": "void_pilgrim",
    "sprite": "void_pilgrim",
    "level": 61,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "volt": 1.5
    },
    "drops": [
      {
        "item": "void_pilgrim_hide",
        "chance": 50
      },
      {
        "item": "void_pilgrim_relic",
        "chance": 15
      },
      {
        "item": "void_pilgrim_rare",
        "chance": 40,
        "when": {
          "status": "sleep"
        }
      }
    ],
    "actions": [
      {
        "skill": "eclipse",
        "weight": 1
      },
      {
        "skill": "drain",
        "weight": 2
      },
      {
        "skill": "lich_curse",
        "weight": 1
      }
    ]
  },
  {
    "id": "marble_lion",
    "sprite": "marble_lion",
    "level": 61,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "marble_lion_hide",
        "chance": 50
      },
      {
        "item": "marble_lion_relic",
        "chance": 15
      },
      {
        "item": "marble_lion_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "bronze_roar",
        "weight": 1
      },
      {
        "skill": "bite",
        "weight": 3
      },
      {
        "skill": "petrify_gaze",
        "weight": 1
      }
    ]
  },
  {
    "id": "lightless_angel",
    "sprite": "lightless_angel",
    "level": 61,
    "kind": "elite",
    "stats": {
      "hp": 2.1,
      "str": 1.4,
      "vit": 1.15,
      "agi": 1.15
    },
    "exp": 1.8,
    "res": {
      "fire": 1.5
    },
    "drops": [
      {
        "item": "lightless_angel_hide",
        "chance": 50
      },
      {
        "item": "lightless_angel_relic",
        "chance": 15
      },
      {
        "item": "lightless_angel_rare",
        "chance": 40,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "judgment",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "wing_gale",
        "weight": 1
      }
    ]
  },
  {
    "id": "chalice_golem",
    "sprite": "chalice_golem",
    "level": 61,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5,
      "ice": 0.5
    },
    "drops": [
      {
        "item": "chalice_golem_hide",
        "chance": 50
      },
      {
        "item": "chalice_golem_relic",
        "chance": 15
      },
      {
        "item": "chalice_golem_rare",
        "chance": 40,
        "when": {
          "status": "head"
        }
      }
    ],
    "actions": [
      {
        "skill": "holy_smite",
        "weight": 1
      },
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "mend_ally",
        "weight": 1
      }
    ]
  },
  {
    "id": "eclipse_knight",
    "sprite": "eclipse_knight",
    "level": 63,
    "kind": "elite",
    "stats": {
      "hp": 2.5,
      "str": 1.3,
      "vit": 1.4,
      "agi": 0.8
    },
    "exp": 1.8,
    "res": {
      "ice": 1.5,
      "cut": 0.5
    },
    "drops": [
      {
        "item": "eclipse_knight_hide",
        "chance": 50
      },
      {
        "item": "eclipse_knight_relic",
        "chance": 15
      },
      {
        "item": "eclipse_knight_rare",
        "chance": 40,
        "when": {
          "withinTurn": 3
        }
      }
    ],
    "actions": [
      {
        "skill": "eclipse",
        "weight": 1
      },
      {
        "skill": "rending_slash",
        "weight": 3
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "archon_husk",
    "sprite": "archon_husk",
    "level": 63,
    "kind": "elite",
    "stats": {
      "hp": 2.0,
      "tec": 1.45,
      "wis": 1.3,
      "agi": 1.1
    },
    "exp": 1.8,
    "res": {
      "bash": 1.5
    },
    "drops": [
      {
        "item": "archon_husk_hide",
        "chance": 50
      },
      {
        "item": "archon_husk_relic",
        "chance": 15
      },
      {
        "item": "archon_husk_rare",
        "chance": 40,
        "when": {
          "element": "bash"
        }
      }
    ],
    "actions": [
      {
        "skill": "judgment",
        "weight": 1
      },
      {
        "skill": "wing_gale",
        "weight": 2
      },
      {
        "skill": "watching_gaze",
        "weight": 1
      }
    ]
  },
  {
    "id": "reed_unborn",
    "sprite": "reed_unborn",
    "scale": 1.25,
    "level": 60,
    "kind": "foe",
    "stats": {
      "hp": 4.8,
      "tec": 1.45,
      "str": 1.3,
      "vit": 1.3
    },
    "res": {
      "fire": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "unborn_reed",
        "chance": 100
      },
      {
        "item": "violet_seed",
        "chance": 35
      },
      {
        "item": "reed_unborn_rare",
        "chance": 100,
        "when": {
          "element": "fire"
        }
      }
    ],
    "actions": [
      {
        "skill": "toxic_cloud",
        "weight": 2
      },
      {
        "skill": "lullaby",
        "weight": 2
      },
      {
        "skill": "rampage",
        "weight": 2
      },
      {
        "skill": "dark_hymn",
        "weight": 2
      }
    ]
  },
  {
    "id": "censer_engine",
    "sprite": "censer_engine",
    "scale": 1.25,
    "level": 64,
    "kind": "foe",
    "stats": {
      "hp": 5,
      "str": 1.5,
      "vit": 1.5,
      "agi": 0.8
    },
    "res": {
      "bash": 0.5,
      "volt": 1.5
    },
    "exp": 2.5,
    "drops": [
      {
        "item": "censer_gear",
        "chance": 100
      },
      {
        "item": "halo_piston",
        "chance": 35
      },
      {
        "item": "censer_engine_rare",
        "chance": 100,
        "when": {
          "element": "volt"
        }
      }
    ],
    "actions": [
      {
        "skill": "heavy_blow",
        "weight": 3
      },
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "rampage",
        "weight": 2
      },
      {
        "skill": "harden",
        "weight": 1
      }
    ]
  },
  {
    "id": "unhaloed_saint",
    "sprite": "unhaloed_saint",
    "scale": 1.4,
    "level": 65,
    "kind": "boss",
    "stats": {
      "hp": 17.16,
      "str": 1.4,
      "tec": 1.5,
      "vit": 1.35,
      "wis": 1.4,
      "agi": 1.1
    },
    "exp": 12,
    "drops": [
      {
        "item": "saint_halo",
        "chance": 100
      }
    ],
    "actions": [
      {
        "skill": "dark_hymn",
        "weight": 2
      },
      {
        "skill": "fire_wave",
        "weight": 1
      },
      {
        "skill": "ice_wave",
        "weight": 1
      },
      {
        "skill": "volt_wave",
        "weight": 1
      },
      {
        "skill": "petrify_gaze",
        "weight": 1
      },
      {
        "skill": "maddening_wail",
        "weight": 1
      },
      {
        "skill": "weaken",
        "weight": 1
      },
      {
        "skill": "cataclysm",
        "weight": 3,
        "hpBelow": 50
      }
    ]
  }
]
`,"../content/enemy-skills/common.json":`[
  { "id": "attack", "target": "one", "effects": [{ "kind": "damage", "power": 100 }] },
  { "id": "bite", "part": "head", "target": "one", "effects": [{ "kind": "damage", "power": 115, "element": "stab" }] },
  { "id": "claw", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 110, "element": "cut" }] },
  { "id": "heavy_blow", "part": "arm", "target": "one", "speed": 0.7, "effects": [{ "kind": "damage", "power": 170, "element": "bash" }] },
  { "id": "rending_slash", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 150, "element": "cut" }] },
  { "id": "sweep", "part": "arm", "target": "row", "effects": [{ "kind": "damage", "power": 95, "element": "cut" }] },
  { "id": "trample", "part": "leg", "target": "row", "effects": [{ "kind": "damage", "power": 110, "element": "bash" }] },
  { "id": "rampage", "part": "leg", "target": "all", "speed": 0.8, "effects": [{ "kind": "damage", "power": 90, "element": "bash" }] },
  { "id": "arrow", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 110, "element": "stab", "ranged": true }] },
  { "id": "volley", "part": "arm", "target": "random", "effects": [{ "kind": "damage", "power": 65, "element": "stab", "ranged": true, "hits": 3 }] },
  { "id": "venom_bite", "part": "head", "target": "one", "effects": [{ "kind": "damage", "power": 90, "element": "stab" }, { "kind": "inflict", "status": "poison", "chance": 45 }] },
  { "id": "toxic_cloud", "part": "head", "target": "all", "effects": [{ "kind": "inflict", "status": "poison", "chance": 35 }] },
  { "id": "spore_burst", "part": "none", "target": "row", "effects": [{ "kind": "inflict", "status": "sleep", "chance": 35 }] },
  { "id": "lullaby", "part": "head", "target": "all", "effects": [{ "kind": "inflict", "status": "sleep", "chance": 30 }] },
  { "id": "blinding_glare", "part": "head", "target": "row", "effects": [{ "kind": "inflict", "status": "blind", "chance": 45 }] },
  { "id": "paralyzing_sting", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 80, "element": "stab" }, { "kind": "inflict", "status": "paralyze", "chance": 40 }] },
  { "id": "maddening_wail", "part": "head", "target": "all", "effects": [{ "kind": "inflict", "status": "panic", "chance": 25 }] },
  { "id": "curse_mark", "part": "head", "target": "one", "effects": [{ "kind": "inflict", "status": "curse", "chance": 55 }] },
  { "id": "petrify_gaze", "part": "head", "target": "one", "effects": [{ "kind": "inflict", "status": "petrify", "chance": 25 }] },
  { "id": "death_touch", "part": "arm", "target": "one", "speed": 0.6, "effects": [{ "kind": "inflict", "status": "death", "chance": 15 }] },
  { "id": "stunning_blow", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 110, "element": "bash" }, { "kind": "inflict", "status": "stun", "chance": 40 }] },
  { "id": "head_lock", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 80, "element": "bash" }, { "kind": "inflict", "status": "head", "chance": 45 }] },
  { "id": "arm_lock", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 80, "element": "bash" }, { "kind": "inflict", "status": "arm", "chance": 45 }] },
  { "id": "leg_lock", "part": "leg", "target": "one", "effects": [{ "kind": "damage", "power": 80, "element": "bash" }, { "kind": "inflict", "status": "leg", "chance": 45 }] },
  { "id": "chain_lash", "part": "arm", "target": "row", "effects": [{ "kind": "damage", "power": 80, "element": "cut" }, { "kind": "inflict", "status": "arm", "chance": 25 }] },
  { "id": "ember", "part": "head", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 130, "element": "fire" }] },
  { "id": "frost", "part": "head", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 130, "element": "ice" }] },
  { "id": "spark", "part": "head", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 130, "element": "volt" }] },
  { "id": "fire_wave", "part": "head", "target": "all", "speed": 0.8, "effects": [{ "kind": "damage", "stat": "tec", "power": 80, "element": "fire" }] },
  { "id": "ice_wave", "part": "head", "target": "all", "speed": 0.8, "effects": [{ "kind": "damage", "stat": "tec", "power": 80, "element": "ice" }] },
  { "id": "volt_wave", "part": "head", "target": "all", "speed": 0.8, "effects": [{ "kind": "damage", "stat": "tec", "power": 80, "element": "volt" }] },
  { "id": "drain", "part": "head", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 110, "element": "pure", "drain": 0.6 }] },
  { "id": "dark_hymn", "part": "head", "target": "all", "effects": [{ "kind": "damage", "stat": "tec", "power": 100, "element": "pure" }] },
  { "id": "mend_ally", "part": "head", "target": "ally", "effects": [{ "kind": "heal", "power": 30 }] },
  { "id": "rally", "part": "head", "target": "allyAll", "priority": true, "effects": [{ "kind": "buff", "mod": "patk", "amount": 30, "turns": 3 }] },
  { "id": "harden", "part": "none", "target": "self", "priority": true, "effects": [{ "kind": "buff", "mod": "pdef", "amount": 40, "turns": 3 }] },
  { "id": "ward_magic", "part": "head", "target": "allyAll", "priority": true, "effects": [{ "kind": "buff", "mod": "mdef", "amount": 35, "turns": 3 }] },
  { "id": "howl", "part": "head", "target": "all", "effects": [{ "kind": "buff", "mod": "pdef", "amount": -25, "turns": 3 }] },
  { "id": "weaken", "part": "head", "target": "all", "effects": [{ "kind": "buff", "mod": "patk", "amount": -25, "turns": 3 }] },
  { "id": "devour", "part": "head", "target": "one", "speed": 0.8, "effects": [{ "kind": "damage", "power": 210, "element": "stab", "drain": 0.3 }] },
  { "id": "cataclysm", "part": "none", "target": "all", "speed": 0.5, "effects": [{ "kind": "damage", "stat": "tec", "power": 145, "element": "pure" }] },
  { "id": "wait", "part": "none", "target": "self", "effects": [] },
  { "id": "tongue_lash", "part": "head", "target": "one", "effects": [{ "kind": "damage", "power": 95, "element": "bash" }, { "kind": "inflict", "status": "arm", "chance": 30 }] },
  { "id": "brine_spray", "part": "head", "target": "row", "effects": [{ "kind": "damage", "stat": "tec", "power": 85, "element": "ice" }, { "kind": "inflict", "status": "blind", "chance": 25 }] },
  { "id": "scald", "part": "head", "target": "all", "effects": [{ "kind": "damage", "stat": "tec", "power": 75, "element": "fire" }] },
  { "id": "molten_spit", "part": "head", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 120, "element": "fire" }, { "kind": "inflict", "status": "poison", "chance": 35 }] },
  { "id": "toll", "part": "none", "target": "all", "effects": [{ "kind": "damage", "power": 55, "element": "bash" }, { "kind": "inflict", "status": "paralyze", "chance": 20 }] },
  { "id": "shrapnel", "part": "none", "target": "row", "effects": [{ "kind": "damage", "power": 105, "element": "stab" }] },
  { "id": "feather_storm", "part": "arm", "target": "all", "effects": [{ "kind": "damage", "power": 75, "element": "cut" }] },
  { "id": "penance", "part": "arm", "target": "one", "speed": 0.6, "effects": [{ "kind": "damage", "power": 240, "element": "bash" }] },
  { "id": "dust_wings", "part": "none", "target": "row", "effects": [{ "kind": "inflict", "status": "blind", "chance": 40 }] },
  { "id": "mimic_snap", "part": "head", "target": "one", "speed": 1.3, "effects": [{ "kind": "damage", "power": 150, "element": "stab" }] },
  { "id": "thorn_bind", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 110, "element": "cut" }, { "kind": "inflict", "status": "leg", "chance": 40 }] },
  { "id": "leech_bite", "part": "head", "target": "one", "effects": [{ "kind": "damage", "power": 120, "element": "stab", "drain": 0.5 }] },
  { "id": "antler_charge", "part": "head", "target": "one", "speed": 0.8, "effects": [{ "kind": "damage", "power": 190, "element": "stab" }] },
  { "id": "rot_spores", "part": "none", "target": "all", "effects": [{ "kind": "inflict", "status": "poison", "chance": 40 }] },
  { "id": "peat_slam", "part": "arm", "target": "row", "effects": [{ "kind": "damage", "power": 115, "element": "bash" }, { "kind": "inflict", "status": "blind", "chance": 20 }] },
  { "id": "strangle", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "power": 90, "element": "bash" }, { "kind": "inflict", "status": "head", "chance": 45 }] },
  { "id": "willow_dirge", "part": "head", "target": "all", "effects": [{ "kind": "inflict", "status": "sleep", "chance": 30 }] },
  { "id": "anchor_swing", "part": "arm", "target": "row", "speed": 0.7, "effects": [{ "kind": "damage", "power": 140, "element": "bash" }] },
  { "id": "ink_cloud", "part": "none", "target": "all", "effects": [{ "kind": "inflict", "status": "blind", "chance": 35 }] },
  { "id": "tide_crush", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 165, "element": "ice" }] },
  { "id": "siren_song", "part": "head", "target": "row", "effects": [{ "kind": "inflict", "status": "panic", "chance": 35 }] },
  { "id": "salt_storm", "part": "none", "target": "all", "effects": [{ "kind": "damage", "stat": "tec", "power": 90, "element": "ice" }, { "kind": "inflict", "status": "blind", "chance": 15 }] },
  { "id": "bone_rain", "part": "arm", "target": "random", "effects": [{ "kind": "damage", "power": 60, "element": "stab", "ranged": true, "hits": 4 }] },
  { "id": "crystal_sting", "part": "leg", "target": "one", "effects": [{ "kind": "damage", "power": 120, "element": "stab" }, { "kind": "inflict", "status": "petrify", "chance": 20 }] },
  { "id": "lich_curse", "part": "head", "target": "row", "effects": [{ "kind": "inflict", "status": "curse", "chance": 45 }] },
  { "id": "wax_drench", "part": "arm", "target": "row", "effects": [{ "kind": "damage", "stat": "tec", "power": 95, "element": "fire" }, { "kind": "inflict", "status": "arm", "chance": 30 }] },
  { "id": "cinder_breath", "part": "head", "target": "row", "effects": [{ "kind": "damage", "stat": "tec", "power": 125, "element": "fire" }] },
  { "id": "furnace_blast", "part": "none", "target": "all", "speed": 0.6, "effects": [{ "kind": "damage", "stat": "tec", "power": 120, "element": "fire" }] },
  { "id": "anvil_drop", "part": "leg", "target": "one", "speed": 0.6, "effects": [{ "kind": "damage", "power": 230, "element": "bash" }, { "kind": "inflict", "status": "stun", "chance": 30 }] },
  { "id": "chime_burst", "part": "none", "target": "all", "effects": [{ "kind": "damage", "stat": "tec", "power": 80, "element": "volt" }, { "kind": "inflict", "status": "paralyze", "chance": 20 }] },
  { "id": "dirge", "part": "head", "target": "all", "effects": [{ "kind": "buff", "mod": "patk", "amount": -25, "turns": 3 }] },
  { "id": "clockwork_volley", "part": "arm", "target": "random", "effects": [{ "kind": "damage", "power": 55, "element": "bash", "ranged": true, "hits": 5 }] },
  { "id": "bronze_roar", "part": "head", "target": "all", "effects": [{ "kind": "buff", "mod": "pdef", "amount": -30, "turns": 3 }, { "kind": "inflict", "status": "stun", "chance": 15 }] },
  { "id": "holy_smite", "part": "arm", "target": "one", "effects": [{ "kind": "damage", "stat": "tec", "power": 180, "element": "pure" }] },
  { "id": "eclipse", "part": "none", "target": "all", "speed": 0.6, "effects": [{ "kind": "damage", "stat": "tec", "power": 125, "element": "pure" }] },
  { "id": "judgment", "part": "head", "target": "one", "speed": 0.5, "effects": [{ "kind": "damage", "stat": "tec", "power": 260, "element": "pure" }] },
  { "id": "watching_gaze", "part": "head", "target": "row", "effects": [{ "kind": "inflict", "status": "petrify", "chance": 20 }, { "kind": "inflict", "status": "panic", "chance": 20 }] },
  { "id": "wing_gale", "part": "arm", "target": "all", "effects": [{ "kind": "damage", "power": 95, "element": "cut" }] }
]
`,"../content/floors.json":`[
  {
    "floor": 1,
    "stratum": "s1",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "candle_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "moss_hound"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "moss_hound",
          "moss_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_rat",
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_hound",
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bog_toad",
          "candle_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "thornling_brute"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fen_leech"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "wax_nub",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "moss_herb",
          "weight": 3
        },
        {
          "item": "bitter_root",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "green_slate",
          "weight": 3
        },
        {
          "item": "candle_stub",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "root_wood",
          "weight": 3
        },
        {
          "item": "amber_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 2,
    "stratum": "s1",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "candle_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "moss_hound"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "candle_rat",
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hooded_novice",
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad",
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_rat",
          "bog_toad",
          "candle_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fen_leech",
          "moss_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "rot_stag",
          "candle_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hooded_novice",
          "mushroom_shaman",
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rot_stag",
          "mushroom_shaman"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "hound_fang",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "moss_herb",
          "weight": 3
        },
        {
          "item": "bitter_root",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "green_slate",
          "weight": 3
        },
        {
          "item": "candle_stub",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "root_wood",
          "weight": 3
        },
        {
          "item": "amber_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 3,
    "stratum": "s1",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "moss_hound",
          "moss_hound",
          "moss_hound"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "hooded_novice",
          "hooded_novice",
          "hooded_novice"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "lantern_wisp",
          "bramble_archer",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "moss_hound",
          "moss_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hooded_novice",
          "moss_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hooded_novice",
          "bramble_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad",
          "bramble_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "bog_toad",
          "bramble_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fen_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fen_cultist",
          "bramble_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "fen_cultist",
          "bramble_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "rot_stag",
          "candle_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "briar_wolf",
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_hound",
          "peat_golem",
          "moss_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "briar_wolf",
          "peat_golem"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "ash_bell",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "moss_herb",
          "weight": 3
        },
        {
          "item": "bitter_root",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "green_slate",
          "weight": 3
        },
        {
          "item": "candle_stub",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "root_wood",
          "weight": 3
        },
        {
          "item": "amber_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 4,
    "stratum": "s1",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "hooded_novice",
          "hooded_novice",
          "hooded_novice"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "lantern_wisp",
          "lantern_wisp",
          "lantern_wisp"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "lantern_wisp",
          "hooded_novice"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "bramble_archer",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bog_toad",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wisp",
          "bog_toad",
          "lantern_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fen_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fen_cultist",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "fen_cultist",
          "moss_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "mire_witch"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "mire_witch",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wisp",
          "mire_witch",
          "lantern_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "peat_golem",
          "hooded_novice"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "gloom_heron",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "root_strangler",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "gloom_heron",
          "root_strangler"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "cold_ember",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "moss_herb",
          "weight": 3
        },
        {
          "item": "bitter_root",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "green_slate",
          "weight": 3
        },
        {
          "item": "candle_stub",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "root_wood",
          "weight": 3
        },
        {
          "item": "amber_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 5,
    "stratum": "s1",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "lantern_wisp",
          "lantern_wisp"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "bramble_archer",
          "bramble_archer",
          "bramble_archer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "moss_crone",
          "moss_crone",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "moss_crone",
          "bramble_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wisp",
          "bramble_archer",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bramble_archer",
          "moss_crone",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "bramble_archer",
          "bramble_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fen_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fen_cultist",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wisp",
          "fen_cultist",
          "lantern_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "mire_witch"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "mire_witch",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "mire_witch",
          "moss_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "lichen_engine"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lichen_engine",
          "lantern_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wisp",
          "lichen_engine",
          "lantern_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "gloom_heron",
          "lantern_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "marsh_ogre",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "moss_crone",
          "willow_wight",
          "moss_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marsh_ogre",
          "willow_wight"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "bramble_shaft",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "moss_herb",
          "weight": 3
        },
        {
          "item": "bitter_root",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "green_slate",
          "weight": 3
        },
        {
          "item": "candle_stub",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "root_wood",
          "weight": 3
        },
        {
          "item": "amber_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 6,
    "stratum": "s2",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "bilge_rat",
          "bilge_rat",
          "bilge_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "brine_hexer",
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "bilge_rat",
          "bilge_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bilge_rat",
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "bilge_rat",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "brine_hexer",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "grave_rat",
          "bilge_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "drowned_sexton"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "coral_crab"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "drowned_sexton",
          "bilge_rat"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "pearl_grit",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "nave_kelp",
          "weight": 3
        },
        {
          "item": "bell_lily",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "tide_stone",
          "weight": 3
        },
        {
          "item": "brine_crystal",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "pew_oak",
          "weight": 3
        },
        {
          "item": "drift_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 7,
    "stratum": "s2",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "bilge_rat",
          "bilge_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "brine_hexer",
          "brine_hexer",
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "chain_warden",
          "bilge_rat",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "nave_crawler",
          "chain_warden",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_hexer",
          "bilge_rat",
          "chain_warden",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bilge_rat",
          "chain_warden",
          "brine_hexer",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "grave_rat",
          "nave_crawler"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "drowned_sexton",
          "bilge_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "kelp_hangman",
          "bilge_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "bell_jelly",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "kelp_hangman",
          "bell_jelly"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "tide_glass",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "nave_kelp",
          "weight": 3
        },
        {
          "item": "bell_lily",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "tide_stone",
          "weight": 3
        },
        {
          "item": "brine_crystal",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "pew_oak",
          "weight": 3
        },
        {
          "item": "drift_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 8,
    "stratum": "s2",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "chain_warden",
          "chain_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "nave_crawler",
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_hexer",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "brine_hexer",
          "brine_hexer",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drowned_wisp",
          "chain_warden",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drowned_wisp",
          "tide_acolyte",
          "nave_crawler",
          "drowned_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "grave_rat",
          "brine_hexer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "crypt_eel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "crypt_eel",
          "chain_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "chain_warden",
          "crypt_eel",
          "chain_warden"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bell_jelly",
          "bilge_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tide_gargoyle",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_hexer",
          "sunken_squire",
          "brine_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_gargoyle",
          "sunken_squire"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "warden_key",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "nave_kelp",
          "weight": 3
        },
        {
          "item": "bell_lily",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "tide_stone",
          "weight": 3
        },
        {
          "item": "brine_crystal",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "pew_oak",
          "weight": 3
        },
        {
          "item": "drift_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 9,
    "stratum": "s2",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "chain_warden",
          "chain_warden",
          "chain_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "nave_crawler",
          "nave_crawler",
          "nave_crawler"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "drowned_wisp",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "nave_crawler",
          "nave_crawler",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "tide_acolyte",
          "drowned_wisp",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "grave_rat",
          "grave_rat",
          "tide_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "crypt_eel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "crypt_eel",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "crypt_eel",
          "nave_crawler"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "barnacle_monk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "barnacle_monk",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "barnacle_monk",
          "barnacle_monk",
          "nave_crawler"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tide_gargoyle",
          "brine_hexer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "abyss_angler",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "nave_crawler",
          "silt_siren",
          "nave_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "abyss_angler",
          "silt_siren"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "crawler_eye",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "nave_kelp",
          "weight": 3
        },
        {
          "item": "bell_lily",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "tide_stone",
          "weight": 3
        },
        {
          "item": "brine_crystal",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "pew_oak",
          "weight": 3
        },
        {
          "item": "drift_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 10,
    "stratum": "s2",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "drowned_wisp",
          "drowned_wisp",
          "drowned_wisp"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "tide_acolyte",
          "tide_acolyte",
          "tide_acolyte"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "tide_acolyte",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "drowned_wisp",
          "drowned_wisp",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "tide_acolyte",
          "drowned_wisp",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "tide_acolyte",
          "drowned_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drowned_wisp",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "crypt_eel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "crypt_eel",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tide_acolyte",
          "crypt_eel",
          "tide_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "barnacle_monk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "barnacle_monk",
          "tide_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "barnacle_monk",
          "barnacle_monk",
          "tide_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "lantern_wraith"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wraith",
          "crypt_eel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lantern_wraith",
          "lantern_wraith",
          "crypt_eel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "silt_siren",
          "tide_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "anchor_brute",
          "drowned_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "barnacle_monk",
          "crypt_octopus",
          "barnacle_monk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "anchor_brute",
          "crypt_octopus"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "still_flame",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "nave_kelp",
          "weight": 3
        },
        {
          "item": "bell_lily",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "tide_stone",
          "weight": 3
        },
        {
          "item": "brine_crystal",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "pew_oak",
          "weight": 3
        },
        {
          "item": "drift_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 11,
    "stratum": "s3",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "salt_sentinel",
          "salt_sentinel"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "marrow_acolyte",
          "marrow_acolyte",
          "salt_sentinel",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "ossuary_crawler",
          "ossuary_crawler",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "ossuary_crawler",
          "marrow_acolyte",
          "ossuary_crawler",
          "ossuary_crawler",
          "salt_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "ossuary_crawler",
          "salt_sentinel",
          "marrow_acolyte",
          "ossuary_crawler",
          "ossuary_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "salt_moth",
          "ossuary_crawler"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "salt_golem"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bone_vulture"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "salt_golem",
          "marrow_acolyte"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "sentinel_core",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "salt_bloom",
          "weight": 3
        },
        {
          "item": "bone_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "rock_salt",
          "weight": 3
        },
        {
          "item": "marrow_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "petrified_wood",
          "weight": 3
        },
        {
          "item": "white_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 12,
    "stratum": "s3",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "salt_sentinel",
          "salt_sentinel"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler",
          "ossuary_crawler"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "ossuary_crawler",
          "marrow_acolyte",
          "ossuary_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "marrow_acolyte",
          "salt_archer",
          "ossuary_crawler",
          "ossuary_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "salt_archer",
          "ossuary_crawler",
          "salt_archer",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "salt_archer",
          "salt_sentinel",
          "salt_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "ossuary_crawler",
          "marrow_acolyte",
          "ossuary_crawler",
          "salt_archer",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "salt_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "salt_moth",
          "salt_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bone_vulture",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "ossuary_abbot",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "crystal_scorpion",
          "salt_moth"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "ossuary_abbot",
          "crystal_scorpion"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "skull_lamp",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "salt_bloom",
          "weight": 3
        },
        {
          "item": "bone_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "rock_salt",
          "weight": 3
        },
        {
          "item": "marrow_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "petrified_wood",
          "weight": 3
        },
        {
          "item": "white_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 13,
    "stratum": "s3",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "marrow_acolyte",
          "marrow_acolyte",
          "marrow_acolyte"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "salt_sentinel",
          "salt_sentinel",
          "marrow_acolyte",
          "ossuary_hound",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "salt_sentinel",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "salt_sentinel",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "ossuary_hound",
          "salt_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "salt_moth",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "brine_skull"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "brine_skull",
          "ossuary_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "ossuary_abbot",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "marrow_drake",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_sentinel",
          "salt_widow",
          "salt_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_drake",
          "salt_widow"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "bone_rosary",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "salt_bloom",
          "weight": 3
        },
        {
          "item": "bone_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "rock_salt",
          "weight": 3
        },
        {
          "item": "marrow_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "petrified_wood",
          "weight": 3
        },
        {
          "item": "white_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 14,
    "stratum": "s3",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "marrow_acolyte",
          "marrow_acolyte",
          "marrow_acolyte"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "salt_archer",
          "salt_archer",
          "salt_archer",
          "salt_archer",
          "salt_archer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "salt_archer",
          "marrow_acolyte",
          "marrow_acolyte",
          "salt_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "ossuary_hound",
          "marrow_acolyte",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_hexer",
          "marrow_acolyte",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "marrow_acolyte",
          "salt_hexer",
          "salt_hexer",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_moth",
          "salt_moth",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "brine_skull"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "brine_skull",
          "ossuary_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bone_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bone_archer",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "bone_archer",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "salt_widow",
          "salt_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "reliquary_knight",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "marrow_acolyte",
          "skull_totem",
          "marrow_acolyte"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "reliquary_knight",
          "skull_totem"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "white_fletch",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "salt_bloom",
          "weight": 3
        },
        {
          "item": "bone_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "rock_salt",
          "weight": 3
        },
        {
          "item": "marrow_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "petrified_wood",
          "weight": 3
        },
        {
          "item": "white_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 15,
    "stratum": "s3",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "salt_archer",
          "salt_archer",
          "salt_archer",
          "salt_archer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "ossuary_hound",
          "ossuary_hound",
          "ossuary_hound",
          "ossuary_hound"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "ossuary_hound",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_hexer",
          "salt_hexer",
          "salt_archer",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "salt_hexer",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "ossuary_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_hexer",
          "salt_hexer",
          "salt_hexer",
          "salt_hexer",
          "salt_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_skull",
          "brine_skull",
          "salt_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bone_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bone_archer",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "bone_archer",
          "salt_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "carrion_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "carrion_knight",
          "salt_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "carrion_knight",
          "carrion_knight",
          "salt_hexer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "reliquary_knight",
          "marrow_acolyte"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "brine_lich",
          "salt_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "salt_archer",
          "femur_giant",
          "salt_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "brine_lich",
          "femur_giant"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "grave_fang",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "salt_bloom",
          "weight": 3
        },
        {
          "item": "bone_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "rock_salt",
          "weight": 3
        },
        {
          "item": "marrow_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "petrified_wood",
          "weight": 3
        },
        {
          "item": "white_resin",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 16,
    "stratum": "s4",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "tallow_rat",
          "tallow_rat",
          "tallow_rat",
          "tallow_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "wick_cultist"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "tallow_rat",
          "wick_cultist",
          "wick_cultist",
          "tallow_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "foundry_wisp",
          "tallow_rat",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist",
          "foundry_wisp",
          "tallow_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "tallow_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "slag_imp",
          "tallow_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tallow_ogre"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "kiln_toad"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tallow_ogre",
          "tallow_rat"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "melted_bell",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "ash_lily",
          "weight": 3
        },
        {
          "item": "ember_seed",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "slag_iron",
          "weight": 3
        },
        {
          "item": "tallow_vein",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "charred_beam",
          "weight": 3
        },
        {
          "item": "wick_reed",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 17,
    "stratum": "s4",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "tallow_rat",
          "tallow_rat",
          "tallow_rat"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "wick_cultist"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "foundry_wisp",
          "foundry_wisp",
          "wick_cultist",
          "foundry_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "wick_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "tallow_rat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "foundry_wisp",
          "foundry_warden",
          "tallow_rat",
          "wick_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_rat",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp",
          "wick_cultist"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wick_cultist",
          "slag_imp",
          "wick_cultist"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tallow_ogre",
          "tallow_rat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "candle_knight",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_wisp",
          "anvil_beetle",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "candle_knight",
          "anvil_beetle"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "ash_mask",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "ash_lily",
          "weight": 3
        },
        {
          "item": "ember_seed",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "slag_iron",
          "weight": 3
        },
        {
          "item": "tallow_vein",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "charred_beam",
          "weight": 3
        },
        {
          "item": "wick_reed",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 18,
    "stratum": "s4",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "wick_cultist",
          "wick_cultist"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "foundry_wisp",
          "foundry_wisp"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "foundry_warden",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "wax_sentinel",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "foundry_wisp",
          "wick_cultist",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "foundry_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "tallow_crone",
          "foundry_warden",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "slag_imp",
          "wax_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "drip_mimic"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "anvil_beetle",
          "foundry_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "wax_effigy",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "cinder_wyrm",
          "foundry_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_effigy",
          "cinder_wyrm"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "living_flame",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "ash_lily",
          "weight": 3
        },
        {
          "item": "ember_seed",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "slag_iron",
          "weight": 3
        },
        {
          "item": "tallow_vein",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "charred_beam",
          "weight": 3
        },
        {
          "item": "wick_reed",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 19,
    "stratum": "s4",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "foundry_wisp",
          "foundry_wisp",
          "foundry_wisp",
          "foundry_wisp"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "foundry_warden",
          "foundry_warden",
          "foundry_warden",
          "foundry_warden",
          "foundry_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "tallow_crone",
          "tallow_crone",
          "tallow_crone",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "wax_sentinel",
          "tallow_crone",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_warden",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "wax_sentinel",
          "foundry_warden",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "slag_imp",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "slag_imp",
          "tallow_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "drip_mimic"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "wax_effigy",
          "wax_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "foundry_golem",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_wisp",
          "wick_witch",
          "foundry_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "foundry_golem",
          "wick_witch"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "foundry_key",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "ash_lily",
          "weight": 3
        },
        {
          "item": "ember_seed",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "slag_iron",
          "weight": 3
        },
        {
          "item": "tallow_vein",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "charred_beam",
          "weight": 3
        },
        {
          "item": "wick_reed",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 20,
    "stratum": "s4",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "tallow_crone",
          "tallow_crone",
          "tallow_crone"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "wax_sentinel",
          "wax_sentinel",
          "wax_sentinel",
          "wax_sentinel"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "tallow_crone",
          "tallow_crone",
          "tallow_crone",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "wax_sentinel",
          "tallow_crone",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "wax_sentinel",
          "tallow_crone",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "wax_sentinel",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drip_mimic"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tallow_crone",
          "drip_mimic",
          "tallow_crone"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "hollow_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hollow_hound",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hollow_hound",
          "hollow_hound",
          "wax_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "forge_bellows"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "forge_bellows",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "forge_bellows",
          "forge_bellows",
          "wax_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "wick_witch",
          "wax_sentinel"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "smelter_brute",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "wax_sentinel",
          "ingot_mimic",
          "wax_sentinel"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "smelter_brute",
          "ingot_mimic"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "crone_ladle",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "ash_lily",
          "weight": 3
        },
        {
          "item": "ember_seed",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "slag_iron",
          "weight": 3
        },
        {
          "item": "tallow_vein",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "charred_beam",
          "weight": 3
        },
        {
          "item": "wick_reed",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 21,
    "stratum": "s5",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "choir_knight",
          "choir_knight",
          "choir_knight",
          "choir_knight"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "bell_archer",
          "bell_archer",
          "bell_archer",
          "bell_archer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "bell_archer",
          "choir_knight",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_knight",
          "rust_hexer",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_knight",
          "bell_archer",
          "rust_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bell_archer",
          "rust_hexer",
          "rust_hexer",
          "choir_knight",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bell_archer",
          "bell_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "clapper_bat",
          "bell_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "chime_knight"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "gargoyle_cantor"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "chime_knight",
          "choir_knight"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "choir_plume",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "rust_thistle",
          "weight": 3
        },
        {
          "item": "bell_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "bellmetal_ore",
          "weight": 3
        },
        {
          "item": "red_iron",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "organ_pine",
          "weight": 3
        },
        {
          "item": "iron_bark",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 22,
    "stratum": "s5",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "choir_knight",
          "choir_knight"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "bell_archer",
          "bell_archer",
          "bell_archer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "choir_knight",
          "choir_knight",
          "rust_hexer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bell_archer",
          "choir_knight",
          "bell_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "rust_hexer",
          "rust_hexer",
          "iron_hound",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "iron_hound",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_hexer",
          "rust_hexer",
          "bell_archer",
          "bell_archer",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat",
          "bell_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bell_archer",
          "clapper_bat",
          "bell_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "gargoyle_cantor",
          "choir_knight"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bellhead_brute",
          "bell_archer"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_knight",
          "rust_raven",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "bellhead_brute",
          "rust_raven"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "iron_fletch",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "rust_thistle",
          "weight": 3
        },
        {
          "item": "bell_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "bellmetal_ore",
          "weight": 3
        },
        {
          "item": "red_iron",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "organ_pine",
          "weight": 3
        },
        {
          "item": "iron_bark",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 23,
    "stratum": "s5",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "choir_knight",
          "choir_knight",
          "choir_knight"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "rust_hexer",
          "rust_hexer",
          "rust_hexer",
          "rust_hexer",
          "rust_hexer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "iron_hound",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_hexer",
          "choir_knight",
          "iron_hound",
          "iron_hound",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "choir_knight"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_crawler",
          "choir_crawler",
          "choir_crawler",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "clapper_bat",
          "iron_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "rust_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "rust_cherub",
          "iron_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "bellhead_brute",
          "bell_archer"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "organ_golem",
          "clapper_bat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "censer_monk",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "organ_golem",
          "censer_monk"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "hex_bell",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "rust_thistle",
          "weight": 3
        },
        {
          "item": "bell_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "bellmetal_ore",
          "weight": 3
        },
        {
          "item": "red_iron",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "organ_pine",
          "weight": 3
        },
        {
          "item": "iron_bark",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 24,
    "stratum": "s5",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "rust_hexer",
          "rust_hexer",
          "rust_hexer",
          "rust_hexer"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "iron_hound",
          "iron_hound",
          "iron_hound",
          "iron_hound",
          "iron_hound"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor",
          "hollow_cantor",
          "iron_hound",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "iron_hound",
          "iron_hound",
          "iron_hound",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "hollow_cantor",
          "choir_crawler",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor",
          "rust_hexer",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_hexer",
          "iron_hound",
          "choir_crawler",
          "hollow_cantor",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "clapper_bat",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hollow_cantor",
          "clapper_bat",
          "hollow_cantor"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "rust_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "rust_cherub",
          "iron_hound"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "censer_monk",
          "clapper_bat"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "choir_automaton",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "iron_hound",
          "tuning_fork_imp",
          "iron_hound"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_automaton",
          "tuning_fork_imp"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "iron_fang",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "rust_thistle",
          "weight": 3
        },
        {
          "item": "bell_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "bellmetal_ore",
          "weight": 3
        },
        {
          "item": "red_iron",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "organ_pine",
          "weight": 3
        },
        {
          "item": "iron_bark",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 25,
    "stratum": "s5",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "choir_crawler",
          "choir_crawler",
          "choir_crawler"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "hollow_cantor",
          "hollow_cantor",
          "hollow_cantor",
          "hollow_cantor",
          "hollow_cantor"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor",
          "choir_crawler",
          "hollow_cantor",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor",
          "hollow_cantor",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "hollow_cantor",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "choir_crawler",
          "hollow_cantor",
          "choir_crawler",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "choir_crawler"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "rust_cherub",
          "rust_cherub",
          "choir_crawler"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "organ_spider"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "organ_spider",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "organ_spider",
          "organ_spider",
          "hollow_cantor"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "tolling_monk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tolling_monk",
          "hollow_cantor"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "tolling_monk",
          "tolling_monk",
          "hollow_cantor"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "choir_automaton",
          "hollow_cantor"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "requiem_knight",
          "rust_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "organ_spider",
          "bronze_lion",
          "organ_spider"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "requiem_knight",
          "bronze_lion"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "choir_eye",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "rust_thistle",
          "weight": 3
        },
        {
          "item": "bell_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "bellmetal_ore",
          "weight": 3
        },
        {
          "item": "red_iron",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "organ_pine",
          "weight": 3
        },
        {
          "item": "iron_bark",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 26,
    "stratum": "s6",
    "dangerRate": 7,
    "encounters": [
      {
        "enemies": [
          "haloed_warden",
          "haloed_warden",
          "haloed_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "starved_crone",
          "starved_crone",
          "starved_crone",
          "starved_crone"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "starved_crone",
          "haloed_warden",
          "unhaloed_pilgrim",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "haloed_warden",
          "haloed_warden",
          "starved_crone",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "starved_crone",
          "haloed_warden",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "unhaloed_pilgrim",
          "starved_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "halo_wisp",
          "unhaloed_pilgrim"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fallen_paladin"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "halo_serpent"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fallen_paladin",
          "haloed_warden"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "warden_halo",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "halo_petal",
          "weight": 3
        },
        {
          "item": "star_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "haloglass",
          "weight": 3
        },
        {
          "item": "void_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "inverted_ash",
          "weight": 3
        },
        {
          "item": "light_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 27,
    "stratum": "s6",
    "dangerRate": 7.4,
    "encounters": [
      {
        "enemies": [
          "haloed_warden",
          "haloed_warden",
          "haloed_warden",
          "haloed_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "starved_crone",
          "starved_crone",
          "starved_crone"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "haloed_warden",
          "starved_crone",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "haloed_warden",
          "starved_crone",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "seraph_husk",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "starved_crone",
          "seraph_husk",
          "seraph_husk",
          "starved_crone"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "haloed_warden",
          "seraph_husk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "seraph_husk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "halo_wisp",
          "seraph_husk"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "fallen_paladin",
          "haloed_warden"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "throne_watcher",
          "halo_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "ashen_seraph",
          "seraph_husk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "throne_watcher",
          "ashen_seraph"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "void_vial",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "halo_petal",
          "weight": 3
        },
        {
          "item": "star_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "haloglass",
          "weight": 3
        },
        {
          "item": "void_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "inverted_ash",
          "weight": 3
        },
        {
          "item": "light_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 28,
    "stratum": "s6",
    "dangerRate": 7.8,
    "encounters": [
      {
        "enemies": [
          "haloed_warden",
          "haloed_warden"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "unhaloed_pilgrim",
          "unhaloed_pilgrim"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "halo_eater",
          "seraph_husk",
          "seraph_husk",
          "halo_eater",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "haloed_warden",
          "fallen_light",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "halo_eater",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "haloed_warden",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "fallen_light",
          "halo_eater",
          "seraph_husk",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "halo_wisp",
          "unhaloed_pilgrim"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "shattered_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "shattered_cherub",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_eater",
          "shattered_cherub",
          "halo_eater"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "ashen_seraph",
          "halo_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "void_pilgrim",
          "halo_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "haloed_warden",
          "marble_lion",
          "haloed_warden"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "void_pilgrim",
          "marble_lion"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "broken_halo",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "halo_petal",
          "weight": 3
        },
        {
          "item": "star_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "haloglass",
          "weight": 3
        },
        {
          "item": "void_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "inverted_ash",
          "weight": 3
        },
        {
          "item": "light_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 29,
    "stratum": "s6",
    "dangerRate": 8.2,
    "encounters": [
      {
        "enemies": [
          "unhaloed_pilgrim",
          "unhaloed_pilgrim",
          "unhaloed_pilgrim"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "seraph_husk",
          "seraph_husk"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "unhaloed_pilgrim",
          "unhaloed_pilgrim",
          "seraph_husk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "halo_eater",
          "fallen_light",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "seraph_husk",
          "fallen_light",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "unhaloed_pilgrim",
          "seraph_husk",
          "unhaloed_pilgrim",
          "unhaloed_pilgrim"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_wisp",
          "halo_wisp",
          "fallen_light"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "shattered_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "shattered_cherub",
          "seraph_husk"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "seraph_husk",
          "shattered_cherub",
          "seraph_husk"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "void_pilgrim",
          "halo_wisp"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "lightless_angel",
          "shattered_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "chalice_golem",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "lightless_angel",
          "chalice_golem"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "seraph_feather",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "halo_petal",
          "weight": 3
        },
        {
          "item": "star_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "haloglass",
          "weight": 3
        },
        {
          "item": "void_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "inverted_ash",
          "weight": 3
        },
        {
          "item": "light_sap",
          "weight": 1
        }
      ]
    }
  },
  {
    "floor": 30,
    "stratum": "s6",
    "dangerRate": 8.6,
    "encounters": [
      {
        "enemies": [
          "halo_eater",
          "halo_eater",
          "halo_eater",
          "halo_eater",
          "halo_eater"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "fallen_light",
          "fallen_light"
        ],
        "weight": 3
      },
      {
        "enemies": [
          "halo_eater",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "halo_eater",
          "fallen_light",
          "halo_eater",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "fallen_light",
          "fallen_light",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "fallen_light",
          "halo_eater",
          "halo_eater",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_eater",
          "halo_eater",
          "fallen_light",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "shattered_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "shattered_cherub",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_eater",
          "shattered_cherub",
          "halo_eater"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "feather_drake"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "feather_drake",
          "fallen_light"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "fallen_light",
          "feather_drake",
          "fallen_light"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "penitent_giant"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "penitent_giant",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "halo_eater",
          "penitent_giant",
          "halo_eater"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "chalice_golem",
          "shattered_cherub"
        ],
        "weight": 1
      },
      {
        "enemies": [
          "eclipse_knight",
          "halo_eater"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "shattered_cherub",
          "archon_husk",
          "shattered_cherub"
        ],
        "weight": 2
      },
      {
        "enemies": [
          "eclipse_knight",
          "archon_husk"
        ],
        "weight": 1
      }
    ],
    "chests": [
      {
        "item": "tonic",
        "weight": 6
      },
      {
        "item": "ether",
        "weight": 3
      },
      {
        "item": "poultice",
        "weight": 2
      },
      {
        "item": "lantern_thread",
        "weight": 2
      },
      {
        "item": "phoenix_wax",
        "weight": 1
      },
      {
        "item": "draught",
        "weight": 3
      },
      {
        "item": "elixir",
        "weight": 2
      },
      {
        "item": "ether_plus",
        "weight": 1
      },
      {
        "item": "light_gland",
        "weight": 2
      }
    ],
    "gather": {
      "take": [
        {
          "item": "halo_petal",
          "weight": 3
        },
        {
          "item": "star_moss",
          "weight": 1
        }
      ],
      "mine": [
        {
          "item": "haloglass",
          "weight": 3
        },
        {
          "item": "void_ore",
          "weight": 1
        }
      ],
      "chop": [
        {
          "item": "inverted_ash",
          "weight": 3
        },
        {
          "item": "light_sap",
          "weight": 1
        }
      ]
    }
  }
]
`,"../content/floors/F01.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+
|F      |#|#|#|#|#|#|#|#|
+ + +-+ +-+-+-+-+-+-+-+-+
|   |#| |       |#|#|c c|
+ + +-+ + + + + +-+-+ + +
|   |#|      t  |#|#|   |
+ + +-+ +-+-+ +-+-+-+ + +
|   |#|             S   |
+ + +-+ +-+-+ +-+ +-+ + +
|d    } |#|#| |#| |#|   |
+-+-+-+ +-+-+ +-+ +-+-+-+
|#|#|#|c|#|   |#| |#|#|#|
+-+-+-+-+-+ + +-+ +-+-+-+
|#|#|#|#|#|  m|#|c|#|#|#|
+-+-+-+-+-+ + +-+-+-+-+-+
|     |#|#|   |#|#|#|#|#|
+ + + +-+-+-+D+-+-+-+-+-+
|     |#|#|#|  c|#|#|#|#|
+ + + +-+-+-+ +-+-+-+-+-+
|  1  |       |#|#|#|#|#|
+ + + + +-+-+ +-+-+-+-+-+
|     | |#|P    |#|#|#|#|
+-+-+D+ +-+ + + +-+-+-+-+
|#|#|   |#|  u  |#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 6,11 N
event 1 ev_abandoned_pack
foe f1 0,0 mosshelm_knight N wander
`,"../content/floors/F02.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|c|#|#|#|#|
+-+-+-+-+-+-+-+ +-+-+-+-+
|#|#|#|#|#|#|#| |#|#|#|#|
+-+-+-+-+-+-+-+ +-+-+-+-+
|     |#|#|#|#| |#|c   c|
+ + + +-+-+-+-+ +-+ + + +
|F    |#|#|c  D |#|     |
+ + + +-+-+ + + +-+ + + +
|  1          | |#|     |
+ + + + +-+ + + +-+ + + +
|     | |#|  m|   S     |
+-+D+-+ +-+ + +-+ +-+-+-+
|#| |#| |#|   |#| |#|#|#|
+-+ +-+ +-+ + +-+ +-+-+-+
|#|   | |#|   |#| |#|#|#|
+-+-+D+ +-+-+D+-+ +-+-+-+
|#|   }            c|#|#|
+-+ + +-+-+-+ +-+-+-+-+-+
|#|d  |#|#|   |#|#|#|#|#|
+-+-+-+-+-+D+-+-+-+-+-+-+
|#|#|#|#|#|     |#|#|#|#|
+-+-+-+-+-+ + + +-+-+-+-+
|#|#|#|#|#|  u  |#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 6,11 N
event 1 ev_candle_shrine
chest 9,2 pilgrim_ring 1
chest 7,0 phoenix_wax 1
foe f1 0,3 mosshelm_knight W chase 3
`,"../content/floors/F03.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+
|c     c|#|#|#|d      |#|#|
+ + + + +-+-+-+ + + + +-+-+
|       |#|#|#|       |#|#|
+-+S+-+-+-+-+-+ + + + +-+-+
|#|         |#|       |#|#|
+-+ +-+-+-+ +-+-+-+-+D+-+-+
|#| |#|#|#| |#|#|#|    c|#|
+-+D+-+-+-+ +-+-+-+ +-+-+-+
|       |#| |#|#|#| |#|#|#|
+ + + + +-+ +-+-+-+D+-+-+-+
|    2  |#| |#|#|#|F    |#|
+ + + + +-+ +-+-+-+ + + +-+
|       |#| |#|#|#|  1  |#|
+-+-+D+-+-+ +-+-+-+-+ +-+-+
|#|   |#|#| |#|#|#|#| |#|#|
+-+ +-+-+-+ +-+-+-+-+ +-+-+
|#|          c|#|c|#| |#|#|
+-+D+-+-+-+ +-+-+ +-+ +-+-+
|#|   |#|#| |#|#| |#|     |
+-+ + +-+-+V+-+-+ +-+ + + +
|#|  m              |  t F|
+-+ + +-+-+D+-+-+-+ +-+ +-+
|#|   |#|#|    P|#|     |#|
+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#|#|  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 6,12 N
event 1 s1_vael_meet
event 2 ev_strange_fruit
foe f1 12,10 mosshelm_knight W patrol 12,10 9,6
foe f2 9,5 thornback_hound N chase 4
`,"../content/floors/F04.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|c F    |#|#|
+-+-+-+-+-+-+-+ + + + +-+-+
|#|       D        1  |#|#|
+-+ + + + + +-+-+-+D+-+-+-+
|#|F   t  | |#|#|#| |#|#|#|
+-+-+ +-+-+ +-+-+-+ +-+-+-+
|#|#| |#|#|         |#|#|#|
+-+-+ +-+-+ +-+-+ +-+-+-+-+
|#|#| |#|#| |#|#|        c|
+-+-+D+-+-+ +-+-+ + + + + +
|#|     |#|9|#|#|         |
+-+ + + +-+-+-+-+ + + + + +
|#|     |#|#|#|#|    m    |
+-+ + + +-+-+-+-+ + + + + +
|#|d            }         |
+-+-+-+-+-+-+-+-+-+-+-+ +-+
|#|#|#|#|#|#|#|#|#|#|   |#|
+-+-+-+-+-+-+-+-+-+-+ +-+-+
|#|#|#|#|#|#|#|c|#|#| |#|#|
+-+-+-+-+-+-+-+ +-+-+ +-+-+
|#|#|#|#|#|#|#|       S  c|
+-+-+-+-+-+-+-+ +-+-+-+ + +
|#|#|#|#|#|     |#|#|#|c  |
+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#|#|  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 6,12 N
event 1 ev_wounded_explorer
event 9 ev_q_satchel if=quest_q_satchel ifnot=q_satchel_found
chest 12,10 miner_rosary 1
chest 7,0 phoenix_wax 1
foe f1 1,2 mosshelm_knight E wander
foe f2 8,0 thornback_hound W wander
`,"../content/floors/F05.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|       |#|#|#|#|#|#|
+-+-+-+ + + + +-+-+-+-+-+-+
|#|#|#|  F m  D |#|       |
+-+-+-+-+ +-+-+ +-+ + + + +
|#|#|#|#| |#|#|   DF   1  |
+-+-+-+-+ +-+-+-+V+-+-+ +-+
|#|c              |#|#| |#|
+-+-+-+-+ +-+-+-+ +-+-+ +-+
|#|#|#|#| |#|#|#| |#|#| |#|
+-+-+-+-+ +-+-+-+ +-+-+D+-+
|#|#|    F    |#|  c|#|   |
+-+-+ + + + + +-+ +-+-+ + +
|#|#|    t    |#| |#|dDB  |
+-+-+-+-+-+-+ +-+ +-+-+ + +
|#|#|#|#|#|#| |#| |#|#|   |
+-+-+-+-+-+-+ +-+ +-+-+-+-+
|#|#|#|           |#|#|#|#|
+-+-+-+ +-+-+ +-+ +-+-+-+-+
|c    S       |#|c|#|#|#|#|
+ + + +-+-+ +-+-+-+-+-+-+-+
|c    |#|#|     |#|#|#|#|#|
+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#|#|  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 6,12 N
event 1 ev_reed_whispers
foe f1 4,2 mosshelm_knight S chase 4
foe f2 9,3 thornback_hound W patrol 9,3 3,1
foe f3 4,6 mosshelm_knight E patrol 4,6 4,2
boss 11,7 reed_mother s1_boss_pre s1_boss_post
`,"../content/floors/F06.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|c     c|#|c|#|#|#|#|#|#|#|
+-+ + + + +-+ +-+-+-+-+-+-+-+
|#|       |#| |#|#|#|#|#|#|#|
+-+-+S+-+-+-+ +-+-+-+-+-+-+-+
|#|#| |#|#|#| |#|#|#|#|#|#|#|
+-+-+ +-+-+-+ +-+-+-+-+-+-+-+
|#|#|         D       |#|#|#|
+-+-+D+-+ +-+-+ + + + +-+-+-+
|         |#|#|    1  |#|#|#|
+ + + + +-+-+-+ + + + +-+-+-+
|    m  |#|#|#|       D |#|#|
+ + + + +-+-+-+-+-+-+-+ +-+-+
|       |#|#|#|#|#|#|#|    c|
+D+-+-+ +-+-+-+-+-+-+-+ +-+-+
| |#|#| |#|#|c          |#|#|
+ +-+-+ +-+-+-+-+-+ +-+-+-+-+
| |#|#| |#|#|#|#|#| D    F  |
+ +-+-+ +-+-+-+-+-+-+ + + + +
| |#|#| |#|#|#|#|#|#|      d|
+ +-+-+ +-+-+-+-+-+-+-+-+-+-+
|   |#| |#|#|#|#|#|#|#|#|#|#|
+-+D+-+V+-+-+-+-+-+-+-+-+-+-+
|       |#|#|#|#|#|#|#|#|#|#|
+ + + + +-+-+-+-+-+-+-+-+-+-+
|    t  D |#|P    |#|#|#|#|#|
+-+-+-+-+ +-+ + + +-+-+-+-+-+
|#|#|#|#|   D  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 7,13 N
event 1 ev_flooded_font
foe f1 12,8 tidewarden N patrol 12,8 7,5
`,"../content/floors/F07.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|d      |#|
+-+-+-+-+-+-+-+-+-+ + + + +-+
|     |#|#|#|#|#|#|       |#|
+ + + +-+-+-+-+-+-+-+-+ +-+-+
|                       |#|#|
+ + + +-+-+-+-+-+ +-+-+ +-+-+
|  1  |#|#|#|#|#| |#|#| |#|#|
+ + + +-+-+-+-+-+ +-+-+ +-+-+
|     |#|#|#|#|#| |#|#|    c|
+-+-+ +-+-+-+-+-+ +-+-+ +-+-+
|#|#| |#|#|#|#|#| |#|#| |#|#|
+-+-+ +-+-+-+-+-+V+-+-+ +-+-+
|#|#| |#|#|#|#|     D | S  c|
+-+-+ +-+-+-+-+ + + + + + + +
|#|   |#|#|#|#|F t  | | |   |
+-+D+-+-+-+-+-+ + + + + + + +
|     |#|#|#|#|     |   |c  |
+ + + +-+-+-+-+D+-+-+-+ +-+-+
|  m  |#|c|#|   |#|#|#| |#|#|
+ + + +-+ +-+ +-+-+-+-+ +-+-+
|     |#|     |#|#|#|#|c|#|#|
+-+-+D+-+ +-+D+-+-+-+-+-+-+-+
|#|#|     |#|     |#|#|#|#|#|
+-+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#|#|#|  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 7,13 N
event 1 ev_bell_rope
chest 13,7 tide_charm 1
chest 13,5 phoenix_wax 1
foe f1 7,8 tidewarden S wander
`,"../content/floors/F08.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|   |#|c|#|#|#|     S  c|#|
+-+ + +-+ +-+-+-+D+-+ + + +-+
|#|F  |#| |#|     |#| |   |#|
+-+ + +-+ +-+ + + +-+ + + +-+
|#|  1D           |#| |c  |#|
+-+ + +-+-+-+ + + +-+ +-+-+-+
| D   |#|#|#|  2 F      |#|#|
+ +-+-+-+-+-+ + + +-+-+ +-+-+
| |#|#|#|#|#|     |#|#| |#|#|
+ +-+-+-+-+-+-+-+ +-+-+ +-+-+
| |#|#|#|#|#|#|#| |#|#| D   |
+ +-+-+-+-+-+-+-+ +-+-+-+ + +
| |#|#|#|#|#|#|#| |#|c|#|   |
+ +-+-+-+-+-+-+-+V+-+ +-+ + +
| |#|#|#|#|#|#|#|   |      t|
+ +-+-+-+-+-+-+-+ + + +-+ + +
|       |#|#|#|#|  m  |#|   |
+ + + + +-+-+-+-+ + +-+-+ + +
|      d|#|#|#|     |#|#|   |
+-+-+-+-+-+-+-+ +-+-+-+-+-+-+
|#|#|#|#|#|#|#| |#|#|#|#|#|#|
+-+-+-+-+-+-+-+ +-+-+-+-+-+-+
|#|#|#|#|#|#|#|      c|#|#|#|
+-+-+-+-+-+-+-+-+D+-+-+-+-+-+
|#|#|#|#|#|#|P    |#|#|#|#|#|
+-+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#|#|#|  u  |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 7,13 N
event 1 s2_vael_rescue
event 2 ev_drowned_pilgrim
foe f1 1,1 tidewarden E patrol 1,1 8,3
foe f2 8,3 weeping_crone N chase 4
`,"../content/floors/F09.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|d  |#|#|           |#|#|#|#|#|
+ + +-+-+ + + + + + +-+-+-+-+-+
|   |#|#| |c   1  | |#|#|c   c|
+ + +-+-+ +-+-+-+-+ +-+-+ + + +
|F  D     |#|#|#|#| |#|#|     |
+-+-+ +-+-+-+-+-+-+ +-+-+ + + +
|#|#| |#|#|#|#|#|9  |#|#|     |
+-+-+ +-+-+-+-+-+-+ +-+-+-+S+-+
|     |#|#|#|#|#|#|  c|#|#|   |
+D+-+-+-+-+-+-+-+-+ +-+-+-+ + +
|         |#|#|#|   |#|#|#| | |
+ + + + + +-+-+-+D+-+-+-+-+ + +
|    s    |#|#|#|      F  D | |
+ + + + + +-+-+-+ + + + + +-+ +
|         |#|#|#|    m    |#| |
+-+-+-+ +-+-+-+-+ + + + + +-+ +
|#|     |#|#|#|#|         |#| |
+-+ +-+-+-+-+-+-+ +-+-+ +-+-+ +
|c  |#|#|#|#|#|#| |#|   |#|#| |
+-+ +-+-+-+-+-+-+V+-+ +-+-+-+ +
|#|     D         |#| |#|#|#| |
+-+ + + +-+-+-+-+ +-+ +-+-+-+D+
|#|  w  |#|#|#|#|     |       |
+-+-+-+-+-+-+-+-+D+-+ + + + + +
|#|#|#|#|#|#|     |#|      t  |
+-+-+-+-+-+-+ + + +-+-+-+-+-+-+
|#|#|#|#|#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 7,14 N
event 1 ev_glowing_pool
event 9 ev_q_drowned_bell if=quest_q_drowned_bell ifnot=q_drowned_bell_found
chest 12,2 bell_pendant 1
chest 5,2 phoenix_wax 1
foe f1 11,7 tidewarden S wander
foe f2 0,3 weeping_crone N chase 4
`,"../content/floors/F10.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|dDB    |#|#|#|#|#|#|#|#|#|#|
+-+-+ + + +-+-+-+-+-+-+-+-+-+-+
|#|#|     |#|#|#|#|#|#|#|#|#|#|
+-+-+ + + +-+-+-+-+-+-+-+-+-+-+
|#|#|     |#|#|#|#|c     c|#|#|
+-+-+ + + +-+-+-+-+ + + + +-+-+
|#|#|     |#|#|#|#|       |#|#|
+-+-+-+-+D+-+-+-+-+ + + + +-+-+
|#|#|#|#|  c|#|c|#|       |#|#|
+-+-+-+-+ +-+-+ +-+S+-+-+-+-+-+
|#|#|#|#| |#|#| |#| |#|#|#|#|#|
+-+-+-+-+ +-+-+ +-+ +-+-+-+-+-+
|#|#|F        D           |#|#|
+-+-+ + + + + +-+-+ +-+-+D+-+-+
|#|#|    t    |#|#| |#|     |#|
+-+-+ +-+-+ +-+-+-+ +-+ + + +-+
|#|#| |#|#| |#|#|#| |#|  1  |#|
+-+-+ +-+-+ +-+-+-+ +-+ + + +-+
|#|#| |#|#| |#|#|#|c|#|     |#|
+-+-+D+-+-+ +-+-+-+-+-+-+-+ +-+
|       |#| |#|#|#|#|#|#|   |#|
+ + + + +-+ +-+-+-+-+-+-+ +-+-+
|  F w  |#| |#|#|#|#|#|#| |#|#|
+-+-+-+D+-+V+-+-+-+-+-+-+D+-+-+
|#|#|#|                     |#|
+-+-+-+-+-+-+-+-+ +-+-+ + + +-+
|#|#|#|#|#|#|     |#|#|  m F|#|
+-+-+-+-+-+-+ + + +-+-+-+-+-+-+
|#|#|#|#|#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 7,14 N
event 1 ev_strange_fruit
foe f1 13,13 tidewarden S patrol 13,13 12,9
foe f2 2,6 weeping_crone E patrol 2,6 1,10
foe f3 1,11 tidewarden E patrol 1,11 5,6
boss 2,0 drowned_bishop s2_boss_pre s2_boss_post
`,"../content/floors/F11.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|      d|
+-+-+-+-+-+-+-+-+-+-+-+ + + + +
|#|#|#|#|#|#|#|#|c|#|#|      F|
+-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+
|#|#| D     |#|#| |#|#|#|   |#|
+-+-+ + + + +-+-+ +-+-+-+-+ +-+
|#|#| |  1  D           |#| |#|
+-+-+ +-+-+-+-+ +-+-+-+D+-+ +-+
|c    |#|#|#|#| |#|#|  F  D  c|
+-+-+ +-+-+-+-+ +-+-+ + + +-+-+
|#|#| |#|#|#|#| |#|#|     |#|#|
+-+-+ +-+-+-+-+V+-+-+ + + +-+-+
|       |#|#|     |#|  w  |#|#|
+ + + + +-+-+ + + +-+ + + +-+-+
|    t  |#|#|~ ~| |#|     |#|#|
+-+-+ +-+-+-+ + + +-+D+-+-+-+-+
|#|#|       D  ~|     |#|#|#|#|
+-+-+ +-+-+-+ + +-+-+ +-+-+-+-+
|#|#| |#|#|#|     |#|     |#|#|
+-+-+S+-+-+-+-+-+ +-+-+-+D+-+-+
|c     c|#|#|#|#| |#|#|#|     |
+ + + + +-+-+-+-+ +-+-+-+ + + +
|       |#|#|#|#| |#|#|#|     |
+ + + + +-+-+-+-+ +-+-+-+ + + +
|       |#|#|#|         |  m  |
+ + + + +-+-+-+D+-+-+-+ + + + +
|       |#|#|P    |#|#|       |
+-+-+-+-+-+-+ + + +-+-+-+-+-+-+
|#|#|#|#|#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 7,14 N
event 1 ev_salt_pillar
foe f1 14,1 salted_knight W chase 4
foe f2 11,4 salted_knight E wander
`,"../content/floors/F12.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|   |#|#|c       c|
+-+-+-+-+-+-+-+ + +-+-+ + + + + +
|#|#|#|c|#|#|#|   |#|#|         |
+-+-+-+ +-+-+-+ + +-+-+S+-+-+-+-+
|#|#|#|       |  tD       |#|#|#|
+-+-+-+ +-+-+ + + + +-+-+ +-+-+-+
|#|#|     |#| |   |           |#|
+-+-+ + + +-+ + + +-+-+-+-+-+D+-+
|#|#|     |#|    F|#|#|#|     |#|
+-+-+ + + +-+-+-+-+-+-+-+ + + +-+
|#|#|     |#|#|#|#|#|#|#|F w  |#|
+-+-+ + + +-+-+-+-+-+-+-+D+-+-+-+
|#|#|d    |#|#|#|#|#|       |#|#|
+-+-+-+-+-+-+-+-+-+-+ +-+-+ +-+-+
|#|#|#|#|#|#|#|#|#|#| |#|#|  c|#|
+-+-+-+-+-+-+-+-+-+-+ +-+-+ +-+-+
|#|#|#|#|#|#|#|#|#|#| |#|#| |#|#|
+-+-+-+-+-+-+-+-+-+-+V+-+-+ +-+-+
|#|#|#|#|#|#|#|#|#|            c|
+-+-+-+-+-+-+-+-+-+ + + + +-+-+-+
|#|#|#|#|#|#|#|#|#|    m  |#|#|#|
+-+-+-+-+-+-+-+-+-+ + + + +-+-+-+
|#|#|#|#|#|#|#|#|         |#|#|#|
+-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+
|     |#|#|#|#|#| |#|#|#|#|#|#|#|
+ + + +-+-+-+-+-+ +-+-+-+-+-+-+-+
|  1  |#|         |#|#|#|#|#|#|#|
+ + + +-+ +-+-+-+D+-+-+-+-+-+-+-+
|     |#| |#|#|     |#|#|#|#|#|#|
+-+-+D+-+ +-+-+ + + +-+-+-+-+-+-+
|#|#|     |#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 8,15 N
event 1 ev_bone_choir
chest 11,0 salt_amulet 1
chest 3,1 phoenix_wax 1
foe f1 8,4 salted_knight N patrol 8,4 4,4
foe f2 12,5 salted_knight W patrol 12,5 8,4
`,"../content/floors/F13.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|c     c|#| D       |
+-+-+-+-+-+-+ + + + +-+ + + + + +
|d    |#|#|#|       |#| |    2  |
+ + + +-+-+-+-+S+-+-+-+ +-+-+D+-+
|     |#|#|#|#|         |     |#|
+ + + +-+-+-+-+ +-+-+-+-+ +-+-+-+
|     |#|#|c    |#|#|#|#| |#|#|#|
+-+D+-+-+-+-+-+ +-+-+-+-+ +-+-+-+
|#| |#|#|#|#|#|       |#|       |
+-+ +-+-+-+-+-+ + + + +-+ + + + +
|#| |#|#|#|#|#|  m  |        w  |
+-+ +-+-+-+-+-+ + + + +-+ + + + +
|         |#|#|    F| |#|       |
+ + + + + +-+-+-+-+ + +-+-+-+-+-+
|    1    |#|c|#|#| | |#|#|#|#|#|
+-+-+-+-+D+-+ +-+-+ + +-+-+-+-+-+
|#|         }       |      c|#|#|
+-+ +-+-+-+-+ +-+-+-+ +-+-+-+-+-+
|#| |#|#|#|#| |#|#|   |#|#|#|#|#|
+-+ +-+-+-+-+ +-+-+D+-+-+-+-+-+-+
|#| D  ~ ~|#| |#|F        |#|#|#|
+-+-+ + + +-+ +-+ + + + + +-+-+-+
|#|#|  ~ ~|#| |      t    |#|#|#|
+-+-+ + + +-+ + +-+-+-+-+-+-+-+-+
|#|#|~   F      |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+ + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|     |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|P    |#|#|#|#|#|#|
+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+
|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 8,15 N
event 1 s3_vael_warning
event 2 ev_ossuary_niche
foe f1 9,6 salted_knight W chase 4
foe f2 8,10 the_gaoler W patrol 8,10 3,12
foe f3 4,12 salted_knight E wander
`,"../content/floors/F14.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|     |#|#|#|     |#|#|
+-+-+-+-+-+ +-+D+-+-+-+ + + +-+-+
|#|d      | |#|             |#|#|
+-+ + + + + +-+ + +-+-+ + + +-+-+
|#|       D |#|  F|#|#|  m  |#|#|
+-+-+D+-+-+ +-+-+D+-+-+ + + +-+-+
|#|#| |#|#| |#|#| |#|#|  F  |#|#|
+-+-+ +-+-+ +-+-+ +-+-+ + + +-+-+
|#|   |#|#|9|#|#| |#|#|     |#|#|
+-+ +-+-+-+-+-+-+ +-+-+-+-+ +-+-+
|     |#|#|#|#|   |#|#|#|#|   |#|
+ + + +-+-+-+-+ +-+-+-+-+-+-+ +-+
|  1    }   D     |#|#|#|#|#| |#|
+ + + +-+ +-+ + + +-+-+-+-+-+ +-+
|    F|#| |#|     |#|#|#|#|     |
+ +-+-+-+ +-+ + + +-+-+-+-+ + + +
|         |#|  s  |#|#|#|#|  t  |
+ +-+-+-+ +-+ + + +-+-+-+-+D+-+-+
| |#|#|#| |#|     |#|#|#|#| |#|#|
+ +-+-+-+ +-+ + + +-+-+-+-+ +-+-+
| |#|#|#|c|#|     |#|#|c    |#|#|
+S+-+-+-+-+-+-+ +-+-+-+-+-+ +-+-+
|      c|#|#|#| |#|#|#|#|#| |#|#|
+ + + + +-+-+-+ +-+-+-+-+-+ +-+-+
|c      |#|#|#| |#|#|#|#|     |#|
+-+-+-+-+-+-+-+ +-+-+-+-+ + + +-+
|#|#|#|#|c        |#|#| D  w  |#|
+-+-+-+-+-+-+-+-+ +-+-+ +-+-+-+-+
|#|#|#|#|#|#|#|         |#|#|#|#|
+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+
|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 8,15 N
event 1 ev_wounded_explorer
event 9 ev_q_salt_letters if=quest_q_salt_letters ifnot=q_salt_letters_found
chest 3,11 marrow_band 1
chest 4,10 phoenix_wax 1
foe f1 2,7 salted_knight W patrol 2,7 4,2
foe f2 12,3 the_gaoler W chase 3
foe f3 8,2 salted_knight S patrol 8,2 3,2
`,"../content/floors/F15.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|c   c|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+ + + +-+-+-+
|       |#|#|#|#|#|#|#|     |#|#|#|
+ + + + +-+-+-+-+-+-+-+S+-+-+-+-+-+
|F   1  |#|#|#|#|#|#|#| |#|#|#|#|#|
+-+-+D+-+-+-+-+-+-+-+-+ +-+-+-+-+-+
|#|   |#|#|#|   |#|c      |#|#|#|#|
+-+ + +-+-+-+ + +-+-+-+-+D+-+-+-+-+
|#| |       D   D |#|#|#|     |#|#|
+-+D+-+ +-+-+ + + +-+-+-+ + + +-+-+
|F      |#|#|  t|        F m  |#|#|
+ + + + +-+-+ + +-+ +-+-+ + + +-+-+
|    w  |#|#|   |#| |#|#|     |#|#|
+-+-+-+D+-+-+ + +-+ +-+-+-+ +-+-+-+
|#|#|#| |#| D   |#| |#|#|   |#|#|#|
+-+-+-+ +-+ +-+-+-+ +-+-+ +-+-+-+-+
|#|#|       |#|#|#|c|#|#| |#|d|#|#|
+-+-+ +-+-+ +-+-+-+-+-+-+ +-+D+-+-+
|#|#|F  |#| |#|#|#|#|#|#| D  B    |
+-+-+ + +-+ +-+-+-+-+-+-+-+ + + + +
|#|#|~ ~|#| |#|#|#|#|#|#|#|       |
+-+-+ + +-+V+-+-+-+-+-+-+-+ + + + +
|#|#|~  D     |#|#|#|#|#|#|       |
+-+-+ + +-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|#|~ ~|#|#| |#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#| |#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|c          |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 8,16 N
event 1 ev_glowing_pool
foe f1 0,3 salted_knight S chase 4
foe f2 0,6 the_gaoler S patrol 0,6 3,13
foe f3 12,6 salted_knight N patrol 12,6 6,8
foe f4 2,10 the_gaoler N patrol 2,10 7,4
boss 14,10 salt_abbess s3_boss_pre s3_boss_post
`,"../content/floors/F16.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|F              |#|#|#|#|#|
+-+-+-+-+ + + +-+-+ +-+ +-+-+-+-+-+
|#|#|#| D  w  |#|#| |#| D     |#|#|
+-+-+-+ +-+-+-+-+-+ +-+-+ + + +-+-+
|c      |#|#|#|#|#| |#|#|    d|#|#|
+-+-+-+ +-+-+-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|     |#|#|#| |#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|#|#|    c|#| |#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|#|#| |#|#|#| |#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+V+-+-+-+-+-+-+-+
|#|       | |#|         |#|#|#|#|#|
+-+ + + + + +-+ + + + + +-+-+-+-+-+
|#|    1  D |#|    t    |#|#|#|#|#|
+-+ + + + + +-+D+-+-+-+-+-+-+-+-+-+
|#|       |     |#|#|#|#|#|#|#|#|#|
+-+-+-+D+-+ +-+ +-+-+-+-+-+-+-+-+-+
|#|#|   |#|c|#|   |#|#|#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+ +-+-+-+-+-+-+-+-+
|#|#| |#|#|#|#|#|   |#|#|#|c   c|#|
+-+-+ +-+-+-+-+-+ + +-+-+-+ + + +-+
|#|#|           D   |#|#|#|     |#|
+-+-+ +-+-+-+-+ +-+D+-+-+-+ + + +-+
|#|F    |#|#|#| |#|       S     |#|
+-+ + + +-+-+-+ +-+-+-+ +-+-+-+-+-+
|#|  m  |#|#|#|         |#|#|#|#|#|
+-+ + + +-+-+-+ +-+-+-+-+-+-+-+-+-+
|#|     |#|#|#| |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+D+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|    P|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 8,16 N
event 1 ev_wax_effigy
foe f1 4,0 wax_spinner N wander
foe f2 1,12 wax_spinner W chase 4
`,"../content/floors/F17.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|c|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+
|#|#|#|c|#|#|     |#|#| |#|c     c|
+-+-+-+ +-+-+ + + +-+-+ +-+ + + + +
|d  |#| |#|#|     D       S       |
+ + +-+ +-+-+ + + +-+-+-+ +-+-+-+-+
|   |       D  w F|#|#|#| |#|#|#|#|
+ + + +-+-+-+ + + +-+-+-+ +-+-+-+-+
|   D |#|#|#|     {       |#|#|#|#|
+-+-+ +-+-+-+-+D+-+-+-+-+ +-+-+-+-+
|#|#| |#|#|#|   |#|#|#|#|       |#|
+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+ +-+
|#|#| |#|#|#| |#|#|#|#|#|#|#|#| |#|
+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+ +-+
|#|#| |#|#|     |   D       |#| |#|
+-+-+ +-+-+ + + + +-+ + + + +-+ +-+
|#|#| |#|#|       |#|    m  |#| |#|
+-+-+ +-+-+ + + +-+-+ + + + +-+ +-+
|#|   |      t  |#|#|F      |#| |#|
+-+ +-+ +-+ + + +-+-+-+-+-+-+-+ +-+
|     D |#|     |#|#|#|#|#|#|#| |#|
+ + + +-+-+ + + +-+-+-+-+-+-+-+ +-+
|  1  |#|#|          c|#|#|#|#| |#|
+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+ +-+
|#|#|#|#|#|#|#|#|#| |#|#|#|     |#|
+-+-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+
|#|#|#|#|#|#|#|#|#|     |#|   |#|#|
+-+-+-+-+-+-+-+-+-+ +-+ +-+ + +-+-+
|#|#|#|#|#|#|#|     |#| |#|   |#|#|
+-+-+-+-+-+-+-+ + + +-+ +-+D+-+-+-+
|#|#|#|#|#|#|#|  u  |#|     |#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 8,16 N
event 1 ev_furnace_door
chest 13,2 wax_seal 1
chest 11,1 phoenix_wax 1
foe f1 10,10 wax_spinner N patrol 10,10 5,11
foe f2 8,4 wax_spinner W chase 4
`,"../content/floors/F18.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|c|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+ +-+-+-+-+
|#|c     c|#|#|#|#|#|#|#|#| |#|#|#|#|
+-+ + + + +-+-+-+-+-+-+-+-+ +-+-+-+-+
|#|       |#|#|#|  d    D     |#|#|#|
+-+ + + + +-+-+-+ + + + +-+-+D+-+-+-+
|#|       |#|#| DF      |#|#|     |#|
+-+-+-+-+S+-+-+ +-+-+-+-+-+-+ + + +-+
|#|#|#|#|       |#|#|#|#|#|#|  2  |#|
+-+-+-+-+ +-+-+-+-+-+-+-+-+-+ + + +-+
|#|#|#|#| |#|#|#|#|#|#|#|#|#|     |#|
+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+ +-+-+
|#|#|#|#| |#|#|#|#|#|#|#|#|#|#| |#|#|
+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+ +-+-+
|#|#|#|#| |#|#|#|#|#|#|#|#|#|#|  c|#|
+-+-+-+-+D+-+-+-+-+-+-+-+-+-+-+ +-+-+
|#|#|     |#|#|#|#|#|#|#|#|#|#| |#|#|
+-+-+ + + +-+-+-+-+-+-+-+-+-+-+D+-+-+
|#|#|  1  |#|     D   |#|#|     |#|#|
+-+-+ + + +-+ + + +-+ +-+-+ + + +-+-+
|#|#|     |#| |  ~|#| |#|#|F m  |#|#|
+-+-+ +-+ +-+ + + +-+ +-+-+ + + +-+-+
|#|#| |#|     |~ ~|#|           |#|#|
+-+-+ +-+-+-+-+ + +-+-+-+A+-+-+D+-+-+
|#|#|     |#|#|   D |#|#| |#|   |#|#|
+-+-+-+-+ +-+-+-+-+ +-+-+ +-+ +-+-+-+
|#|#|#|#| |#|#|#|#| |#|#| |#| |#|#|#|
+-+-+-+-+ +-+-+-+-+ +-+-+ +-+ +-+-+-+
|#|       |#|#|#|#| {               |
+-+ + + + +-+-+-+-+ +-+-+-+-+ + + + +
|#|    t  |#|       |#|#|#|#|    w F|
+-+-+-+ +-+-+ +-+ +-+-+-+-+-+ + + + +
|#|#|#|       |#|    P|#|#|#|       |
+-+-+-+ +-+-+ +-+ + + +-+-+-+-+-+-+-+
|#|#|#|c|#|#|c|#|  u  |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 9,17 N
event 1 s4_vael_burns
event 2 ev_abandoned_pack
foe f1 13,10 wax_spinner N patrol 13,10 16,15
foe f2 17,15 candle_abbot S chase 4
foe f3 8,3 wax_spinner E patrol 8,3 15,3
`,"../content/floors/F19.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|c c|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+ + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|   |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+ + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|   |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+S+-+-+-+-+-+-+-+-+
|d F    |#|#|#|#|#| |#|#|#|  F      |
+ + + + +-+-+-+-+-+ +-+-+-+ + + + + +
|       |#|     |#| |#|#|#|    t    |
+-+-+-+D+-+ +-+D+-+ +-+-+-+ +-+-+-+-+
|#|#|#|     |#|     |#|#|#|     |#|#|
+-+-+-+ +-+-+-+ + + +-+-+-+ +-+ +-+-+
|#|#|#| |#|#|#|  m            | |#|#|
+-+-+-+ +-+-+-+ + + +-+-+-+-+ + +-+-+
|#|#|#| |#|#|#|     |#|#|c    | |#|#|
+-+-+-+ +-+-+-+-+-+ +-+-+ + + + +-+-+
|#|     |#|#|#|#|#| |#|#|     | |#|#|
+-+ +-+-+-+-+-+-+-+ +-+-+ + + + +-+-+
|#| |#|#|#|#|#|     {      1  | |#|#|
+-+D+-+-+-+-+-+ +-+-+-+-+ + + + +-+-+
|#|           } |#|#|#|#|     | |#|#|
+-+ + + + + +-+ +-+-+-+-+-+-+-+ +-+-+
|#|    s    |#| |#|#|#|#|#|#|#| |#|#|
+-+D+-+-+-+-+-+ +-+-+-+-+-+-+-+ +-+-+
|#| |#|#|#|#|#|  c|#|#|#|9      |#|#|
+-+ +-+-+-+-+-+ +-+-+-+-+-+-+-+ +-+-+
|#|     |#|#|#| |#|#|#|#|#|#|#| |#|#|
+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+ +-+-+
|      F  |#|#|    c|#|#|#|#|#| |#|#|
+ + + + + +-+-+ +-+-+-+-+-+-+-+D+-+-+
|    ~ ~  D |#| |#|#|#|             |
+-+-+-+-+-+ +-+ +-+-+-+ +-+ + + + + +
|#|#|#|#|#|     D     D |#|    w    |
+-+-+-+-+-+ +-+-+ + + +-+-+-+-+-+-+-+
|#|#|#|#|#|c|#|#|  u  |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 9,17 N
event 1 ev_candle_shrine
event 9 ev_q_wick_journal if=quest_q_wick_journal ifnot=q_wick_journal_found
chest 8,0 wick_circlet 1
chest 12,7 phoenix_wax 1
foe f1 14,3 wax_spinner N wander
foe f2 1,3 candle_abbot N wander
foe f3 3,14 wax_spinner N chase 4
`,"../content/floors/F20.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|d|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+D+-+-+-+-+-+
|#|#|       |#|#|#|#|#|#|B      |#|#|
+-+-+ + + + +-+-+-+-+-+-+ + + + +-+-+
|#|#|       |#|#|#|#|   D       |#|#|
+-+-+ + + + +-+-+-+-+ +-+ + + + +-+-+
|#|#|F   1    |#|     |#|       |#|#|
+-+-+ + + + + +-+ + +-+-+ + + + +-+-+
|#|#|       |   D  F|#|#|       |#|#|
+-+-+D+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|c      |#|#|#| |#|#|#|#|#|#|#|#|#|#|
+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|#|#| |#|c    |#|#|#|#|#|#|#|#|#|#|
+-+-+-+ +-+-+-+D+-+-+-+-+-+-+-+-+-+-+
|c    S |#|#|#|  F|#|#|#|#|#|#|#|#|#|
+ + + + +-+-+-+ + +-+-+-+-+-+-+-+-+-+
|     |           |#|#|#|c|#|#|#|#|#|
+ + + +-+-+-+-+ + +-+-+-+ +-+-+-+-+-+
|c    |#|#|#|#|  w          |#|#|#|#|
+-+-+-+-+-+-+-+ + + +-+-+-+ +-+-+-+-+
|#|#|#|#|#|#|#|   | |#|#|#| |#|#|#|#|
+-+-+-+-+-+-+-+ +-+ +-+-+-+ +-+-+-+-+
|#|#|#|#|#|#|#| |#| |#|#|#|       |#|
+-+-+-+-+-+-+-+V+-+ +-+-+-+ + + + +-+
|#|#|#|#|#|#|#|     |#|#|#|    m  |#|
+-+-+-+-+-+-+-+ +-+-+-+-+-+ + + + +-+
|#|#|       D | |#|#|#|c|#|       |#|
+-+-+ + + + + + +-+-+-+ +-+ +-+-+-+-+
|#|#|  F t  | | |           |#|#|#|#|
+-+-+-+-+-+-+ + + + + +-+-+-+-+-+-+-+
|#|#|#|#|#|#|      u  |#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 9,17 N
event 1 ev_strange_fruit
foe f1 9,6 wax_spinner E chase 3
foe f2 2,5 candle_abbot N chase 3
foe f3 3,16 wax_spinner N chase 3
foe f4 8,9 candle_abbot S chase 3
boss 12,3 wick_engine s4_boss_pre s4_boss_post
`,"../content/floors/F21.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|               |#|#|#|#|c|#|#|
+-+-+-+-+ +-+-+-+-+-+-+ +-+-+-+-+ +-+-+
|#|#|#|#| |#|#|#|#|#|#| |#|#|#|#| |#|#|
+-+-+-+-+ +-+-+-+-+-+-+ +-+-+-+-+ +-+-+
|#|       |#|       |#| |#|#|#|#| |#|#|
+-+ + + + +-+ + + + +-+ +-+-+-+-+ +-+-+
|#|     | |#|    1    | |       D |#|#|
+-+ + + + +-+ + + + + + + + + + + +-+-+
|#|  m  |           |   D    w  | |#|#|
+-+ + + +-+ +-+-+-+ +-+-+-+-+-+-+ +-+-+
|#|     |#| |#|#|#| |#|#|#|#|#|#| |#|#|
+-+D+-+-+-+ +-+-+-+ +-+-+-+-+-+-+ +-+-+
|#| |#|#|#| |#|#|#| |#|#|         |#|#|
+-+ +-+-+-+ +-+-+-+V+-+-+ +-+-+ +-+-+-+
|#| |#|#|#| |#|#|#|  F    |#|#|     |#|
+-+ +-+-+-+V+-+-+-+ + + + +-+-+ + + +-+
|#| |#|#|     |#|#|       |#|#|     |#|
+-+D+-+-+D+-+ +-+-+ +-+-+-+-+-+-+ +-+-+
|#|       |#|       |#|#|#|#|#|#| |#|#|
+-+ + + + +-+ +-+-+ +-+-+-+-+-+-+ +-+-+
|#|    t  |#| |#|#|    c|#|#|#|   |#|#|
+-+ +-+-+-+-+ +-+-+ +-+-+-+-+-+ +-+-+-+
|#| |#|#|#|#|c|#|c  |#|#|#|#|~     ~  |
+-+ +-+-+-+-+-+-+-+ +-+-+-+-+ + + + + +
|#| |#|#|#|#|#|#|#|     |#|#|    ~   ~|
+-+S+-+-+-+-+-+-+-+ + + +-+-+-+-+-+ +-+
|#|        c|#|#|#|     |#|#|#|#|   |#|
+-+ + + + + +-+-+-+ + + +-+-+-+-+ +-+-+
|#|         |#|#|#|     |#|#|#|#| |#|#|
+-+ + + + + +-+-+-+-+ +-+-+-+-+-+ +-+-+
|#|         |#|#|#|#| |#|#|#|#|#| D   |
+-+ + + + + +-+-+-+-+ +-+-+-+-+-+-+ + +
|#|c        |#|#|#|   |#|#|#|#|#|#|  F|
+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+ + +
|#|#|#|#|#|#|#|#|P    |#|#|#|#|#|#|  d|
+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 9,18 N
event 1 ev_rust_organ
foe f1 10,7 bell_colossus E patrol 10,7 4,9
foe f2 18,16 bell_colossus E chase 4
`,"../content/floors/F22.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|     |#|#|#|#|#|#|#|c     c|
+-+-+-+-+-+ + + +-+-+-+-+-+-+-+ + + + +
|#|#|#|c|#|     D |#|         S       |
+-+-+-+ +-+ + + + +-+ + +-+-+-+-+-+-+-+
|#|#|      F 1  | |#|   |#|#|#|#|#|#|#|
+-+-+ +-+-+ + + + +-+ + +-+-+-+-+-+-+-+
|  FD |#|#|     | |#|  t|#|#|#|#|#|#|#|
+ + + +-+-+-+-+-+ +-+ + +-+-+-+-+-+-+-+
|   | |#|#|#|#|#|   D   |#|#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+
|#|#| |#|#|#|#|#|#| |#|#|#|#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+
|#|   |#|#|#|#|#|#|   |#|#|#|#|#|#|#|#|
+-+ +-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+
|#| |#|#|#|#|#|#|#|       |#|#|#|#|#|#|
+-+ +-+-+-+-+-+-+-+ + + + +-+-+-+-+-+-+
|#| |#|#|#|#|#|#|#|    s        D   |#|
+-+ +-+-+-+-+-+-+-+D+-+-+-+-+-+-+ + +-+
|c  D     |#|#|#|#|     |#|#|#|#|  ~|#|
+-+-+ + + +-+-+-+-+-+-+ +-+-+-+-+ + +-+
|#|#|  w  |#|#|#|#|#|#| |#|#|#|#|   |#|
+-+-+ +-+-+-+-+-+-+-+-+ +-+-+-+-+D+-+-+
|#|#| |#|#|#|#|            c|#|#| |#|#|
+-+-+ +-+-+-+-+ + + + +-+A+-+-+-+ +-+-+
|#|#|         |       |#| |#|#|#| |#|#|
+-+-+-+D+-+-+ + + + + +-+ +-+-+-+ +-+-+
|#|       |#| D       |#| |#|c    |#|#|
+-+ + + + +-+-+ + + + +-+ +-+-+-+ +-+-+
|#|    m  |#|#|       |#| |#|#|#|   |#|
+-+ + + + +-+-+-+-+-+D+-+ +-+-+-+-+D+-+
|#|       |#|#|#|#|#| {             |#|
+-+-+-+-+ +-+-+-+-+-+ +-+-+-+ + + + +-+
|#|#|#|#|             |#|#|#|d      |#|
+-+-+-+-+-+-+-+-+D+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|     |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 9,18 N
event 1 ev_iron_confessional
chest 15,0 iron_hymnal 1
chest 14,13 phoenix_wax 1
foe f1 5,2 bell_colossus E chase 4
foe f2 1,3 bell_colossus S patrol 1,3 7,2
`,"../content/floors/F23.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|     |#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+ + + +-+-+-+
|#|#|#|#|#|#|#|#|#|#|           |#|#|#|
+-+-+-+-+-+-+-+-+-+-+ + +-+ + + +-+-+-+
|c   c|#|#|#|       | | |#|     |#|#|#|
+ + + +-+-+-+ + + + + + +-+ + + +-+-+-+
|     S       |  1      |#|    d|#|#|#|
+ + + +-+ +-+-+ + + +-+ +-+-+-+-+-+-+-+
|     |#| |#|#|     |#| |#|#|#|#|#|#|#|
+ + + +-+ +-+-+-+-+-+-+ +-+-+-+-+-+-+-+
|     |#| |#|#|#|#|#|#|     |#|#|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+ +-+ +-+-+-+-+-+
|#|#|#|#| |#|#|#|#|#|#| |#| |#|#|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+D+-+ +-+-+-+-+-+
|#|c      |#|#|#|#|#|#|   | |#|#|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+ + + +-+-+-+-+-+
|#|#|#|#| |#|#|#|#|#|#|  F  |#|#|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+-+-+ +-+-+-+-+-+
|#|#|#|#| |#|#|#|#|#|#|#|#| |#|c|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+-+-+ +-+ +-+-+-+
|#|#|#|#| |#|#|#|c              |    F|
+-+-+-+-+D+-+-+-+-+-+-+D+-+D+-+ + + + +
|#|#|#|   |#|#|#|#|#|#|     |#| D     |
+-+-+-+ + +-+-+-+-+-+-+ + + +-+-+ + + +
|#|#|#|   |#|#|#|#|#|#|  2  |#|#|  m  |
+-+-+-+ + +-+-+-+-+-+-+ +-+-+-+-+ + + +
|#|#|#|  w|#|#|#|#|#|#| |#|#|#|#|     |
+-+-+-+ + +-+-+-+-+-+-+ +-+-+-+-+-+-+ +
|#|#|#|  FD         {   |#|#|#|#|     |
+-+-+-+ + +-+-+-+-+ +-+ +-+-+-+-+ +-+-+
|#|#|#|   |#|#|#|#| |#| |#|#|#|#| |#|#|
+-+-+-+-+-+-+-+-+-+ +-+ +-+-+-+-+D+-+-+
|#|#|#|#|#|#|#|#|#| |#| |#|#|#|       |
+-+-+-+-+-+-+-+-+-+D+-+V+-+-+-+ + + + +
|#|#|#|#|#|#|#|#|P    D       D    t  |
+-+-+-+-+-+-+-+-+ + + +-+-+-+ +-+-+-+-+
|#|#|#|#|#|#|#|#|  u  |#|#|#|c|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 9,18 N
event 1 s5_vael_duel
event 2 ev_bell_rope
foe f1 12,8 bell_colossus W patrol 12,8 7,4
foe f2 18,10 requiem_wraith W patrol 18,10 17,16
foe f3 4,14 bell_colossus W chase 3
`,"../content/floors/F24.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|  d|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|
+-+ + +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|   |#|#|#|c       c|#|#|#|#|#|#|#|#|#|
+-+ + +-+-+-+ + + + + +-+-+-+-+-+-+-+-+-+
|#|   |#|#|#|         |#|#|#|#|#|#|#|#|#|
+-+D+-+-+-+-+-+-+-+S+-+-+-+-+-+-+-+-+-+-+
|#| |#|#|#|#|#|#|#| |#|#|#|#|#|   |#|#|#|
+-+ +-+-+-+-+-+-+-+ +-+-+-+-+-+ + +-+-+-+
|c      |#|#|#|#|#|  9|#|#|#|#|   |#|#|#|
+-+-+-+D+-+-+-+-+-+ +-+-+-+-+-+ + +-+-+-+
|#|#|   |#|#|#|#|#| |#|#|#|#|#|  w|#|#|#|
+-+-+ + +-+-+-+-+-+ +-+-+-+-+-+ + +-+-+-+
|#|#|   |#|#|#|#|   |#|#|#|#|#|   |#|#|#|
+-+-+ + +-+-+-+-+D+-+-+-+-+-+-+ + +-+-+-+
|#|#|   |#|#|#|         |#|#| D   |#|#|#|
+-+-+ + +-+-+-+ + + + + +-+-+ +-+-+-+-+-+
|#|     |#|#|#|F   1    |#|#| |#|#|#|#|#|
+-+ +-+-+-+-+-+-+D+-+-+-+-+-+ +-+-+-+-+-+
|#| |#|#|#|#|#|#|   |#|#|#|#| |#|#|#|#|#|
+-+ +-+-+-+-+-+-+-+ +-+-+-+-+D+-+-+-+-+-+
|#|     |#|#|#|#|#| |#|#|#|#|  F  |#|#|#|
+-+-+-+ +-+-+-+-+-+ +-+-+-+-+ + + +-+-+-+
|    FD |#|         |#|#|#|#|  m    |#|#|
+ + + + +-+ + + + + +-+-+-+-+ + + + +-+-+
|  t  |   D    s  | |#|#|#|#|     | |#|#|
+-+-+-+ + +-+-+-+-+ +-+-+-+-+ +-+-+ +-+-+
|#|#|#| | |#|#|#|#|           |#|#| |#|#|
+-+-+-+ + +-+-+-+-+-+-+-+ +-+-+-+-+ +-+-+
|#|#|#|     |#|#|#|#|#|#| |#|#|#|   |#|#|
+-+-+-+-+-+D+-+-+-+-+-+-+ +-+-+-+D+-+-+-+
|#|#|#|#|~  |#|#|c|#|#|#| |#|#|c        |
+-+-+-+-+ + +-+-+ +-+-+-+ +-+-+ + + + + +
|#|#|#|#|   |#|#| |#|#|#| |#|#|         |
+-+-+-+-+ + +-+-+ +-+-+-+V+-+-+D+-+-+-+-+
|#|#|#|#|~  |#|#| |#|#|         |#|#|#|#|
+-+-+-+-+-+D+-+-+ +-+-+ +-+ +-+-+-+-+-+-+
|#|#|#|#|#|             |#|c|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 10,19 N
event 1 ev_wounded_explorer
event 9 ev_q_silent_bell if=quest_q_silent_bell ifnot=q_silent_bell_found
chest 6,1 clapper_charm 1
chest 0,4 phoenix_wax 1
foe f1 7,8 bell_colossus S patrol 7,8 5,12
foe f2 15,10 requiem_wraith E wander
foe f3 2,11 bell_colossus S chase 4
`,"../content/floors/F25.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|     |                 S  c|#|#|#|#|#|
+-+ + + + +-+-+-+-+ +-+-+-+ + +-+-+-+-+-+
|#|     D           |#|#|#|c  |#|#|#|#|#|
+-+ + + +-+-+ + +-+ +-+-+-+-+-+-+-+-+-+-+
|#|  m  |#|#|   |#| |#|#|#|#|#|#|#|#|#|#|
+-+ + + +-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|  F  |#|#|#|#|#| |#|#|#|#|#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+
|#|#| |#|#|#|#|#|#| |#|#|#|#|#|         |
+-+-+ +-+-+-+-+-+-+D+-+-+-+-+-+ + + + + +
|#|#| |#|#|#|#|#|#|  ~   ~|   D    1 F  |
+-+-+ +-+-+-+-+-+-+ + + + + +-+ + + + + +
|#|        c|#|#|#|         |#|         |
+-+ +-+-+-+-+-+-+-+-+-+D+-+-+-+-+ +-+-+-+
|     |#|#|#|#|#|#|#|#| |#|#|#|   |#|#|#|
+ + + +-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+-+
|     |#|#|#|#|#|#|c    |#|#|#| |#|#|#|#|
+ + + +-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+-+
|     |#|#|#|#|#|#|#|#| |#|#|#|  c|#|#|#|
+ + + +-+-+-+-+-+-+-+-+D+-+-+-+ +-+-+-+-+
|           }   |#|#|     |#|#| |#|#|#|#|
+-+-+ +-+-+-+ + +-+-+ + + +-+-+ +-+-+-+-+
|#|#| |#|#|#|   |#| D    F|#|#| |#|#|#|#|
+-+-+ +-+-+-+ + +-+ + + + +-+-+ +-+-+-+-+
|        c|#|  w    |     |#|#| |#|#|#|#|
+ +-+-+-+-+-+ + +-+-+-+-+ +-+-+ +-+-+-+-+
| |#|#|#|#|#|   |#|#|#|#| |#|#| |#|#|#|#|
+ +-+-+-+-+-+-+-+-+-+-+-+ +-+-+ +-+-+-+-+
| D    BDd|#|#|#|#|#|#|#| |#|#| |#|#|#|#|
+-+ + + +-+-+-+-+-+-+-+-+ +-+-+ +-+-+-+-+
|#|     |#|#|#|#|#|#|#|#| |#|    F|#|#|#|
+-+ + + +-+-+-+-+-+-+-+-+ +-+ + + +-+-+-+
|#|     |#|#|#|#|#|#|#|#| |#|  t  |#|#|#|
+-+ + + +-+-+-+-+-+-+-+-+ +-+D+-+-+-+-+-+
|#|     |#|#|#|#|#|#|#|       |#|#|#|#|#|
+-+ + + +-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+
|#|     |#|#|#|#|#|     |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 10,19 N
event 1 ev_glowing_pool
foe f1 18,5 bell_colossus N patrol 18,5 16,15
foe f2 2,3 requiem_wraith E chase 3
foe f3 12,11 bell_colossus S chase 4
foe f4 16,15 requiem_wraith N patrol 16,15 17,6
boss 3,14 choirmaster s5_boss_pre s5_boss_post
`,"../content/floors/F26.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|c|#|c|#|#|    d|
+-+-+-+-+-+-+-+-+-+-+-+-+ +-+ +-+-+ + + +
|#|#|c       c|#|#|#|#|#| |#| |#|#|     |
+-+-+ + + + + +-+-+-+-+-+ +-+ +-+-+ + + +
|#|#|         |#|#|#|#|#|         |     |
+-+-+S+-+-+-+-+-+-+-+-+-+ +-+-+-+ + + + +
|#|#| |#|#|#|#|#|#|#|       |#|#| D     |
+-+-+ +-+-+-+-+-+-+-+ + + + +-+-+-+-+-+-+
|#|#| |#|#|#|#|#|#|#|      F|#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+-+-+ + + + +-+-+-+-+-+-+
|#|#| |#|#|#|#|#|#|#|       |#|#|#|#|#|#|
+-+-+ +-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+-+
|   |           |#|#|#|#| |#|#|#|#|#|#|#|
+ + + +-+ + + + +-+-+-+-+ +-+-+-+-+-+-+-+
|   D |#|    1  |#|#|#|#|   |#|#|#|#|#|#|
+ + +-+-+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+-+
|  t|#|#|#|#|#|#|#|#|#|         |#|#|#|#|
+ + +-+-+-+-+-+-+-+-+-+ + + + + +-+-+-+-+
|       |#|#|#|#|#|#|#|  ~   ~  |#|#|#|#|
+-+-+-+ +-+-+-+-+-+-+-+ + + + + +-+-+-+-+
|#|#|#| |#|c|#|#|#|#|#|~   ~    |#|#|#|#|
+-+-+-+ +-+ +-+-+-+-+-+-+ +-+-+D+-+-+-+-+
|#|#|#| |#| |#|#|#|#|#|#| |#|#|     |#|#|
+-+-+-+ +-+ +-+-+-+-+-+-+ +-+-+-+-+ +-+-+
|#|#|#| |#| |#|#|#|#|#|#|   |#|#|#| |#|#|
+-+-+-+ +-+ +-+-+-+-+-+-+-+D+-+-+-+ +-+-+
|     D     |#|#|     |    F|#|#|#| |#|#|
+ + + + +-+ +-+-+D+-+ + + + +-+-+-+ +-+-+
|     | |#| |     |#|       |#|     |#|#|
+ + + + +-+ + + + +-+ + + + +-+ +-+ +-+-+
|  m  D |#| D  w  D | |     |#| |       |
+ + + +-+-+-+-+-+-+ + +-+-+D+-+ + + + + +
|     |#|#|#|#|#|   |     |     {       |
+-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+ + + + +
|#|#|#|#|#|#|#|#| |#|#|#| |#|#|#|       |
+-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+ + + + +
|#|#|#|#|#|#|c    D     D {             |
+-+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|P u  |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
# stratum entrance
start 10,19 N
event 1 ev_halo_shard
foe f1 13,13 reed_unborn S wander
foe f2 13,4 reed_unborn S patrol 13,4 14,8
`,"../content/floors/F27.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|       |#|#|c   c|
+-+-+-+-+-+-+-+-+-+-+-+-+ +-+-+ +-+-+ + + +
|#|#|#|#|#|#|#|#|#|#|#|~   ~|#| |#|#|     |
+-+-+-+-+-+-+-+-+-+-+-+ + + +-+ +-+-+ + + +
|#|#|#|#|#|#|#|#|#|#|#|  ~  |#| |#|#|     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+D+-+ +-+-+S+-+-+
|#|         |#|#|#|#|#|#|#| |#|       |#|#|
+-+ + + + + +-+-+-+-+-+-+-+ +-+ +-+-+ +-+-+
|#|    w                    |#| |#|#|   |#|
+-+-+-+-+-+-+ +-+-+-+-+-+-+ +-+ +-+-+-+D+-+
|#|#|#|#|#|#| |#|#|#|#|#|#| |#| |         |
+-+-+-+-+-+-+ +-+-+-+-+-+-+ +-+ + + + + + +
|#|#|#|#|     |#|#|#|#|#|   |#| |    1    |
+-+-+-+-+ +-+-+-+-+-+-+-+D+-+-+ + +-+-+-+-+
|#|#|#|#| |#|#|#|#|#|#|#|   {   | |#|#|#|#|
+-+-+-+-+ +-+-+-+-+-+-+-+ + +-+ + +-+-+-+-+
|#|#|#|#| |       D |#|#|   |#| | |#|#|#|#|
+-+-+-+-+ + + + + + +-+-+ + +-+ + +-+-+-+-+
|F  D          s  |     D   {       |#|#|#|
+ + +-+-+-+-+-+-+-+ +-+ +-+-+-+-+-+D+-+-+-+
|   |#|#|#|#|#|#|#|c|#| |#|#|#|#|       |#|
+ + +-+-+-+-+-+-+-+-+-+ +-+-+-+-+ + + + +-+
|   |#|#|#|#|c|#|#|#|#| |#|#|#|#|       |#|
+-+-+-+-+-+-+ +-+-+-+-+ +-+-+-+-+-+ +-+-+-+
|#|#|#|#|#|#| |#|#|     |#|#|#|#|#| |#|#|#|
+-+-+-+-+-+-+ +-+-+ + + +-+-+-+-+-+ +-+-+-+
|#|#|#|#|#|       |  m F|#|#|#|#|#| |#|#|#|
+-+-+-+-+-+ +-+-+ + + + +-+-+-+-+-+ +-+-+-+
|#|#|#|#|#|   |#| |     |#|#|#|#|#| |#|#|#|
+-+-+-+-+-+ + +-+ +-+-+D+-+-+-+-+-+ +-+-+-+
|#|#|#|#|#|   |#| |#|#| |#|#|#|#|#| |#|#|#|
+-+-+-+-+-+ + +-+ +-+-+ +-+-+-+-+-+D+-+-+-+
|#|#|#|#|#|  t|#|        c|#|#|       |#|#|
+-+-+-+-+-+ + +-+-+ +-+-+-+-+-+ + + + +-+-+
|#|#|#|#|#|   |#|#| |#|#|#|#|#|d      |#|#|
+-+-+-+-+-+ + +-+-+ +-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|   D     |#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+ +-+ +-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#| |#|     |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+ +-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|c|#|  u  |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 10,20 N
event 1 ev_upward_rain
chest 18,0 halo_fragment 1
chest 9,10 phoenix_wax 1
foe f1 11,13 reed_unborn E chase 3
foe f2 0,9 reed_unborn E wander
`,"../content/floors/F28.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|         |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+ + + + + +-+-+-+-+-+
|#|#|d      |#|#|#|#|#|    2    |#|#|#|#|#|
+-+-+ + + + +-+-+-+-+-+ + + + + +-+-+-+-+-+
|#|#|       |#|#|#|#|#|         |#|#|#|#|#|
+-+-+-+-+-+D+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+
|#|#|#|#|#| |#|#|#|#|#|   |#|   |#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+ +-+ +-+-+-+-+-+-+
|#|#|#|     |#|#|#|#|#|#| |#| |#|#|#|#|#|#|
+-+-+-+ +-+ +-+-+-+-+-+-+ +-+ +-+-+-+-+-+-+
|#|#|#| |#| |#|#|#|#|#|#| |#| |     |#|#|#|
+-+-+-+ +-+V+-+-+-+-+-+-+ +-+ + + + +-+-+-+
|#|#|#| |       D |#|   D     D     |#|#|#|
+-+-+-+ + + + + + +-+ + +-+-+-+ + + +-+-+-+
|c  S   DF   1  | |#|   |#|#|#|  t  |#|#|#|
+ + + +-+ + + + + +-+ + +-+-+-+ + + +-+-+-+
|c  | |#|       |       |#|#|#|     |#|#|#|
+-+-+ +-+-+-+D+-+-+ +-+-+-+-+-+ + + +-+-+-+
|#|#|c|#|#|   |#|#| |#|#|#|#|#|     |#|#|#|
+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#| |#|c    |#|#|#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+D+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|       |#|#|    ~|#|#|#|#|#|#|#|#|#|
+-+-+-+ + + + +-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|           }  ~ ~|#|#|#|#|#|#|#|#|#|
+-+-+-+ +-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#| |#|#|#|#|#|~   ~|#|#|#|#|#|#|#|#|#|
+-+-+-+ +-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|     |#|#|#|~    |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|#|#| |#|c|#|     |#|#|#|#|#|    F|#|
+-+-+-+-+-+ +-+ +-+ +-+-+-+-+-+-+-+ + + +-+
|#|       D         |#|#|#|#|#|#|#|     |#|
+-+ + + + +-+-+-+-+ +-+-+-+-+-+-+-+ + + +-+
|#|    w F|#|#|#|#| |#|#|c|#|#|#|#|  m  |#|
+-+ + + + +-+-+-+-+ +-+-+ +-+-+-+-+ + + +-+
|#|       |#|#|#|#|             |#|     |#|
+-+-+-+-+-+-+-+-+-+D+-+-+-+-+-+ +-+D+-+-+-+
|#|#|#|#|#|#|#|#|#|    P|#|#|#|     |#|#|#|
+-+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 10,20 N
event 1 s6_vael_last
event 2 ev_mirror_saint
foe f1 4,7 reed_unborn W patrol 4,7 11,8
foe f2 19,15 censer_engine S chase 4
foe f3 4,17 reed_unborn S chase 3
`,"../content/floors/F29.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|     |#|#|c   c|#|#|#|#|#|#|#|#|#|#|#|#|
+-+ + + +-+-+ + + +-+-+-+-+-+-+-+-+-+-+-+-+
|#|     D |#|     |#|#|#|#|#|#|#|#|#|#|#|#|
+-+ + + + +-+ + + +-+-+-+-+-+-+-+-+-+-+-+-+
|#|     |   S     |#|#|#|#|  F      |#|#|#|
+-+ + + +-+ +-+-+-+-+-+-+-+ + + + + +-+-+-+
|#|d    |#| |#|#|#|#|#|#|#|    1    |#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+-+ + + + + +-+-+-+
|#|#|#|#|#| |#|#|#|#|#|#|#|         |#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+-+D+-+-+-+-+-+-+-+
|#|#|#|#|#| |#|#|#|#|9      |#|#|#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+ +-+ +-+-+-+-+-+-+-+
|#|#|#|#|     |#|#|#|#| |#|     |#|#|#|#|#|
+-+-+-+-+ + + +-+-+-+-+V+-+-+-+ +-+-+-+-+-+
|#|#|#|#|     |#|#|#|#|   D     |#|#|c  |#|
+-+-+-+-+ + + +-+-+-+-+ +-+ + + +-+-+ + +-+
|#|#|#|#|       |#|#|#| |#|  ~    |#|  s  |
+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+-+ +-+ + + +
|#|#|#|#|#|#|#| |#|#|#| |#|#|#|#|   D   | |
+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+ +
|#|#|#|#|c      |#|#|#| |#|#|#|#|#|#|#|#| |
+-+-+-+-+-+-+ +-+-+-+-+D+-+-+-+-+-+-+-+-+ +
|   |#|#|#|#|           |#|#|#|#|#|#|#|#| |
+ + +-+-+-+-+ + + + + + +-+-+-+-+-+-+-+-+ +
|   |#|#|#|#| |    w    |#|#|#|#|#|c      |
+ + +-+-+-+-+ +-+-+-+D+-+-+-+-+-+-+-+-+-+ +
|   D         |#|               |#|#|#|#| |
+-+-+-+-+-+ +-+-+ +-+-+-+-+-+-+ +-+-+-+-+ +
|#|#|#|#|#| |#|#| |#|#|#|#|#|#| |#|#|#|#| |
+-+-+-+-+-+D+-+-+ +-+-+-+-+-+-+ +-+-+-+-+ +
|#|#|#|#|#|   D | D         |#| |#|#|#|   |
+-+-+-+-+-+ + + +-+ + + + + +-+ +-+-+-+D+-+
|#|#|#|#|#|   | |#|    t    |#| |#|#|     |
+-+-+-+-+-+ + + +-+D+-+-+-+-+-+ +-+-+ + + +
|#|#|#|#|#|F  |     |#|#|#|#|#| |#|    m F|
+-+-+-+-+-+ + +-+-+ +-+-+-+-+-+ +-+ + + + +
|#|#|#|#|#|   |#|#|                 |     |
+-+-+-+-+-+-+-+-+-+-+-+ +-+-+-+ +-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|     |#|#|#| |#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+ + + +-+-+-+ +-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|  u  |#|#|#|c|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 10,20 N
event 1 ev_halo_shard
event 9 ev_q_last_pilgrim if=quest_q_last_pilgrim ifnot=q_last_pilgrim_found
chest 6,0 saint_tear 1
chest 18,7 phoenix_wax 1
foe f1 5,17 reed_unborn N patrol 5,17 10,15
foe f2 14,2 censer_engine S chase 4
foe f3 20,17 reed_unborn S patrol 20,17 18,8
`,"../content/floors/F30.txt":`+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|#|#|#|#|#|     |#|     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+D+-+ +-+ + + +
|#|#|#|#|#|#|#|   |#|#|         |#| |#|  m  |
+-+-+-+-+-+-+-+ + +-+-+ + + + + +-+ +-+ + + +
|           |#|   |#|#|         |#|   D     |
+ + + +-+-+ +-+ + +-+-+-+ +-+-+-+-+-+ +-+-+-+
|F  |         D  w        |#|#|#|#|#| |#|#|#|
+ + +-+-+-+ +-+ + + + +-+ +-+-+-+-+-+ +-+-+-+
|  1|#|#|#| |#|   |       |#|#|#|#|#| |#|#|#|
+ + +-+-+-+ +-+ + +-+ +-+ +-+-+-+-+-+ +-+-+-+
|   |#|#|#| |#|  F|#| |#|  F  |#|#|#|       |
+-+ +-+-+-+ +-+-+-+-+ +-+ + + +-+-+-+-+-+-+ +
|#| |#|#|#| |#|#|#|#| |#|     |#|#|#|#|#|#| |
+-+ +-+-+-+ +-+-+-+-+ +-+ + + +-+-+-+-+-+-+D+
|#| |#|#|#|           |#|     |#|#|dDB      |
+-+S+-+-+-+-+ +-+ +-+-+-+-+-+D+-+-+-+ + + + +
|#|    c|#|#| |#|c|#|#|#|#|#| |#|#|#|       |
+-+ + + +-+-+ +-+-+-+-+-+-+-+ +-+-+-+ + + + +
|#|     |#|#| |#|#|#|#|#|#|#| |#|#|#|       |
+-+ + + +-+-+ +-+-+-+-+-+-+-+ +-+-+-+ + + + +
|#|c    |#|#| |#|#|#|c|#|#|#|    c|#|       |
+-+-+-+-+-+-+ +-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|#|#|#| |#|#|#| |#|#|#| |#|#|#|#|#|#|#|
+-+-+-+-+-+-+V+-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+
|#|#|#|#|#|#|     |#| |#|#|   |#|#|#|#|#|#|#|
+-+-+-+-+-+-+ + + +-+ +-+-+D+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|    F|          ~ ~|#|#|#|#|#|#|
+-+-+-+-+-+-+ + + + +-+-+ + + + +-+-+-+-+-+-+
|#|#|#|#|#|       D |#|#|  ~      |#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+
|#|#|#|#|#| |#|#|#|#|#|#|#|#|#|#| |#|#|#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+-+ +-+-+-+-+-+
|#|#|#|#|#|   |#|#|#|#|#|#|#|#|#| |#|#|#|#|#|
+-+-+-+-+-+-+ +-+-+-+-+-+-+-+-+-+D+-+-+-+-+-+
|#|#|         |#|#|#|#|#|#|#|#|#|   |#|#|#|#|
+-+-+ + + + + +-+-+-+-+-+-+-+-+-+ + +-+-+-+-+
|#|#|    t    |#|#|#|#|#|#|     D   |#|#|#|#|
+-+-+-+-+-+ +-+-+-+-+-+-+-+ +-+-+ + +-+-+-+-+
|#|#|#|#|#| |#|#|#|c|#|#|#| |#|#|   |#|#|#|#|
+-+-+-+-+-+ +-+-+-+ +-+-+-+ +-+-+-+-+-+-+-+-+
|#|#|#|#|#|         D       |#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+ + + +-+-+-+-+-+-+-+-+-+
|#|#|#|#|#|#|#|#|#|#|  u  |#|#|#|#|#|#|#|#|#|
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
---
start 11,21 N
event 1 ev_upward_rain
foe f1 0,3 reed_unborn S chase 4
foe f2 8,13 censer_engine S chase 3
foe f3 13,5 reed_unborn N chase 3
foe f4 8,5 censer_engine S chase 3
boss 18,7 unhaloed_saint s6_boss_pre s6_boss_post
`,"../content/items/consumables.json":`[
  {
    "id": "tonic",
    "icon": "fen_tonic",
    "price": 30,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "heal",
          "power": 60
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable"
  },
  {
    "id": "draught",
    "icon": "brine_draught",
    "price": 160,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "heal",
          "power": 220
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "crone_moss": 3,
      "toad_skin": 3
    }
  },
  {
    "id": "elixir",
    "icon": "brine_draught",
    "price": 900,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "heal",
          "power": 700
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "salt_crystal": 3,
      "ghost_ember": 2
    }
  },
  {
    "id": "ether",
    "icon": "grave_salt",
    "price": 120,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "restoreTp",
          "amount": 25
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable"
  },
  {
    "id": "ether_plus",
    "icon": "grave_salt",
    "price": 700,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "restoreTp",
          "amount": 80
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "moth_dust": 3,
      "bone_wing": 2
    }
  },
  {
    "id": "poultice",
    "icon": "mire_poultice",
    "price": 40,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "cure",
          "statuses": [
            "ailments"
          ]
        }
      ],
      "battle": true,
      "field": false
    },
    "type": "consumable"
  },
  {
    "id": "unbinder",
    "icon": "mire_poultice",
    "price": 40,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "cure",
          "statuses": [
            "binds"
          ]
        }
      ],
      "battle": true,
      "field": false
    },
    "type": "consumable"
  },
  {
    "id": "phoenix_wax",
    "icon": "smelling_salts",
    "price": 300,
    "use": {
      "target": "allyDead",
      "effects": [
        {
          "kind": "revive",
          "pct": 30
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable"
  },
  {
    "id": "lantern_thread",
    "icon": "grave_wax_candle",
    "price": 80,
    "use": {
      "target": "self",
      "effects": [],
      "battle": false,
      "field": true,
      "special": "returnToTown"
    },
    "type": "consumable"
  },
  {
    "id": "smoke_bell",
    "icon": "stale_bread",
    "price": 120,
    "use": {
      "target": "self",
      "effects": [
        {
          "kind": "escape"
        }
      ],
      "battle": true,
      "field": false
    },
    "type": "consumable"
  },
  {
    "id": "fen_salve",
    "icon": "fen_tonic",
    "price": 140,
    "use": {
      "target": "allyAll",
      "effects": [
        {
          "kind": "heal",
          "power": 50
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "reed_token": 3,
      "lantern_fly": 1
    }
  },
  {
    "id": "brine_salve",
    "icon": "brine_draught",
    "price": 420,
    "use": {
      "target": "allyAll",
      "effects": [
        {
          "kind": "heal",
          "power": 150
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "eel_slime": 3,
      "barnacle_crust": 2
    }
  },
  {
    "id": "salt_tincture",
    "icon": "grave_salt",
    "price": 520,
    "use": {
      "target": "allyAll",
      "effects": [
        {
          "kind": "restoreTp",
          "amount": 20
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "bone_shaft": 3,
      "carrion_plate": 2
    }
  },
  {
    "id": "wax_poultice",
    "icon": "mire_poultice",
    "price": 900,
    "use": {
      "target": "allyAll",
      "effects": [
        {
          "kind": "heal",
          "power": 320
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "slag_bead": 3,
      "mimic_wax": 2
    }
  },
  {
    "id": "bell_tonic",
    "icon": "fen_tonic",
    "price": 1100,
    "use": {
      "target": "ally",
      "effects": [
        {
          "kind": "heal",
          "power": 1400
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "bat_bell": 3,
      "organ_pipe": 2
    }
  },
  {
    "id": "halo_balm",
    "icon": "brine_draught",
    "price": 2600,
    "use": {
      "target": "allyAll",
      "effects": [
        {
          "kind": "heal",
          "power": 750
        }
      ],
      "battle": true,
      "field": true
    },
    "type": "consumable",
    "unlock": {
      "halo_mote": 3,
      "marble_shard": 2
    }
  }
]
`,"../content/items/equipment.json":`[
  {
    "id": "s1_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 70,
    "atk": 9,
    "element": "cut"
  },
  {
    "id": "s1_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 71,
    "atk": 10,
    "element": "cut"
  },
  {
    "id": "s1_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 70,
    "atk": 9,
    "matk": 2,
    "element": "bash"
  },
  {
    "id": "s1_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 67,
    "atk": 5,
    "matk": 9,
    "element": "bash"
  },
  {
    "id": "s1_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 69,
    "atk": 8,
    "element": "stab",
    "ranged": true
  },
  {
    "id": "s1_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 69,
    "atk": 7,
    "element": "cut"
  },
  {
    "id": "s1_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 71,
    "atk": 10,
    "element": "cut"
  },
  {
    "id": "s1_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 71,
    "atk": 11,
    "element": "stab",
    "ranged": true
  },
  {
    "id": "s1_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 60,
    "def": 7,
    "mdef": 3
  },
  {
    "id": "s1_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 60,
    "def": 5,
    "mdef": 4
  },
  {
    "id": "s1_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 60,
    "def": 3,
    "mdef": 6
  },
  {
    "id": "s1b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 105,
    "atk": 12,
    "element": "cut",
    "unlock": {
      "ash_bell": 2,
      "mosshelm_crest": 1
    }
  },
  {
    "id": "s1b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 107,
    "atk": 14,
    "element": "cut",
    "unlock": {
      "cold_ember": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "s1b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 106,
    "atk": 13,
    "matk": 2,
    "element": "bash",
    "unlock": {
      "bramble_shaft": 2,
      "mosshelm_crest": 1
    }
  },
  {
    "id": "s1b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 100,
    "atk": 7,
    "matk": 12,
    "element": "bash",
    "unlock": {
      "witch_vial": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "s1b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 103,
    "atk": 10,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "wax_nub": 2,
      "mosshelm_crest": 1
    }
  },
  {
    "id": "s1b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 103,
    "atk": 10,
    "element": "cut",
    "unlock": {
      "hound_fang": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "s1b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 106,
    "atk": 13,
    "element": "cut",
    "unlock": {
      "ash_bell": 2,
      "mosshelm_crest": 1
    }
  },
  {
    "id": "s1b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 107,
    "atk": 14,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "cold_ember": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "s1b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 90,
    "def": 9,
    "mdef": 3,
    "unlock": {
      "witch_vial": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "s1b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 90,
    "def": 7,
    "mdef": 5,
    "unlock": {
      "wax_nub": 2,
      "mosshelm_crest": 1
    }
  },
  {
    "id": "s1b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 90,
    "def": 4,
    "mdef": 8,
    "unlock": {
      "hound_fang": 2,
      "thornback_spine": 1
    }
  },
  {
    "id": "pilgrim_ring",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 150,
    "stats": {
      "hp": 12
    },
    "unlock": {
      "cold_ember": 1,
      "candle_stub": 2
    }
  },
  {
    "id": "miner_rosary",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 150,
    "stats": {
      "luc": 3,
      "tp": 6
    },
    "unlock": {
      "cold_ember": 1,
      "candle_stub": 2
    }
  },
  {
    "id": "s2_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 158,
    "atk": 16,
    "element": "cut",
    "unlock": {
      "bilge_tail": 3,
      "nave_kelp": 2
    }
  },
  {
    "id": "s2_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 160,
    "atk": 18,
    "element": "cut",
    "unlock": {
      "hexer_salt": 3,
      "tide_stone": 2
    }
  },
  {
    "id": "s2_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 158,
    "atk": 17,
    "matk": 3,
    "element": "bash",
    "unlock": {
      "rusted_link": 3,
      "pew_oak": 2
    }
  },
  {
    "id": "s2_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 150,
    "atk": 9,
    "matk": 16,
    "element": "bash",
    "unlock": {
      "crawler_leg": 3,
      "nave_kelp": 2
    }
  },
  {
    "id": "s2_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 155,
    "atk": 14,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "drowned_glass": 3,
      "tide_stone": 2
    }
  },
  {
    "id": "s2_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 154,
    "atk": 13,
    "element": "cut",
    "unlock": {
      "acolyte_beads": 3,
      "pew_oak": 2
    }
  },
  {
    "id": "s2_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 159,
    "atk": 18,
    "element": "cut",
    "unlock": {
      "bilge_tail": 3,
      "nave_kelp": 2
    }
  },
  {
    "id": "s2_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 161,
    "atk": 19,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "hexer_salt": 3,
      "tide_stone": 2
    }
  },
  {
    "id": "s2_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 135,
    "def": 11,
    "mdef": 4,
    "unlock": {
      "crawler_leg": 3,
      "nave_kelp": 2
    }
  },
  {
    "id": "s2_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 135,
    "def": 9,
    "mdef": 6,
    "unlock": {
      "drowned_glass": 3,
      "tide_stone": 2
    }
  },
  {
    "id": "s2_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 135,
    "def": 5,
    "mdef": 10,
    "unlock": {
      "acolyte_beads": 3,
      "pew_oak": 2
    }
  },
  {
    "id": "s2b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 236,
    "atk": 21,
    "element": "cut",
    "unlock": {
      "warden_key": 2,
      "tide_helm": 1
    }
  },
  {
    "id": "s2b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 240,
    "atk": 24,
    "element": "cut",
    "unlock": {
      "crawler_eye": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "s2b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 237,
    "atk": 22,
    "matk": 4,
    "element": "bash",
    "unlock": {
      "still_flame": 2,
      "tide_helm": 1
    }
  },
  {
    "id": "s2b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 226,
    "atk": 12,
    "matk": 21,
    "element": "bash",
    "unlock": {
      "tidal_censer": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "s2b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 233,
    "atk": 18,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "pearl_grit": 2,
      "tide_helm": 1
    }
  },
  {
    "id": "s2b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 232,
    "atk": 17,
    "element": "cut",
    "unlock": {
      "tide_glass": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "s2b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 239,
    "atk": 24,
    "element": "cut",
    "unlock": {
      "warden_key": 2,
      "tide_helm": 1
    }
  },
  {
    "id": "s2b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 241,
    "atk": 25,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "crawler_eye": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "s2b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 203,
    "def": 15,
    "mdef": 6,
    "unlock": {
      "tidal_censer": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "s2b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 203,
    "def": 11,
    "mdef": 8,
    "unlock": {
      "pearl_grit": 2,
      "tide_helm": 1
    }
  },
  {
    "id": "s2b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 203,
    "def": 7,
    "mdef": 13,
    "unlock": {
      "tide_glass": 2,
      "crone_tear": 1
    }
  },
  {
    "id": "tide_charm",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 285,
    "mods": {
      "res.ice": 25
    },
    "unlock": {
      "crawler_eye": 1,
      "brine_crystal": 2
    }
  },
  {
    "id": "bell_pendant",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 285,
    "stats": {
      "agi": 6
    },
    "unlock": {
      "crawler_eye": 1,
      "brine_crystal": 2
    }
  },
  {
    "id": "s3_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 354,
    "atk": 28,
    "element": "cut",
    "unlock": {
      "salt_shard": 3,
      "salt_bloom": 2
    }
  },
  {
    "id": "s3_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 360,
    "atk": 32,
    "element": "cut",
    "unlock": {
      "bone_leg": 3,
      "rock_salt": 2
    }
  },
  {
    "id": "s3_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 356,
    "atk": 30,
    "matk": 6,
    "element": "bash",
    "unlock": {
      "marrow_wax": 3,
      "petrified_wood": 2
    }
  },
  {
    "id": "s3_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 338,
    "atk": 15,
    "matk": 28,
    "element": "bash",
    "unlock": {
      "salt_bone": 3,
      "salt_bloom": 2
    }
  },
  {
    "id": "s3_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 349,
    "atk": 24,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "salt_pelt": 3,
      "rock_salt": 2
    }
  },
  {
    "id": "s3_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 347,
    "atk": 23,
    "element": "cut",
    "unlock": {
      "hex_salt": 3,
      "petrified_wood": 2
    }
  },
  {
    "id": "s3_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 359,
    "atk": 32,
    "element": "cut",
    "unlock": {
      "salt_shard": 3,
      "salt_bloom": 2
    }
  },
  {
    "id": "s3_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 361,
    "atk": 34,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "bone_leg": 3,
      "rock_salt": 2
    }
  },
  {
    "id": "s3_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 304,
    "def": 19,
    "mdef": 7,
    "unlock": {
      "salt_bone": 3,
      "salt_bloom": 2
    }
  },
  {
    "id": "s3_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 304,
    "def": 15,
    "mdef": 11,
    "unlock": {
      "salt_pelt": 3,
      "rock_salt": 2
    }
  },
  {
    "id": "s3_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 304,
    "def": 9,
    "mdef": 18,
    "unlock": {
      "hex_salt": 3,
      "petrified_wood": 2
    }
  },
  {
    "id": "s3b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 532,
    "atk": 37,
    "element": "cut",
    "unlock": {
      "bone_rosary": 2,
      "salted_plume": 1
    }
  },
  {
    "id": "s3b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 540,
    "atk": 43,
    "element": "cut",
    "unlock": {
      "white_fletch": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "s3b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 534,
    "atk": 39,
    "matk": 7,
    "element": "bash",
    "unlock": {
      "grave_fang": 2,
      "salted_plume": 1
    }
  },
  {
    "id": "s3b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 508,
    "atk": 21,
    "matk": 37,
    "element": "bash",
    "unlock": {
      "salt_eye": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "s3b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 524,
    "atk": 32,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "sentinel_core": 2,
      "salted_plume": 1
    }
  },
  {
    "id": "s3b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 521,
    "atk": 30,
    "element": "cut",
    "unlock": {
      "skull_lamp": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "s3b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 538,
    "atk": 42,
    "element": "cut",
    "unlock": {
      "bone_rosary": 2,
      "salted_plume": 1
    }
  },
  {
    "id": "s3b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 542,
    "atk": 45,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "white_fletch": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "s3b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 456,
    "def": 25,
    "mdef": 10,
    "unlock": {
      "salt_eye": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "s3b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 456,
    "def": 19,
    "mdef": 14,
    "unlock": {
      "sentinel_core": 2,
      "salted_plume": 1
    }
  },
  {
    "id": "s3b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 456,
    "def": 12,
    "mdef": 23,
    "unlock": {
      "skull_lamp": 2,
      "gaoler_ring": 1
    }
  },
  {
    "id": "salt_amulet",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 542,
    "mods": {
      "res.fire": 25
    },
    "unlock": {
      "white_fletch": 1,
      "marrow_ore": 2
    }
  },
  {
    "id": "marrow_band",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 542,
    "stats": {
      "str": 8
    },
    "unlock": {
      "white_fletch": 1,
      "marrow_ore": 2
    }
  },
  {
    "id": "s4_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 797,
    "atk": 50,
    "element": "cut",
    "unlock": {
      "tallow_tail": 3,
      "ash_lily": 2
    }
  },
  {
    "id": "s4_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 809,
    "atk": 57,
    "element": "cut",
    "unlock": {
      "wick_cord": 3,
      "slag_iron": 2
    }
  },
  {
    "id": "s4_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 801,
    "atk": 52,
    "matk": 10,
    "element": "bash",
    "unlock": {
      "furnace_glass": 3,
      "charred_beam": 2
    }
  },
  {
    "id": "s4_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 761,
    "atk": 27,
    "matk": 50,
    "element": "bash",
    "unlock": {
      "hot_link": 3,
      "ash_lily": 2
    }
  },
  {
    "id": "s4_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 785,
    "atk": 42,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "tallow_lump": 3,
      "slag_iron": 2
    }
  },
  {
    "id": "s4_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 781,
    "atk": 40,
    "element": "cut",
    "unlock": {
      "wax_plate": 3,
      "charred_beam": 2
    }
  },
  {
    "id": "s4_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 807,
    "atk": 56,
    "element": "cut",
    "unlock": {
      "tallow_tail": 3,
      "ash_lily": 2
    }
  },
  {
    "id": "s4_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 813,
    "atk": 60,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "wick_cord": 3,
      "slag_iron": 2
    }
  },
  {
    "id": "s4_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 683,
    "def": 33,
    "mdef": 13,
    "unlock": {
      "hot_link": 3,
      "ash_lily": 2
    }
  },
  {
    "id": "s4_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 683,
    "def": 25,
    "mdef": 19,
    "unlock": {
      "tallow_lump": 3,
      "slag_iron": 2
    }
  },
  {
    "id": "s4_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 683,
    "def": 15,
    "mdef": 30,
    "unlock": {
      "wax_plate": 3,
      "charred_beam": 2
    }
  },
  {
    "id": "s4b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 1196,
    "atk": 66,
    "element": "cut",
    "unlock": {
      "living_flame": 2,
      "spinner_silk": 1
    }
  },
  {
    "id": "s4b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 1214,
    "atk": 76,
    "element": "cut",
    "unlock": {
      "foundry_key": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "s4b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 1202,
    "atk": 70,
    "matk": 13,
    "element": "bash",
    "unlock": {
      "crone_ladle": 2,
      "spinner_silk": 1
    }
  },
  {
    "id": "s4b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 1142,
    "atk": 36,
    "matk": 66,
    "element": "bash",
    "unlock": {
      "sentinel_wick": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "s4b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 1178,
    "atk": 56,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "melted_bell": 2,
      "spinner_silk": 1
    }
  },
  {
    "id": "s4b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 1172,
    "atk": 53,
    "element": "cut",
    "unlock": {
      "ash_mask": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "s4b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 1210,
    "atk": 74,
    "element": "cut",
    "unlock": {
      "living_flame": 2,
      "spinner_silk": 1
    }
  },
  {
    "id": "s4b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 1220,
    "atk": 80,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "foundry_key": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "s4b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 1025,
    "def": 43,
    "mdef": 17,
    "unlock": {
      "sentinel_wick": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "s4b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 1025,
    "def": 33,
    "mdef": 25,
    "unlock": {
      "melted_bell": 2,
      "spinner_silk": 1
    }
  },
  {
    "id": "s4b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 1025,
    "def": 20,
    "mdef": 40,
    "unlock": {
      "ash_mask": 2,
      "abbot_candle": 1
    }
  },
  {
    "id": "wax_seal",
    "icon": "grave_wax_candle",
    "type": "accessory",
    "price": 1029,
    "mods": {
      "res.volt": 25
    },
    "unlock": {
      "foundry_key": 1,
      "tallow_vein": 2
    }
  },
  {
    "id": "wick_circlet",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 1029,
    "stats": {
      "tec": 10
    },
    "unlock": {
      "foundry_key": 1,
      "tallow_vein": 2
    }
  },
  {
    "id": "s5_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 1794,
    "atk": 88,
    "element": "cut",
    "unlock": {
      "rust_plate": 3,
      "rust_thistle": 2
    }
  },
  {
    "id": "s5_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 1821,
    "atk": 101,
    "element": "cut",
    "unlock": {
      "bell_bone": 3,
      "bellmetal_ore": 2
    }
  },
  {
    "id": "s5_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 1803,
    "atk": 93,
    "matk": 18,
    "element": "bash",
    "unlock": {
      "rust_dust": 3,
      "organ_pine": 2
    }
  },
  {
    "id": "s5_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 1713,
    "atk": 48,
    "matk": 88,
    "element": "bash",
    "unlock": {
      "iron_pelt": 3,
      "rust_thistle": 2
    }
  },
  {
    "id": "s5_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 1767,
    "atk": 75,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "pipe_leg": 3,
      "bellmetal_ore": 2
    }
  },
  {
    "id": "s5_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 1758,
    "atk": 70,
    "element": "cut",
    "unlock": {
      "cantor_beads": 3,
      "organ_pine": 2
    }
  },
  {
    "id": "s5_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 1816,
    "atk": 99,
    "element": "cut",
    "unlock": {
      "rust_plate": 3,
      "rust_thistle": 2
    }
  },
  {
    "id": "s5_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 1830,
    "atk": 106,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "bell_bone": 3,
      "bellmetal_ore": 2
    }
  },
  {
    "id": "s5_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 1538,
    "def": 56,
    "mdef": 22,
    "unlock": {
      "iron_pelt": 3,
      "rust_thistle": 2
    }
  },
  {
    "id": "s5_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 1538,
    "def": 43,
    "mdef": 33,
    "unlock": {
      "pipe_leg": 3,
      "bellmetal_ore": 2
    }
  },
  {
    "id": "s5_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 1538,
    "def": 26,
    "mdef": 52,
    "unlock": {
      "cantor_beads": 3,
      "organ_pine": 2
    }
  },
  {
    "id": "s5b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 2691,
    "atk": 117,
    "element": "cut",
    "unlock": {
      "hex_bell": 2,
      "great_clapper": 1
    }
  },
  {
    "id": "s5b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 2731,
    "atk": 135,
    "element": "cut",
    "unlock": {
      "iron_fang": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "s5b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 2704,
    "atk": 123,
    "matk": 23,
    "element": "bash",
    "unlock": {
      "choir_eye": 2,
      "great_clapper": 1
    }
  },
  {
    "id": "s5b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 2570,
    "atk": 64,
    "matk": 117,
    "element": "bash",
    "unlock": {
      "hymnal_page": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "s5b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 2651,
    "atk": 100,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "choir_plume": 2,
      "great_clapper": 1
    }
  },
  {
    "id": "s5b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 2637,
    "atk": 94,
    "element": "cut",
    "unlock": {
      "iron_fletch": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "s5b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 2723,
    "atk": 131,
    "element": "cut",
    "unlock": {
      "hex_bell": 2,
      "great_clapper": 1
    }
  },
  {
    "id": "s5b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 2745,
    "atk": 141,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "iron_fang": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "s5b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 2307,
    "def": 74,
    "mdef": 28,
    "unlock": {
      "hymnal_page": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "s5b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 2307,
    "def": 57,
    "mdef": 43,
    "unlock": {
      "choir_plume": 2,
      "great_clapper": 1
    }
  },
  {
    "id": "s5b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 2307,
    "def": 34,
    "mdef": 68,
    "unlock": {
      "iron_fletch": 2,
      "requiem_lamp": 1
    }
  },
  {
    "id": "iron_hymnal",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 1955,
    "stats": {
      "hp": 60,
      "vit": 8
    },
    "unlock": {
      "iron_fang": 1,
      "red_iron": 2
    }
  },
  {
    "id": "clapper_charm",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 1955,
    "mods": {
      "acc": 10,
      "crit": 5
    },
    "unlock": {
      "iron_fang": 1,
      "red_iron": 2
    }
  },
  {
    "id": "s6_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 4037,
    "atk": 156,
    "element": "cut",
    "unlock": {
      "halo_link": 3,
      "halo_petal": 2
    }
  },
  {
    "id": "s6_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 4097,
    "atk": 179,
    "element": "cut",
    "unlock": {
      "starved_hair": 3,
      "haloglass": 2
    }
  },
  {
    "id": "s6_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 4057,
    "atk": 164,
    "matk": 31,
    "element": "bash",
    "unlock": {
      "pilgrim_ash": 3,
      "inverted_ash": 2
    }
  },
  {
    "id": "s6_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 3855,
    "atk": 86,
    "matk": 156,
    "element": "bash",
    "unlock": {
      "husk_shell": 3,
      "halo_petal": 2
    }
  },
  {
    "id": "s6_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 3976,
    "atk": 132,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "eater_tooth": 3,
      "haloglass": 2
    }
  },
  {
    "id": "s6_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 3956,
    "atk": 125,
    "element": "cut",
    "unlock": {
      "fallen_glass": 3,
      "inverted_ash": 2
    }
  },
  {
    "id": "s6_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 4085,
    "atk": 175,
    "element": "cut",
    "unlock": {
      "halo_link": 3,
      "halo_petal": 2
    }
  },
  {
    "id": "s6_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 4117,
    "atk": 187,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "starved_hair": 3,
      "haloglass": 2
    }
  },
  {
    "id": "s6_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 3460,
    "def": 97,
    "mdef": 37,
    "unlock": {
      "husk_shell": 3,
      "halo_petal": 2
    }
  },
  {
    "id": "s6_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 3460,
    "def": 74,
    "mdef": 56,
    "unlock": {
      "eater_tooth": 3,
      "haloglass": 2
    }
  },
  {
    "id": "s6_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 3460,
    "def": 45,
    "mdef": 89,
    "unlock": {
      "fallen_glass": 3,
      "inverted_ash": 2
    }
  },
  {
    "id": "s6b_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 6055,
    "atk": 207,
    "element": "cut",
    "unlock": {
      "broken_halo": 2,
      "unborn_reed": 1
    }
  },
  {
    "id": "s6b_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 6146,
    "atk": 238,
    "element": "cut",
    "unlock": {
      "seraph_feather": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "s6b_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 6085,
    "atk": 218,
    "matk": 41,
    "element": "bash",
    "unlock": {
      "light_gland": 2,
      "unborn_reed": 1
    }
  },
  {
    "id": "s6b_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 5782,
    "atk": 114,
    "matk": 207,
    "element": "bash",
    "unlock": {
      "pure_light": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "s6b_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 5964,
    "atk": 176,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "warden_halo": 2,
      "unborn_reed": 1
    }
  },
  {
    "id": "s6b_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 5934,
    "atk": 166,
    "element": "cut",
    "unlock": {
      "void_vial": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "s6b_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 6127,
    "atk": 232,
    "element": "cut",
    "unlock": {
      "broken_halo": 2,
      "unborn_reed": 1
    }
  },
  {
    "id": "s6b_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 6176,
    "atk": 249,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "seraph_feather": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "s6b_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 5190,
    "def": 127,
    "mdef": 49,
    "unlock": {
      "pure_light": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "s6b_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 5190,
    "def": 97,
    "mdef": 73,
    "unlock": {
      "warden_halo": 2,
      "unborn_reed": 1
    }
  },
  {
    "id": "s6b_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 5190,
    "def": 58,
    "mdef": 117,
    "unlock": {
      "void_vial": 2,
      "censer_gear": 1
    }
  },
  {
    "id": "halo_fragment",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 3714,
    "mods": {
      "res.fire": 15,
      "res.ice": 15,
      "res.volt": 15
    },
    "unlock": {
      "seraph_feather": 1,
      "void_ore": 2
    }
  },
  {
    "id": "saint_tear",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 3714,
    "stats": {
      "str": 6,
      "tec": 6,
      "vit": 6,
      "wis": 6,
      "agi": 6,
      "luc": 6
    },
    "unlock": {
      "seraph_feather": 1,
      "void_ore": 2
    }
  },
  {
    "id": "reed_charm",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 240,
    "stats": {
      "hp": 18,
      "agi": 3
    },
    "unlock": {
      "candle_rat_rare": 1,
      "moss_hound_rare": 1
    }
  },
  {
    "id": "thorn_signet",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 240,
    "stats": {
      "tec": 4,
      "wis": 3
    },
    "unlock": {
      "hooded_novice_rare": 1,
      "mosshelm_knight_rare": 1
    }
  },
  {
    "id": "brine_locket",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 456,
    "stats": {
      "hp": 30,
      "vit": 4
    },
    "unlock": {
      "bilge_rat_rare": 1,
      "brine_hexer_rare": 1
    }
  },
  {
    "id": "tidebreaker_band",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 456,
    "stats": {
      "str": 4
    },
    "mods": {
      "crit": 4
    },
    "unlock": {
      "chain_warden_rare": 1,
      "tidewarden_rare": 1
    }
  },
  {
    "id": "ossuary_rosary",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 867,
    "stats": {
      "wis": 8,
      "tp": 12
    },
    "unlock": {
      "salt_sentinel_rare": 1,
      "ossuary_crawler_rare": 1
    }
  },
  {
    "id": "salt_ward",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 867,
    "mods": {
      "res.cut": 10,
      "res.stab": 10,
      "res.bash": 10
    },
    "unlock": {
      "marrow_acolyte_rare": 1,
      "salted_knight_rare": 1
    }
  },
  {
    "id": "wickrunner_spur",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 1646,
    "stats": {
      "agi": 10,
      "luc": 6
    },
    "unlock": {
      "tallow_rat_rare": 1,
      "wick_cultist_rare": 1
    }
  },
  {
    "id": "foundry_brand",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 1646,
    "stats": {
      "str": 8,
      "tec": 8
    },
    "unlock": {
      "foundry_wisp_rare": 1,
      "wax_spinner_rare": 1
    }
  },
  {
    "id": "cathedral_bell",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 3128,
    "stats": {
      "hp": 90,
      "vit": 10
    },
    "unlock": {
      "choir_knight_rare": 1,
      "bell_archer_rare": 1
    }
  },
  {
    "id": "requiem_score",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 3128,
    "stats": {
      "wis": 8
    },
    "mods": {
      "heal": 15
    },
    "unlock": {
      "rust_hexer_rare": 1,
      "bell_colossus_rare": 1
    }
  },
  {
    "id": "seraph_quill",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 5942,
    "stats": {
      "str": 10,
      "tec": 10,
      "agi": 6
    },
    "unlock": {
      "haloed_warden_rare": 1,
      "starved_crone_rare": 1
    }
  },
  {
    "id": "unhaloed_crown",
    "icon": "miners_rosary",
    "type": "accessory",
    "price": 5942,
    "stats": {
      "tp": 30
    },
    "mods": {
      "tpCost": -15
    },
    "unlock": {
      "unhaloed_pilgrim_rare": 1,
      "reed_unborn_rare": 1
    }
  },
  {
    "id": "bog_charm",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 200,
    "stats": {
      "hp": 14,
      "vit": 3
    },
    "unlock": {
      "toad_skin": 3,
      "mire_root": 2
    }
  },
  {
    "id": "lichen_locket",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 260,
    "mods": {
      "res.volt": 20
    },
    "unlock": {
      "lichen_gear": 2,
      "witch_knot": 1
    }
  },
  {
    "id": "sexton_ring",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 380,
    "stats": {
      "str": 4,
      "vit": 3
    },
    "unlock": {
      "grave_tail": 3,
      "coffin_nail": 2
    }
  },
  {
    "id": "lamprey_band",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 480,
    "mods": {
      "res.ice": 15,
      "heal": 5
    },
    "unlock": {
      "lamprey_ring": 1,
      "drowned_lamp": 1
    }
  },
  {
    "id": "moth_brooch",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 720,
    "stats": {
      "agi": 7,
      "luc": 4
    },
    "unlock": {
      "moth_dust": 3,
      "bone_shaft": 2
    }
  },
  {
    "id": "knight_crest",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 900,
    "mods": {
      "pdef": 8
    },
    "unlock": {
      "black_pennant": 1,
      "archer_ring": 1
    }
  },
  {
    "id": "slag_signet",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 1350,
    "stats": {
      "tec": 9,
      "wis": 4
    },
    "unlock": {
      "slag_bead": 3,
      "hollow_pelt": 2
    }
  },
  {
    "id": "bellows_charm",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 1700,
    "mods": {
      "res.fire": 20,
      "dmg.fire": 8
    },
    "unlock": {
      "spark_nozzle": 1,
      "brass_candelabra": 1
    }
  },
  {
    "id": "cherub_medal",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 2500,
    "stats": {
      "hp": 70,
      "wis": 6
    },
    "unlock": {
      "cherub_scrap": 3,
      "bell_rope": 2
    }
  },
  {
    "id": "organ_stop",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 3200,
    "mods": {
      "acc": 8,
      "dmg.volt": 10
    },
    "unlock": {
      "steam_gland": 1,
      "monk_mallet": 1
    }
  },
  {
    "id": "drake_quill_pin",
    "icon": "pilgrims_ring",
    "type": "accessory",
    "price": 4800,
    "stats": {
      "agi": 10,
      "str": 8
    },
    "unlock": {
      "drake_quill": 3,
      "sackcloth": 2
    }
  },
  {
    "id": "penitent_slab",
    "icon": "bone_charm",
    "type": "accessory",
    "price": 6100,
    "mods": {
      "res.cut": 12,
      "res.stab": 12,
      "res.bash": 12
    },
    "unlock": {
      "carved_slab": 1,
      "violet_core": 1
    }
  },
  {
    "id": "s1e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 178,
    "atk": 15,
    "element": "cut",
    "unlock": {
      "thornling_brute_hide": 2,
      "mushroom_shaman_relic": 1
    }
  },
  {
    "id": "s1e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 182,
    "atk": 17,
    "element": "cut",
    "unlock": {
      "fen_leech_hide": 2,
      "briar_wolf_relic": 1
    }
  },
  {
    "id": "s1e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 180,
    "atk": 16,
    "matk": 2,
    "element": "bash",
    "unlock": {
      "rot_stag_hide": 2,
      "peat_golem_relic": 1
    }
  },
  {
    "id": "s1e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 170,
    "atk": 9,
    "matk": 15,
    "element": "bash",
    "unlock": {
      "mushroom_shaman_hide": 2,
      "gloom_heron_relic": 1
    }
  },
  {
    "id": "s1e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 175,
    "atk": 12,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "briar_wolf_hide": 2,
      "root_strangler_relic": 1
    }
  },
  {
    "id": "s1e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 175,
    "atk": 12,
    "element": "cut",
    "unlock": {
      "peat_golem_hide": 2,
      "marsh_ogre_relic": 1
    }
  },
  {
    "id": "s1e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 180,
    "atk": 16,
    "element": "cut",
    "unlock": {
      "gloom_heron_hide": 2,
      "willow_wight_relic": 1
    }
  },
  {
    "id": "s1e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 182,
    "atk": 17,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "root_strangler_hide": 2,
      "thornling_brute_relic": 1
    }
  },
  {
    "id": "s1e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 153,
    "def": 11,
    "mdef": 4,
    "unlock": {
      "marsh_ogre_hide": 2,
      "fen_leech_relic": 1
    }
  },
  {
    "id": "s1e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 153,
    "def": 9,
    "mdef": 6,
    "unlock": {
      "willow_wight_hide": 2,
      "rot_stag_relic": 1
    }
  },
  {
    "id": "s1e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 153,
    "def": 5,
    "mdef": 10,
    "unlock": {
      "thornling_brute_hide": 2,
      "mushroom_shaman_relic": 1
    }
  },
  {
    "id": "s2e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 401,
    "atk": 26,
    "element": "cut",
    "unlock": {
      "drowned_sexton_hide": 2,
      "bell_jelly_relic": 1
    }
  },
  {
    "id": "s2e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 408,
    "atk": 29,
    "element": "cut",
    "unlock": {
      "coral_crab_hide": 2,
      "tide_gargoyle_relic": 1
    }
  },
  {
    "id": "s2e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 403,
    "atk": 27,
    "matk": 5,
    "element": "bash",
    "unlock": {
      "kelp_hangman_hide": 2,
      "sunken_squire_relic": 1
    }
  },
  {
    "id": "s2e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 384,
    "atk": 15,
    "matk": 26,
    "element": "bash",
    "unlock": {
      "bell_jelly_hide": 2,
      "abyss_angler_relic": 1
    }
  },
  {
    "id": "s2e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 396,
    "atk": 22,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "tide_gargoyle_hide": 2,
      "silt_siren_relic": 1
    }
  },
  {
    "id": "s2e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 394,
    "atk": 21,
    "element": "cut",
    "unlock": {
      "sunken_squire_hide": 2,
      "anchor_brute_relic": 1
    }
  },
  {
    "id": "s2e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 406,
    "atk": 29,
    "element": "cut",
    "unlock": {
      "abyss_angler_hide": 2,
      "crypt_octopus_relic": 1
    }
  },
  {
    "id": "s2e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 410,
    "atk": 30,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "silt_siren_hide": 2,
      "drowned_sexton_relic": 1
    }
  },
  {
    "id": "s2e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 345,
    "def": 18,
    "mdef": 7,
    "unlock": {
      "anchor_brute_hide": 2,
      "coral_crab_relic": 1
    }
  },
  {
    "id": "s2e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 345,
    "def": 13,
    "mdef": 10,
    "unlock": {
      "crypt_octopus_hide": 2,
      "kelp_hangman_relic": 1
    }
  },
  {
    "id": "s2e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 345,
    "def": 9,
    "mdef": 16,
    "unlock": {
      "drowned_sexton_hide": 2,
      "bell_jelly_relic": 1
    }
  },
  {
    "id": "s3e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 904,
    "atk": 45,
    "element": "cut",
    "unlock": {
      "salt_golem_hide": 2,
      "crystal_scorpion_relic": 1
    }
  },
  {
    "id": "s3e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 918,
    "atk": 52,
    "element": "cut",
    "unlock": {
      "bone_vulture_hide": 2,
      "marrow_drake_relic": 1
    }
  },
  {
    "id": "s3e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 908,
    "atk": 48,
    "matk": 9,
    "element": "bash",
    "unlock": {
      "ossuary_abbot_hide": 2,
      "salt_widow_relic": 1
    }
  },
  {
    "id": "s3e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 864,
    "atk": 26,
    "matk": 45,
    "element": "bash",
    "unlock": {
      "crystal_scorpion_hide": 2,
      "reliquary_knight_relic": 1
    }
  },
  {
    "id": "s3e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 891,
    "atk": 39,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "marrow_drake_hide": 2,
      "skull_totem_relic": 1
    }
  },
  {
    "id": "s3e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 886,
    "atk": 37,
    "element": "cut",
    "unlock": {
      "salt_widow_hide": 2,
      "brine_lich_relic": 1
    }
  },
  {
    "id": "s3e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 915,
    "atk": 51,
    "element": "cut",
    "unlock": {
      "reliquary_knight_hide": 2,
      "femur_giant_relic": 1
    }
  },
  {
    "id": "s3e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 921,
    "atk": 55,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "skull_totem_hide": 2,
      "salt_golem_relic": 1
    }
  },
  {
    "id": "s3e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 775,
    "def": 30,
    "mdef": 12,
    "unlock": {
      "brine_lich_hide": 2,
      "bone_vulture_relic": 1
    }
  },
  {
    "id": "s3e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 775,
    "def": 23,
    "mdef": 17,
    "unlock": {
      "femur_giant_hide": 2,
      "ossuary_abbot_relic": 1
    }
  },
  {
    "id": "s3e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 775,
    "def": 15,
    "mdef": 28,
    "unlock": {
      "salt_golem_hide": 2,
      "crystal_scorpion_relic": 1
    }
  },
  {
    "id": "s4e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 2033,
    "atk": 81,
    "element": "cut",
    "unlock": {
      "tallow_ogre_hide": 2,
      "anvil_beetle_relic": 1
    }
  },
  {
    "id": "s4e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 2064,
    "atk": 93,
    "element": "cut",
    "unlock": {
      "kiln_toad_hide": 2,
      "wax_effigy_relic": 1
    }
  },
  {
    "id": "s4e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 2043,
    "atk": 85,
    "matk": 16,
    "element": "bash",
    "unlock": {
      "candle_knight_hide": 2,
      "cinder_wyrm_relic": 1
    }
  },
  {
    "id": "s4e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 1941,
    "atk": 44,
    "matk": 81,
    "element": "bash",
    "unlock": {
      "anvil_beetle_hide": 2,
      "foundry_golem_relic": 1
    }
  },
  {
    "id": "s4e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 2003,
    "atk": 68,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "wax_effigy_hide": 2,
      "wick_witch_relic": 1
    }
  },
  {
    "id": "s4e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 1992,
    "atk": 65,
    "element": "cut",
    "unlock": {
      "cinder_wyrm_hide": 2,
      "smelter_brute_relic": 1
    }
  },
  {
    "id": "s4e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 2057,
    "atk": 90,
    "element": "cut",
    "unlock": {
      "foundry_golem_hide": 2,
      "ingot_mimic_relic": 1
    }
  },
  {
    "id": "s4e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 2074,
    "atk": 98,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "wick_witch_hide": 2,
      "tallow_ogre_relic": 1
    }
  },
  {
    "id": "s4e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 1742,
    "def": 52,
    "mdef": 21,
    "unlock": {
      "smelter_brute_hide": 2,
      "kiln_toad_relic": 1
    }
  },
  {
    "id": "s4e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 1742,
    "def": 40,
    "mdef": 30,
    "unlock": {
      "ingot_mimic_hide": 2,
      "candle_knight_relic": 1
    }
  },
  {
    "id": "s4e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 1742,
    "def": 24,
    "mdef": 49,
    "unlock": {
      "tallow_ogre_hide": 2,
      "anvil_beetle_relic": 1
    }
  },
  {
    "id": "s5e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 4575,
    "atk": 143,
    "element": "cut",
    "unlock": {
      "chime_knight_hide": 2,
      "rust_raven_relic": 1
    }
  },
  {
    "id": "s5e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 4643,
    "atk": 165,
    "element": "cut",
    "unlock": {
      "gargoyle_cantor_hide": 2,
      "organ_golem_relic": 1
    }
  },
  {
    "id": "s5e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 4597,
    "atk": 150,
    "matk": 28,
    "element": "bash",
    "unlock": {
      "bellhead_brute_hide": 2,
      "censer_monk_relic": 1
    }
  },
  {
    "id": "s5e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 4369,
    "atk": 78,
    "matk": 143,
    "element": "bash",
    "unlock": {
      "rust_raven_hide": 2,
      "choir_automaton_relic": 1
    }
  },
  {
    "id": "s5e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 4507,
    "atk": 122,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "organ_golem_hide": 2,
      "tuning_fork_imp_relic": 1
    }
  },
  {
    "id": "s5e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 4483,
    "atk": 115,
    "element": "cut",
    "unlock": {
      "censer_monk_hide": 2,
      "requiem_knight_relic": 1
    }
  },
  {
    "id": "s5e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 4629,
    "atk": 160,
    "element": "cut",
    "unlock": {
      "choir_automaton_hide": 2,
      "bronze_lion_relic": 1
    }
  },
  {
    "id": "s5e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 4666,
    "atk": 172,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "tuning_fork_imp_hide": 2,
      "chime_knight_relic": 1
    }
  },
  {
    "id": "s5e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 3922,
    "def": 90,
    "mdef": 34,
    "unlock": {
      "requiem_knight_hide": 2,
      "gargoyle_cantor_relic": 1
    }
  },
  {
    "id": "s5e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 3922,
    "def": 70,
    "mdef": 52,
    "unlock": {
      "bronze_lion_hide": 2,
      "bellhead_brute_relic": 1
    }
  },
  {
    "id": "s5e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 3922,
    "def": 41,
    "mdef": 83,
    "unlock": {
      "chime_knight_hide": 2,
      "rust_raven_relic": 1
    }
  },
  {
    "id": "s6e_sword",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "sword",
    "price": 10294,
    "atk": 253,
    "element": "cut",
    "unlock": {
      "fallen_paladin_hide": 2,
      "ashen_seraph_relic": 1
    }
  },
  {
    "id": "s6e_axe",
    "icon": "rusted_blade",
    "type": "weapon",
    "weapon": "axe",
    "price": 10448,
    "atk": 290,
    "element": "cut",
    "unlock": {
      "halo_serpent_hide": 2,
      "void_pilgrim_relic": 1
    }
  },
  {
    "id": "s6e_mace",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "mace",
    "price": 10344,
    "atk": 266,
    "matk": 50,
    "element": "bash",
    "unlock": {
      "throne_watcher_hide": 2,
      "marble_lion_relic": 1
    }
  },
  {
    "id": "s6e_staff",
    "icon": "salt_crusted_maul",
    "type": "weapon",
    "weapon": "staff",
    "price": 9829,
    "atk": 139,
    "matk": 253,
    "element": "bash",
    "unlock": {
      "ashen_seraph_hide": 2,
      "lightless_angel_relic": 1
    }
  },
  {
    "id": "s6e_bow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "bow",
    "price": 10139,
    "atk": 215,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "void_pilgrim_hide": 2,
      "chalice_golem_relic": 1
    }
  },
  {
    "id": "s6e_whip",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "whip",
    "price": 10088,
    "atk": 203,
    "element": "cut",
    "unlock": {
      "marble_lion_hide": 2,
      "eclipse_knight_relic": 1
    }
  },
  {
    "id": "s6e_katana",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "katana",
    "price": 10416,
    "atk": 283,
    "element": "cut",
    "unlock": {
      "lightless_angel_hide": 2,
      "archon_husk_relic": 1
    }
  },
  {
    "id": "s6e_crossbow",
    "icon": "saltsteel_blade",
    "type": "weapon",
    "weapon": "crossbow",
    "price": 10499,
    "atk": 304,
    "element": "stab",
    "ranged": true,
    "unlock": {
      "chalice_golem_hide": 2,
      "fallen_paladin_relic": 1
    }
  },
  {
    "id": "s6e_heavy",
    "icon": "reliquary_mail",
    "type": "armor",
    "armor": "heavy",
    "price": 8823,
    "def": 155,
    "mdef": 60,
    "unlock": {
      "eclipse_knight_hide": 2,
      "halo_serpent_relic": 1
    }
  },
  {
    "id": "s6e_light",
    "icon": "chain_shirt",
    "type": "armor",
    "armor": "light",
    "price": 8823,
    "def": 118,
    "mdef": 89,
    "unlock": {
      "archon_husk_hide": 2,
      "throne_watcher_relic": 1
    }
  },
  {
    "id": "s6e_robe",
    "icon": "ossuary_plate",
    "type": "armor",
    "armor": "robe",
    "price": 8823,
    "def": 71,
    "mdef": 143,
    "unlock": {
      "fallen_paladin_hide": 2,
      "ashen_seraph_relic": 1
    }
  }
]
`,"../content/items/materials.json":`[
  {
    "id": "rat_tail",
    "type": "material",
    "price": 8
  },
  {
    "id": "wax_nub",
    "type": "material",
    "price": 24
  },
  {
    "id": "hound_pelt",
    "type": "material",
    "price": 8
  },
  {
    "id": "hound_fang",
    "type": "material",
    "price": 24
  },
  {
    "id": "novice_cord",
    "type": "material",
    "price": 8
  },
  {
    "id": "ash_bell",
    "type": "material",
    "price": 24
  },
  {
    "id": "wisp_glass",
    "type": "material",
    "price": 8
  },
  {
    "id": "cold_ember",
    "type": "material",
    "price": 24
  },
  {
    "id": "brittle_bone",
    "type": "material",
    "price": 8
  },
  {
    "id": "bramble_shaft",
    "type": "material",
    "price": 24
  },
  {
    "id": "crone_moss",
    "type": "material",
    "price": 8
  },
  {
    "id": "witch_vial",
    "type": "material",
    "price": 24
  },
  {
    "id": "mosshelm_crest",
    "type": "material",
    "price": 96
  },
  {
    "id": "coral_antler",
    "type": "material",
    "price": 64
  },
  {
    "id": "thornback_spine",
    "type": "material",
    "price": 96
  },
  {
    "id": "thorn_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "reed_heart",
    "type": "material",
    "price": 240
  },
  {
    "id": "moss_herb",
    "type": "material",
    "price": 10
  },
  {
    "id": "bitter_root",
    "type": "material",
    "price": 20
  },
  {
    "id": "green_slate",
    "type": "material",
    "price": 10
  },
  {
    "id": "candle_stub",
    "type": "material",
    "price": 20
  },
  {
    "id": "root_wood",
    "type": "material",
    "price": 10
  },
  {
    "id": "amber_sap",
    "type": "material",
    "price": 20
  },
  {
    "id": "bilge_tail",
    "type": "material",
    "price": 16
  },
  {
    "id": "pearl_grit",
    "type": "material",
    "price": 49
  },
  {
    "id": "hexer_salt",
    "type": "material",
    "price": 16
  },
  {
    "id": "tide_glass",
    "type": "material",
    "price": 49
  },
  {
    "id": "rusted_link",
    "type": "material",
    "price": 16
  },
  {
    "id": "warden_key",
    "type": "material",
    "price": 49
  },
  {
    "id": "crawler_leg",
    "type": "material",
    "price": 16
  },
  {
    "id": "crawler_eye",
    "type": "material",
    "price": 49
  },
  {
    "id": "drowned_glass",
    "type": "material",
    "price": 16
  },
  {
    "id": "still_flame",
    "type": "material",
    "price": 49
  },
  {
    "id": "acolyte_beads",
    "type": "material",
    "price": 16
  },
  {
    "id": "tidal_censer",
    "type": "material",
    "price": 49
  },
  {
    "id": "tide_helm",
    "type": "material",
    "price": 197
  },
  {
    "id": "brine_iron",
    "type": "material",
    "price": 131
  },
  {
    "id": "crone_tear",
    "type": "material",
    "price": 197
  },
  {
    "id": "weeping_veil",
    "type": "material",
    "price": 131
  },
  {
    "id": "bishop_mitre",
    "type": "material",
    "price": 492
  },
  {
    "id": "nave_kelp",
    "type": "material",
    "price": 20
  },
  {
    "id": "bell_lily",
    "type": "material",
    "price": 41
  },
  {
    "id": "tide_stone",
    "type": "material",
    "price": 20
  },
  {
    "id": "brine_crystal",
    "type": "material",
    "price": 41
  },
  {
    "id": "pew_oak",
    "type": "material",
    "price": 20
  },
  {
    "id": "drift_resin",
    "type": "material",
    "price": 41
  },
  {
    "id": "salt_shard",
    "type": "material",
    "price": 34
  },
  {
    "id": "sentinel_core",
    "type": "material",
    "price": 101
  },
  {
    "id": "bone_leg",
    "type": "material",
    "price": 34
  },
  {
    "id": "skull_lamp",
    "type": "material",
    "price": 101
  },
  {
    "id": "marrow_wax",
    "type": "material",
    "price": 34
  },
  {
    "id": "bone_rosary",
    "type": "material",
    "price": 101
  },
  {
    "id": "salt_bone",
    "type": "material",
    "price": 34
  },
  {
    "id": "white_fletch",
    "type": "material",
    "price": 101
  },
  {
    "id": "salt_pelt",
    "type": "material",
    "price": 34
  },
  {
    "id": "grave_fang",
    "type": "material",
    "price": 101
  },
  {
    "id": "hex_salt",
    "type": "material",
    "price": 34
  },
  {
    "id": "salt_eye",
    "type": "material",
    "price": 101
  },
  {
    "id": "salted_plume",
    "type": "material",
    "price": 403
  },
  {
    "id": "knight_salt",
    "type": "material",
    "price": 269
  },
  {
    "id": "gaoler_ring",
    "type": "material",
    "price": 403
  },
  {
    "id": "iron_tongue",
    "type": "material",
    "price": 269
  },
  {
    "id": "abbess_veil",
    "type": "material",
    "price": 1009
  },
  {
    "id": "salt_bloom",
    "type": "material",
    "price": 40
  },
  {
    "id": "bone_moss",
    "type": "material",
    "price": 84
  },
  {
    "id": "rock_salt",
    "type": "material",
    "price": 40
  },
  {
    "id": "marrow_ore",
    "type": "material",
    "price": 84
  },
  {
    "id": "petrified_wood",
    "type": "material",
    "price": 40
  },
  {
    "id": "white_resin",
    "type": "material",
    "price": 84
  },
  {
    "id": "tallow_tail",
    "type": "material",
    "price": 69
  },
  {
    "id": "melted_bell",
    "type": "material",
    "price": 207
  },
  {
    "id": "wick_cord",
    "type": "material",
    "price": 69
  },
  {
    "id": "ash_mask",
    "type": "material",
    "price": 207
  },
  {
    "id": "furnace_glass",
    "type": "material",
    "price": 69
  },
  {
    "id": "living_flame",
    "type": "material",
    "price": 207
  },
  {
    "id": "hot_link",
    "type": "material",
    "price": 69
  },
  {
    "id": "foundry_key",
    "type": "material",
    "price": 207
  },
  {
    "id": "tallow_lump",
    "type": "material",
    "price": 69
  },
  {
    "id": "crone_ladle",
    "type": "material",
    "price": 207
  },
  {
    "id": "wax_plate",
    "type": "material",
    "price": 69
  },
  {
    "id": "sentinel_wick",
    "type": "material",
    "price": 207
  },
  {
    "id": "spinner_silk",
    "type": "material",
    "price": 827
  },
  {
    "id": "spinner_fang",
    "type": "material",
    "price": 551
  },
  {
    "id": "abbot_candle",
    "type": "material",
    "price": 827
  },
  {
    "id": "tallow_crown",
    "type": "material",
    "price": 551
  },
  {
    "id": "engine_heart",
    "type": "material",
    "price": 2068
  },
  {
    "id": "ash_lily",
    "type": "material",
    "price": 83
  },
  {
    "id": "ember_seed",
    "type": "material",
    "price": 172
  },
  {
    "id": "slag_iron",
    "type": "material",
    "price": 83
  },
  {
    "id": "tallow_vein",
    "type": "material",
    "price": 172
  },
  {
    "id": "charred_beam",
    "type": "material",
    "price": 83
  },
  {
    "id": "wick_reed",
    "type": "material",
    "price": 172
  },
  {
    "id": "rust_plate",
    "type": "material",
    "price": 141
  },
  {
    "id": "choir_plume",
    "type": "material",
    "price": 424
  },
  {
    "id": "bell_bone",
    "type": "material",
    "price": 141
  },
  {
    "id": "iron_fletch",
    "type": "material",
    "price": 424
  },
  {
    "id": "rust_dust",
    "type": "material",
    "price": 141
  },
  {
    "id": "hex_bell",
    "type": "material",
    "price": 424
  },
  {
    "id": "iron_pelt",
    "type": "material",
    "price": 141
  },
  {
    "id": "iron_fang",
    "type": "material",
    "price": 424
  },
  {
    "id": "pipe_leg",
    "type": "material",
    "price": 141
  },
  {
    "id": "choir_eye",
    "type": "material",
    "price": 424
  },
  {
    "id": "cantor_beads",
    "type": "material",
    "price": 141
  },
  {
    "id": "hymnal_page",
    "type": "material",
    "price": 424
  },
  {
    "id": "great_clapper",
    "type": "material",
    "price": 1695
  },
  {
    "id": "bell_bronze",
    "type": "material",
    "price": 1130
  },
  {
    "id": "requiem_lamp",
    "type": "material",
    "price": 1695
  },
  {
    "id": "grave_wick",
    "type": "material",
    "price": 1130
  },
  {
    "id": "choir_baton",
    "type": "material",
    "price": 4239
  },
  {
    "id": "rust_thistle",
    "type": "material",
    "price": 170
  },
  {
    "id": "bell_moss",
    "type": "material",
    "price": 353
  },
  {
    "id": "bellmetal_ore",
    "type": "material",
    "price": 170
  },
  {
    "id": "red_iron",
    "type": "material",
    "price": 353
  },
  {
    "id": "organ_pine",
    "type": "material",
    "price": 170
  },
  {
    "id": "iron_bark",
    "type": "material",
    "price": 353
  },
  {
    "id": "halo_link",
    "type": "material",
    "price": 290
  },
  {
    "id": "warden_halo",
    "type": "material",
    "price": 869
  },
  {
    "id": "starved_hair",
    "type": "material",
    "price": 290
  },
  {
    "id": "void_vial",
    "type": "material",
    "price": 869
  },
  {
    "id": "pilgrim_ash",
    "type": "material",
    "price": 290
  },
  {
    "id": "broken_halo",
    "type": "material",
    "price": 869
  },
  {
    "id": "husk_shell",
    "type": "material",
    "price": 290
  },
  {
    "id": "seraph_feather",
    "type": "material",
    "price": 869
  },
  {
    "id": "eater_tooth",
    "type": "material",
    "price": 290
  },
  {
    "id": "light_gland",
    "type": "material",
    "price": 869
  },
  {
    "id": "fallen_glass",
    "type": "material",
    "price": 290
  },
  {
    "id": "pure_light",
    "type": "material",
    "price": 869
  },
  {
    "id": "unborn_reed",
    "type": "material",
    "price": 3476
  },
  {
    "id": "violet_seed",
    "type": "material",
    "price": 2317
  },
  {
    "id": "censer_gear",
    "type": "material",
    "price": 3476
  },
  {
    "id": "halo_piston",
    "type": "material",
    "price": 2317
  },
  {
    "id": "saint_halo",
    "type": "material",
    "price": 8689
  },
  {
    "id": "halo_petal",
    "type": "material",
    "price": 348
  },
  {
    "id": "star_moss",
    "type": "material",
    "price": 724
  },
  {
    "id": "haloglass",
    "type": "material",
    "price": 348
  },
  {
    "id": "void_ore",
    "type": "material",
    "price": 724
  },
  {
    "id": "inverted_ash",
    "type": "material",
    "price": 348
  },
  {
    "id": "light_sap",
    "type": "material",
    "price": 724
  },
  {
    "id": "candle_rat_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "moss_hound_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "hooded_novice_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "lantern_wisp_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "bramble_archer_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "moss_crone_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "mosshelm_knight_rare",
    "type": "material",
    "price": 192
  },
  {
    "id": "thornback_hound_rare",
    "type": "material",
    "price": 192
  },
  {
    "id": "bilge_rat_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "brine_hexer_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "chain_warden_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "nave_crawler_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "drowned_wisp_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "tide_acolyte_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "tidewarden_rare",
    "type": "material",
    "price": 394
  },
  {
    "id": "weeping_crone_rare",
    "type": "material",
    "price": 394
  },
  {
    "id": "salt_sentinel_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "ossuary_crawler_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "marrow_acolyte_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "salt_archer_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "ossuary_hound_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "salt_hexer_rare",
    "type": "material",
    "price": 303
  },
  {
    "id": "salted_knight_rare",
    "type": "material",
    "price": 806
  },
  {
    "id": "the_gaoler_rare",
    "type": "material",
    "price": 806
  },
  {
    "id": "tallow_rat_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "wick_cultist_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "foundry_wisp_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "foundry_warden_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "tallow_crone_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "wax_sentinel_rare",
    "type": "material",
    "price": 621
  },
  {
    "id": "wax_spinner_rare",
    "type": "material",
    "price": 1654
  },
  {
    "id": "candle_abbot_rare",
    "type": "material",
    "price": 1654
  },
  {
    "id": "choir_knight_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "bell_archer_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "rust_hexer_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "iron_hound_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "choir_crawler_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "hollow_cantor_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "bell_colossus_rare",
    "type": "material",
    "price": 3390
  },
  {
    "id": "requiem_wraith_rare",
    "type": "material",
    "price": 3390
  },
  {
    "id": "haloed_warden_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "starved_crone_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "unhaloed_pilgrim_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "seraph_husk_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "halo_eater_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "fallen_light_rare",
    "type": "material",
    "price": 2607
  },
  {
    "id": "reed_unborn_rare",
    "type": "material",
    "price": 6952
  },
  {
    "id": "censer_engine_rare",
    "type": "material",
    "price": 6952
  },
  {
    "id": "toad_skin",
    "type": "material",
    "price": 8
  },
  {
    "id": "lantern_fly",
    "type": "material",
    "price": 24
  },
  {
    "id": "bog_toad_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "reed_token",
    "type": "material",
    "price": 8
  },
  {
    "id": "fen_censer",
    "type": "material",
    "price": 24
  },
  {
    "id": "fen_cultist_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "mire_root",
    "type": "material",
    "price": 8
  },
  {
    "id": "witch_knot",
    "type": "material",
    "price": 24
  },
  {
    "id": "mire_witch_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "lichen_gear",
    "type": "material",
    "price": 8
  },
  {
    "id": "moss_spring",
    "type": "material",
    "price": 24
  },
  {
    "id": "lichen_engine_rare",
    "type": "material",
    "price": 72
  },
  {
    "id": "grave_tail",
    "type": "material",
    "price": 16
  },
  {
    "id": "coffin_nail",
    "type": "material",
    "price": 49
  },
  {
    "id": "grave_rat_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "eel_slime",
    "type": "material",
    "price": 16
  },
  {
    "id": "lamprey_ring",
    "type": "material",
    "price": 49
  },
  {
    "id": "crypt_eel_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "barnacle_crust",
    "type": "material",
    "price": 16
  },
  {
    "id": "sea_censer",
    "type": "material",
    "price": 49
  },
  {
    "id": "barnacle_monk_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "wraith_veil",
    "type": "material",
    "price": 16
  },
  {
    "id": "drowned_lamp",
    "type": "material",
    "price": 49
  },
  {
    "id": "lantern_wraith_rare",
    "type": "material",
    "price": 147
  },
  {
    "id": "moth_dust",
    "type": "material",
    "price": 34
  },
  {
    "id": "bone_wing",
    "type": "material",
    "price": 103
  },
  {
    "id": "salt_moth_rare",
    "type": "material",
    "price": 309
  },
  {
    "id": "salt_crystal",
    "type": "material",
    "price": 34
  },
  {
    "id": "ghost_ember",
    "type": "material",
    "price": 103
  },
  {
    "id": "brine_skull_rare",
    "type": "material",
    "price": 309
  },
  {
    "id": "bone_shaft",
    "type": "material",
    "price": 34
  },
  {
    "id": "archer_ring",
    "type": "material",
    "price": 103
  },
  {
    "id": "bone_archer_rare",
    "type": "material",
    "price": 309
  },
  {
    "id": "carrion_plate",
    "type": "material",
    "price": 34
  },
  {
    "id": "black_pennant",
    "type": "material",
    "price": 103
  },
  {
    "id": "carrion_knight_rare",
    "type": "material",
    "price": 309
  },
  {
    "id": "slag_bead",
    "type": "material",
    "price": 69
  },
  {
    "id": "forge_tongs",
    "type": "material",
    "price": 208
  },
  {
    "id": "slag_imp_rare",
    "type": "material",
    "price": 624
  },
  {
    "id": "mimic_wax",
    "type": "material",
    "price": 69
  },
  {
    "id": "brass_candelabra",
    "type": "material",
    "price": 208
  },
  {
    "id": "drip_mimic_rare",
    "type": "material",
    "price": 624
  },
  {
    "id": "hollow_pelt",
    "type": "material",
    "price": 69
  },
  {
    "id": "wax_fang",
    "type": "material",
    "price": 208
  },
  {
    "id": "hollow_hound_rare",
    "type": "material",
    "price": 624
  },
  {
    "id": "bellows_leather",
    "type": "material",
    "price": 69
  },
  {
    "id": "spark_nozzle",
    "type": "material",
    "price": 208
  },
  {
    "id": "forge_bellows_rare",
    "type": "material",
    "price": 624
  },
  {
    "id": "bat_bell",
    "type": "material",
    "price": 141
  },
  {
    "id": "rust_membrane",
    "type": "material",
    "price": 424
  },
  {
    "id": "clapper_bat_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "cherub_scrap",
    "type": "material",
    "price": 141
  },
  {
    "id": "broken_trumpet",
    "type": "material",
    "price": 424
  },
  {
    "id": "rust_cherub_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "organ_pipe",
    "type": "material",
    "price": 141
  },
  {
    "id": "steam_gland",
    "type": "material",
    "price": 424
  },
  {
    "id": "organ_spider_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "bell_rope",
    "type": "material",
    "price": 141
  },
  {
    "id": "monk_mallet",
    "type": "material",
    "price": 424
  },
  {
    "id": "tolling_monk_rare",
    "type": "material",
    "price": 1272
  },
  {
    "id": "halo_mote",
    "type": "material",
    "price": 290
  },
  {
    "id": "weeping_lens",
    "type": "material",
    "price": 871
  },
  {
    "id": "halo_wisp_rare",
    "type": "material",
    "price": 2613
  },
  {
    "id": "marble_shard",
    "type": "material",
    "price": 290
  },
  {
    "id": "violet_core",
    "type": "material",
    "price": 871
  },
  {
    "id": "shattered_cherub_rare",
    "type": "material",
    "price": 2613
  },
  {
    "id": "drake_quill",
    "type": "material",
    "price": 290
  },
  {
    "id": "halo_horn",
    "type": "material",
    "price": 871
  },
  {
    "id": "feather_drake_rare",
    "type": "material",
    "price": 2613
  },
  {
    "id": "sackcloth",
    "type": "material",
    "price": 290
  },
  {
    "id": "carved_slab",
    "type": "material",
    "price": 871
  },
  {
    "id": "penitent_giant_rare",
    "type": "material",
    "price": 2613
  },
  {
    "id": "thornling_brute_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "thornling_brute_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "thornling_brute_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "fen_leech_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "fen_leech_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "fen_leech_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "rot_stag_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "rot_stag_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "rot_stag_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "mushroom_shaman_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "mushroom_shaman_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "mushroom_shaman_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "briar_wolf_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "briar_wolf_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "briar_wolf_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "peat_golem_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "peat_golem_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "peat_golem_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "gloom_heron_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "gloom_heron_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "gloom_heron_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "root_strangler_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "root_strangler_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "root_strangler_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "marsh_ogre_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "marsh_ogre_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "marsh_ogre_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "willow_wight_hide",
    "type": "material",
    "price": 32
  },
  {
    "id": "willow_wight_relic",
    "type": "material",
    "price": 80
  },
  {
    "id": "willow_wight_rare",
    "type": "material",
    "price": 160
  },
  {
    "id": "drowned_sexton_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "drowned_sexton_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "drowned_sexton_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "coral_crab_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "coral_crab_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "coral_crab_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "kelp_hangman_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "kelp_hangman_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "kelp_hangman_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "bell_jelly_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "bell_jelly_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "bell_jelly_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "tide_gargoyle_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "tide_gargoyle_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "tide_gargoyle_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "sunken_squire_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "sunken_squire_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "sunken_squire_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "abyss_angler_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "abyss_angler_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "abyss_angler_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "silt_siren_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "silt_siren_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "silt_siren_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "anchor_brute_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "anchor_brute_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "anchor_brute_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "crypt_octopus_hide",
    "type": "material",
    "price": 64
  },
  {
    "id": "crypt_octopus_relic",
    "type": "material",
    "price": 160
  },
  {
    "id": "crypt_octopus_rare",
    "type": "material",
    "price": 320
  },
  {
    "id": "salt_golem_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "salt_golem_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "salt_golem_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "bone_vulture_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "bone_vulture_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "bone_vulture_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "ossuary_abbot_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "ossuary_abbot_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "ossuary_abbot_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "crystal_scorpion_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "crystal_scorpion_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "crystal_scorpion_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "marrow_drake_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "marrow_drake_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "marrow_drake_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "salt_widow_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "salt_widow_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "salt_widow_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "reliquary_knight_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "reliquary_knight_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "reliquary_knight_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "skull_totem_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "skull_totem_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "skull_totem_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "brine_lich_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "brine_lich_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "brine_lich_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "femur_giant_hide",
    "type": "material",
    "price": 136
  },
  {
    "id": "femur_giant_relic",
    "type": "material",
    "price": 340
  },
  {
    "id": "femur_giant_rare",
    "type": "material",
    "price": 680
  },
  {
    "id": "tallow_ogre_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "tallow_ogre_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "tallow_ogre_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "kiln_toad_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "kiln_toad_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "kiln_toad_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "candle_knight_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "candle_knight_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "candle_knight_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "anvil_beetle_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "anvil_beetle_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "anvil_beetle_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "wax_effigy_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "wax_effigy_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "wax_effigy_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "cinder_wyrm_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "cinder_wyrm_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "cinder_wyrm_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "foundry_golem_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "foundry_golem_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "foundry_golem_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "wick_witch_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "wick_witch_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "wick_witch_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "smelter_brute_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "smelter_brute_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "smelter_brute_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "ingot_mimic_hide",
    "type": "material",
    "price": 276
  },
  {
    "id": "ingot_mimic_relic",
    "type": "material",
    "price": 690
  },
  {
    "id": "ingot_mimic_rare",
    "type": "material",
    "price": 1380
  },
  {
    "id": "chime_knight_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "chime_knight_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "chime_knight_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "gargoyle_cantor_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "gargoyle_cantor_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "gargoyle_cantor_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "bellhead_brute_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "bellhead_brute_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "bellhead_brute_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "rust_raven_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "rust_raven_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "rust_raven_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "organ_golem_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "organ_golem_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "organ_golem_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "censer_monk_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "censer_monk_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "censer_monk_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "choir_automaton_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "choir_automaton_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "choir_automaton_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "tuning_fork_imp_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "tuning_fork_imp_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "tuning_fork_imp_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "requiem_knight_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "requiem_knight_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "requiem_knight_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "bronze_lion_hide",
    "type": "material",
    "price": 564
  },
  {
    "id": "bronze_lion_relic",
    "type": "material",
    "price": 1410
  },
  {
    "id": "bronze_lion_rare",
    "type": "material",
    "price": 2820
  },
  {
    "id": "fallen_paladin_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "fallen_paladin_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "fallen_paladin_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "halo_serpent_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "halo_serpent_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "halo_serpent_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "throne_watcher_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "throne_watcher_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "throne_watcher_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "ashen_seraph_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "ashen_seraph_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "ashen_seraph_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "void_pilgrim_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "void_pilgrim_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "void_pilgrim_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "marble_lion_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "marble_lion_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "marble_lion_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "lightless_angel_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "lightless_angel_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "lightless_angel_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "chalice_golem_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "chalice_golem_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "chalice_golem_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "eclipse_knight_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "eclipse_knight_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "eclipse_knight_rare",
    "type": "material",
    "price": 5800
  },
  {
    "id": "archon_husk_hide",
    "type": "material",
    "price": 1160
  },
  {
    "id": "archon_husk_relic",
    "type": "material",
    "price": 2900
  },
  {
    "id": "archon_husk_rare",
    "type": "material",
    "price": 5800
  }
]
`,"../content/npcs.json":`[
  { "id": "maren", "portrait": "npc_maren", "color": "#9d8cb8" },
  { "id": "oswin", "color": "#f2a541", "portrait": "npc_oswin" },
  { "id": "hask", "color": "#8c3b2e", "portrait": "npc_hask" },
  { "id": "ilse", "color": "#5e7c78", "portrait": "npc_ilse" },
  { "id": "vael", "portrait": "npc_vael", "color": "#c8484a" },
  { "id": "nobody", "color": "#d8cdb4" }
]
`,"../content/quests.json":`[
  {
    "id": "q_rat_cull",
    "giver": "oswin",
    "requires": {
      "deepest": 1
    },
    "goal": {
      "kind": "hunt",
      "enemy": "candle_rat",
      "count": 5
    },
    "reward": {
      "gold": 120,
      "items": {
        "tonic": 3
      }
    }
  },
  {
    "id": "q_first_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 1
    },
    "goal": {
      "kind": "survey",
      "floor": 1,
      "pct": 80
    },
    "reward": {
      "gold": 150,
      "items": {
        "lantern_thread": 1
      }
    }
  },
  {
    "id": "q_cinder_heart",
    "giver": "hask",
    "requires": {
      "deepest": 2
    },
    "goal": {
      "kind": "deliver",
      "item": "candle_rat_rare",
      "count": 1
    },
    "reward": {
      "gold": 220,
      "exp": 120
    }
  },
  {
    "id": "q_mosshelm",
    "giver": "maren",
    "requires": {
      "deepest": 3
    },
    "goal": {
      "kind": "hunt",
      "enemy": "mosshelm_knight",
      "count": 1
    },
    "reward": {
      "gold": 400,
      "items": {
        "draught": 2
      }
    }
  },
  {
    "id": "q_satchel",
    "giver": "oswin",
    "requires": {
      "deepest": 4
    },
    "goal": {
      "kind": "flag",
      "flag": "q_satchel_found"
    },
    "reward": {
      "gold": 300,
      "items": {
        "phoenix_wax": 1
      }
    }
  },
  {
    "id": "q_fen_survey",
    "giver": "ilse",
    "requires": {
      "flags": [
        "s1_clear"
      ]
    },
    "goal": {
      "kind": "survey",
      "floor": 5,
      "pct": 75
    },
    "reward": {
      "gold": 400,
      "exp": 300
    }
  },
  {
    "id": "q_bilge",
    "giver": "oswin",
    "requires": {
      "deepest": 6
    },
    "goal": {
      "kind": "hunt",
      "enemy": "bilge_rat",
      "count": 6
    },
    "reward": {
      "gold": 500,
      "items": {
        "draught": 2
      }
    }
  },
  {
    "id": "q_crypt_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 8
    },
    "goal": {
      "kind": "survey",
      "floor": 8,
      "pct": 75
    },
    "reward": {
      "gold": 650,
      "items": {
        "ether": 2
      }
    }
  },
  {
    "id": "q_storm_heart",
    "giver": "hask",
    "requires": {
      "deepest": 7
    },
    "goal": {
      "kind": "deliver",
      "item": "bilge_rat_rare",
      "count": 2
    },
    "reward": {
      "gold": 900,
      "exp": 600
    }
  },
  {
    "id": "q_tidewarden",
    "giver": "maren",
    "requires": {
      "deepest": 8
    },
    "goal": {
      "kind": "hunt",
      "enemy": "tidewarden",
      "count": 1
    },
    "reward": {
      "gold": 1100,
      "items": {
        "elixir": 1
      }
    }
  },
  {
    "id": "q_drowned_bell",
    "giver": "vael",
    "requires": {
      "deepest": 9
    },
    "goal": {
      "kind": "flag",
      "flag": "q_drowned_bell_found"
    },
    "reward": {
      "gold": 1000,
      "items": {
        "ether_plus": 1
      }
    }
  },
  {
    "id": "q_ossuary_cull",
    "giver": "maren",
    "requires": {
      "deepest": 11
    },
    "goal": {
      "kind": "hunt",
      "enemy": "salt_sentinel",
      "count": 6
    },
    "reward": {
      "gold": 1300,
      "items": {
        "draught": 3
      }
    }
  },
  {
    "id": "q_ossuary_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 13
    },
    "goal": {
      "kind": "survey",
      "floor": 13,
      "pct": 75
    },
    "reward": {
      "gold": 1600,
      "items": {
        "ether_plus": 1
      }
    }
  },
  {
    "id": "q_marrow_wax",
    "giver": "hask",
    "requires": {
      "deepest": 12
    },
    "goal": {
      "kind": "deliver",
      "item": "marrow_acolyte_rare",
      "count": 2
    },
    "reward": {
      "gold": 2000,
      "exp": 1800
    }
  },
  {
    "id": "q_gaoler",
    "giver": "maren",
    "requires": {
      "deepest": 14
    },
    "goal": {
      "kind": "hunt",
      "enemy": "the_gaoler",
      "count": 1
    },
    "reward": {
      "gold": 2400,
      "items": {
        "elixir": 1
      }
    }
  },
  {
    "id": "q_salt_letters",
    "giver": "ilse",
    "requires": {
      "deepest": 14
    },
    "goal": {
      "kind": "flag",
      "flag": "q_salt_letters_found"
    },
    "reward": {
      "gold": 2200,
      "items": {
        "phoenix_wax": 2
      }
    }
  },
  {
    "id": "q_tallow_cull",
    "giver": "oswin",
    "requires": {
      "deepest": 16
    },
    "goal": {
      "kind": "hunt",
      "enemy": "tallow_rat",
      "count": 8
    },
    "reward": {
      "gold": 2600,
      "items": {
        "draught": 3
      }
    }
  },
  {
    "id": "q_foundry_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 18
    },
    "goal": {
      "kind": "survey",
      "floor": 18,
      "pct": 75
    },
    "reward": {
      "gold": 3000,
      "items": {
        "ether_plus": 2
      }
    }
  },
  {
    "id": "q_wick_venom",
    "giver": "hask",
    "requires": {
      "deepest": 17
    },
    "goal": {
      "kind": "deliver",
      "item": "wick_cultist_rare",
      "count": 2
    },
    "reward": {
      "gold": 3600,
      "exp": 4000
    }
  },
  {
    "id": "q_wax_spinner",
    "giver": "maren",
    "requires": {
      "deepest": 18
    },
    "goal": {
      "kind": "hunt",
      "enemy": "wax_spinner",
      "count": 1
    },
    "reward": {
      "gold": 4200,
      "items": {
        "elixir": 2
      }
    }
  },
  {
    "id": "q_wick_journal",
    "giver": "vael",
    "requires": {
      "deepest": 19
    },
    "goal": {
      "kind": "flag",
      "flag": "q_wick_journal_found"
    },
    "reward": {
      "gold": 4000,
      "items": {
        "phoenix_wax": 2
      }
    }
  },
  {
    "id": "q_iron_hounds",
    "giver": "maren",
    "requires": {
      "deepest": 21
    },
    "goal": {
      "kind": "hunt",
      "enemy": "iron_hound",
      "count": 8
    },
    "reward": {
      "gold": 4800,
      "items": {
        "draught": 4
      }
    }
  },
  {
    "id": "q_choir_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 23
    },
    "goal": {
      "kind": "survey",
      "floor": 23,
      "pct": 75
    },
    "reward": {
      "gold": 5400,
      "items": {
        "ether_plus": 2
      }
    }
  },
  {
    "id": "q_rime_hymn",
    "giver": "hask",
    "requires": {
      "deepest": 22
    },
    "goal": {
      "kind": "deliver",
      "item": "rust_hexer_rare",
      "count": 2
    },
    "reward": {
      "gold": 6200,
      "exp": 8000
    }
  },
  {
    "id": "q_bell_colossus",
    "giver": "maren",
    "requires": {
      "deepest": 23
    },
    "goal": {
      "kind": "hunt",
      "enemy": "bell_colossus",
      "count": 1
    },
    "reward": {
      "gold": 7000,
      "items": {
        "elixir": 2
      }
    }
  },
  {
    "id": "q_silent_bell",
    "giver": "vael",
    "requires": {
      "deepest": 24
    },
    "goal": {
      "kind": "flag",
      "flag": "q_silent_bell_found"
    },
    "reward": {
      "gold": 6800,
      "items": {
        "phoenix_wax": 3
      }
    }
  },
  {
    "id": "q_halo_eaters",
    "giver": "maren",
    "requires": {
      "deepest": 26
    },
    "goal": {
      "kind": "hunt",
      "enemy": "halo_eater",
      "count": 8
    },
    "reward": {
      "gold": 8000,
      "items": {
        "elixir": 2
      }
    }
  },
  {
    "id": "q_sanctum_survey",
    "giver": "ilse",
    "requires": {
      "deepest": 28
    },
    "goal": {
      "kind": "survey",
      "floor": 28,
      "pct": 75
    },
    "reward": {
      "gold": 9000,
      "items": {
        "ether_plus": 3
      }
    }
  },
  {
    "id": "q_quick_heart",
    "giver": "hask",
    "requires": {
      "deepest": 27
    },
    "goal": {
      "kind": "deliver",
      "item": "seraph_husk_rare",
      "count": 2
    },
    "reward": {
      "gold": 10000,
      "exp": 16000
    }
  },
  {
    "id": "q_censer_engine",
    "giver": "maren",
    "requires": {
      "deepest": 28
    },
    "goal": {
      "kind": "hunt",
      "enemy": "censer_engine",
      "count": 1
    },
    "reward": {
      "gold": 12000,
      "items": {
        "elixir": 3
      }
    }
  },
  {
    "id": "q_last_pilgrim",
    "giver": "vael",
    "requires": {
      "deepest": 29
    },
    "goal": {
      "kind": "flag",
      "flag": "q_last_pilgrim_found"
    },
    "reward": {
      "gold": 11000,
      "items": {
        "phoenix_wax": 3
      }
    }
  }
]
`,"../content/scenes/00-readme.scene":`# Scene script format
#
#   == scene_id            starts a scene (lowercase, digits, _)
#   maren: Some line.      an NPC speaks (id from npcs.json; name comes from text/npcs.json)
#   Plain text.            narration
#   [label]                a jump target
#   ? Choice text -> label consecutive ? lines form one menu; "-> END" ends the scene
#   # comment              ignored
#
# Commands (start with !):
#   !bg town|guild|inn|shop|labyrinth|<backdrop name>   set the backdrop
#   !show maren / !hide     show or hide an NPC portrait
#   !flag name / !unflag name
#   !if flag -> label / !ifnot flag -> label
#   !ifitem item_id [count] -> label / !ifgold amount -> label
#   !goto label / !end
#   !give item_id [count] / !take item_id [count] / !gold +/-amount
#   !heal [pct] / !tp [pct] / !damage [pct]      whole living party
#   !exp amount
#   !battle enemy_id enemy_id ... [then scene_id]  fight after the scene closes
#   !town                   return to town
#   !boss                   start this floor's boss fight (used by boss intro scenes)
#   !ending                 roll the ending
#
# Scenes are triggered from content/triggers.json, floor legends (event / boss lines),
# or other scenes. Any line marked DRAFT is placeholder text waiting for a rewrite.
`,"../content/scenes/events.scene":`# Labyrinth events. Each fires once per floor cell unless the floor legend says "repeat".

== ev_abandoned_pack
A pack lies against the wall, its strap torn. Whoever carried it left in a hurry.
? Search it. -> search
? Leave it. -> END
[search]
Inside: bandages, a candle stub, and a folded map of nowhere you recognise.
!give tonic 2

== ev_candle_shrine
A small shrine of candles burns in an alcove. A bowl before it holds a few old coins.
? Leave an offering (50 gold). -> offer
? Take the coins. -> steal
? Move on. -> END
[offer]
!ifgold 50 -> pay
You don't have enough to spare.
!end
[pay]
!gold -50
The candles flare warm and steady. The party feels rested.
!heal 100
!tp 30
!end
[steal]
!gold 30
As you pocket the coins, every candle goes out at once. Something in the dark exhales.
!battle candle_rat candle_rat candle_rat

== ev_strange_fruit
A pale fruit hangs from a root in the ceiling, glistening.
? Eat it. -> eat
? Leave it. -> END
[eat]
!if ate_fruit_once -> second
It tastes of honey and iron. Strength floods the party.
!flag ate_fruit_once
!heal 100
!exp 120
!end
[second]
It tastes of rot. Someone is sick in the corner.
!damage 20

== ev_wounded_explorer
An explorer from another guild sits against the wall, binding a leg wound.
nobody: Don't mind me. I'll limp home eventually.
? Give a Fen Tonic. -> give
? Wish them luck. -> END
[give]
!ifitem tonic -> has
You have nothing to give.
!end
[has]
!take tonic 1
nobody: Kind of you. Here, I won't need this.
!give lantern_thread 1
!give ether 1

== ev_reed_whispers
The reeds here lean toward you. A whisper rises from their roots: "...stay, stay, stay..."
? Cut through the reeds. -> cut
? Back away. -> END
[cut]
The reeds part. Something in the mud bites back.
!damage 10
Beneath the reeds, a glint.
!give witch_vial 1

== ev_flooded_font
A baptismal font, overflowing. The water is warm and faintly glowing.
? Drink. -> drink
? Wash the party's wounds. -> wash
? Leave it. -> END
[drink]
!tp 100
The water tastes of salt and light. TP restored.
!end
[wash]
!heal 60
The warmth closes small wounds.

== ev_bell_rope
A rope hangs from the darkness above, frayed but sturdy.
? Pull it. -> pull
? Leave it alone. -> END
[pull]
A bell rings somewhere far away. Then, closer, something answers.
!battle chain_warden chain_warden

== ev_drowned_pilgrim
A pilgrim's body floats face-down, perfectly preserved. A pouch is tied to the belt.
? Take the pouch. -> take
? Say a prayer and go. -> pray
[take]
!gold 200
The water around the body ripples as you turn away.
!end
[pray]
A cold calm settles over the party.
!heal 40

== ev_glowing_pool
A pool of liquid light fills a hollow in the floor.
? Touch it. -> touch
? Leave it. -> END
[touch]
!if touched_pool -> again
Warmth runs up the arm and through the whole party.
!flag touched_pool
!heal 100
!tp 100
!end
[again]
The light shrinks away from your hand. It remembers you.

== ev_salt_pillar
A pillar of salt in the shape of a kneeling knight. One hand is outstretched, palm up.
? Place a gift in its hand (Fen Tonic). -> gift
? Break the hand off. -> break
? Leave. -> END
[gift]
!ifitem tonic -> has
You have nothing to give.
!end
[has]
!take tonic 1
The salt cracks. Inside the hand, a ring.
!give marrow_band 1
!end
[break]
The hand snaps. The knight's head turns toward you.
!battle salted_knight

== ev_bone_choir
Skulls line the alcove, jaws slightly open, as if mid-song.
? Hum along. -> hum
? Move on quietly. -> END
[hum]
For a moment the skulls sing with you. The party feels lighter.
!tp 50

== ev_ossuary_niche
A niche in the bone wall holds a small iron box.
? Open it. -> open
? Leave it. -> END
[open]
!give phoenix_wax 1
!give ether 1

== ev_wax_effigy
A wax effigy of an explorer stands in the hall, face half-melted. It wears a real coat.
? Check the coat pockets. -> check
? Leave it. -> END
[check]
!gold 400
The effigy's head turns, very slowly, to watch you go.

== ev_furnace_door
An iron furnace door, warm to the touch, stands half-open. Embers glow inside.
? Reach in. -> reach
? Close it. -> END
[reach]
!damage 15
Your fingers close around something that isn't burning.
!give living_flame 1

== ev_rust_organ
A great rusted organ. A few keys still look playable.
? Play a chord. -> play
? Leave it. -> END
[play]
The chord rings through the halls. The party feels steadier, and somewhere the hymn falters.
!heal 50
!tp 50

== ev_iron_confessional
An iron confessional booth. A voice whispers through the grate: "Confess, and be lightened."
? Confess. -> confess
? Leave. -> END
[confess]
nobody: ...yes. That will do.
!exp 2000
!damage 25

== ev_halo_shard
A shard of glowing halo lies embedded in the floor, humming.
? Pry it free. -> pry
? Leave it. -> END
[pry]
!give pure_light 1
The hum follows you for a while.

== ev_upward_rain
Light rains upward here. It falls on the party like warm snow in reverse.
!heal 100
!tp 40

== ev_mirror_saint
A mirror stands in the hall. In it, the party, but each wears a halo.
? Look closer. -> look
? Turn it to the wall. -> turn
[look]
The reflections smile and say nothing. Something about it is encouraging.
!exp 3000
!end
[turn]
Behind the mirror, a hidden stash.
!give elixir 1
`,"../content/scenes/quests.scene":`# Quest scenes.
#   quest_<id>        plays when the quest is accepted (optional)
#   quest_<id>_done   plays when the quest is turned in (optional)
#   ev_q_<name>       labyrinth event that completes a "flag" quest; the floor legend arms it
#                     only while the quest is active (if=quest_<id> ifnot=<flag>)

== quest_q_satchel
!bg inn
!show oswin
oswin: DRAFT The courier was a regular. Always paid, always early. Then nothing for nine days.
oswin: DRAFT B4F, the far side. If you find the satchel, bring it back. Don't open it.

== ev_q_satchel
A leather satchel lies wedged under a fallen beam, the courier's seal still unbroken.
DRAFT Beside it, a lantern burned down to a puddle of wax.
!flag q_satchel_found

== quest_q_satchel_done
!bg inn
!show oswin
oswin: DRAFT ...Thank you. I'll see it gets where it was going.

== quest_q_drowned_bell
!bg guild
!show vael
vael: DRAFT You hear it too, don't you. Under the water on B9F. Find the bell. Tell me what's written on it.

== ev_q_drowned_bell
A bronze bell hangs from a chain into black water, swaying though the air is still.
DRAFT Letters ring its lip, worn almost smooth.
!flag q_drowned_bell_found

== ev_q_salt_letters
Letters are cut deep into the salt wall, a whole column of them, each one a name.
DRAFT The last name is only half finished.
!flag q_salt_letters_found

== ev_q_wick_journal
A journal lies open on a cold workbench, its pages stiff with wax.
DRAFT The final entry is a single line, written over and over.
!flag q_wick_journal_found

== ev_q_silent_bell
A great bell sits on the floor of a chapel, its clapper wrapped in rags.
DRAFT Someone wanted very badly for it never to ring.
!flag q_silent_bell_found

== ev_q_last_pilgrim
A pilgrim's staff leans against the wall. Its owner is nowhere to be seen, only a ring of ash where they knelt.
DRAFT A broken halo rests in the ash, still faintly warm.
!flag q_last_pilgrim_found

== quest_q_last_pilgrim_done
!bg guild
!show vael
vael: DRAFT So that's where they went. I always wondered if anyone made it that far.
`,"../content/scenes/story.scene":`== arrive_s1
!bg labyrinth
# DRAFT: first descent
The stair spirals down through roots as thick as pillars. Candles burn in niches along the wall, though no one has lit them.
The air smells of wet stone and wax. This is the Mossbound Cloister.
!flag entered_labyrinth
!flag seen_s1

== arrive_f2
The second floor. Somewhere above, the guild registry is waiting for word.
!flag reached_f2

== arrive_s2
# DRAFT: stratum 2 arrival
The stair ends in water. Cold, black, knee-deep, and moving in slow currents.
Far off, under the surface, a bell rings once. The Drowned Nave.
!flag seen_s2

== arrive_s3
# DRAFT: stratum 3 arrival
White crust coats every surface. Your footsteps crunch. The walls are made of bones, neatly stacked, salted, sorted by size.
The Salt Ossuary.
!flag seen_s3

== arrive_s4
# DRAFT: stratum 4 arrival
Heat rolls up the stairwell. The walls sweat tallow. Somewhere, enormous bellows breathe in and out.
The Tallow Foundry.
!flag seen_s4

== arrive_s5
# DRAFT: stratum 5 arrival
A hymn fills the stairwell, sung by no throat. Bells of iron hang from every arch, swaying.
The Iron Choir.
!flag seen_s5

== arrive_s6
# DRAFT: stratum 6 arrival
Light falls upward here, drifting from the floor like snow in reverse.
Overhead, impossibly far, a ring of broken light turns slowly.
The Fallen Halo.
!flag seen_s6

== s1_vael_meet
!show vael
# DRAFT: rival introduction
A figure in a red-trimmed coat is crouched over a map, sketching walls by candlelight.
vael: Hm. Registry lanterns. You're the new guild.
vael: Vael. Ember Guild. We've been charting this stratum for a month.
? Offer to share maps. -> share
? Say nothing. -> quiet
[share]
vael: Generous. Foolish, but generous.
vael: Here. The east halls loop back on themselves. Don't trust the doors.
!give tonic 2
!flag vael_friendly
!goto bye
[quiet]
vael: The quiet type. Fine.
[bye]
vael: There's something at the bottom of this stratum. Big. Rooted. We heard it singing.
vael: Don't die before you see it.
!hide

== s2_vael_rescue
!show vael
# DRAFT: Vael wounded
Vael is slumped against a pillar, coat soaked, one hand pressed to a bleeding side.
vael: Don't. Don't look at me like that. I slipped.
vael: My team went ahead. Toward the bells. I couldn't keep up.
? Offer a Fen Tonic. -> help
? Leave Vael be. -> leave
[help]
!ifitem tonic -> give
You have no tonic to give.
!goto leave
[give]
!take tonic 1
vael: ...Thank you.
vael: The bishop down there. He doesn't die when you hit him. Not right away. Keep hitting.
!flag vael_saved
!flag vael_friendly
!hide
!end
[leave]
vael: Go on, then. I'll be fine.
!hide

== s3_vael_warning
!show vael
# DRAFT: names in the salt
Vael stands before a wall of salt-etched names, very still.
vael: My name is on this wall.
vael: Carved before I was born. Same spelling. Same guild.
vael: I don't know what this place is. But it knows us.
!if vael_saved -> saved
vael: Turn back if you have any sense. I won't.
!hide
!end
[saved]
vael: I owe you. So listen: something below is keeping a ledger. Don't let it write you down.
!give phoenix_wax 1
!hide

== s4_vael_burns
!show vael
# DRAFT: Ember Guild's fate
Vael is alone. The Ember Guild's banner hangs scorched from a hook.
vael: They're gone. All of them. Into the wax.
vael: The candles in the upper halls... count them sometime. Count the faces.
? Ask Vael to join the registry's search. -> join
? Promise to end the Engine. -> promise
[join]
vael: No. I'm still Ember Guild. Someone has to be.
!goto end
[promise]
vael: Then do it. Do it for them.
[end]
!flag vael_alone
!hide

== s5_vael_duel
!show vael
# DRAFT: test of resolve
vael: I've been following you. Watching how you fight.
vael: The thing at the bottom will want one of us to stay. To keep the ledger. I can feel it.
vael: If it has to be someone, I'd rather it be me.
? Refuse. Everyone leaves. -> refuse
? Say nothing. -> nothing
[refuse]
vael: Everyone. Hm.
vael: That's what my guild said.
!flag vael_hope
!hide
!end
[nothing]
vael: Right. Of course.
!hide

== s6_vael_last
!show vael
# DRAFT: last meeting
vael: Almost there.
vael: Whatever it says to you, it lies the way the truth lies. With pieces.
!if vael_hope -> hope
vael: Go. I'll hold the stair.
!heal 100
!tp 50
!hide
!end
[hope]
vael: When this is over, buy me a drink at Oswin's. Everyone leaves. Remember?
!heal 100
!tp 100
!hide

== s1_boss_pre
# DRAFT: boss intro
Reeds fill the chamber, swaying though there is no wind. A low humming rises from their roots.
In the centre, something tall unfolds. A crown of reeds. A face like wet bark.
nobody: ...more children for the garden...
? Fight. -> fight
? Retreat for now. -> END
[fight]
!boss

== s1_boss_post
# DRAFT
The Reed Mother sinks into the mud. The humming stops.
Behind her, a stair descends into the sound of running water.
!flag s1_boss_seen

== s2_boss_pre
# DRAFT
The bell cistern. The Drowned Bishop rises from the black water, mitre dripping, censer swinging on a rusted chain.
nobody: ...ring, ring, for the faithful who fell...
? Fight. -> fight
? Retreat for now. -> END
[fight]
!boss

== s2_boss_post
# DRAFT
The bishop's censer goes out. Every bell in the nave falls silent at once.

== s3_boss_pre
# DRAFT
Rows of salt figures kneel before an altar. At the altar, a woman in a veil of crystal turns a ledger page.
nobody: ...your names are already written. Come, let me finish the line...
? Fight. -> fight
? Retreat for now. -> END
[fight]
!boss

== s3_boss_post
# DRAFT
The ledger crumbles to salt. Some of the kneeling figures sigh, very softly, and fall apart.

== s4_boss_pre
# DRAFT
The Wick Engine fills the chancel: a furnace on legs, its chimney a crown of burning wicks.
Its bellows breathe in. The candles of a thousand faces lean toward it.
? Fight. -> fight
? Retreat for now. -> END
[fight]
!boss

== s4_boss_post
# DRAFT
The Engine shudders and goes dark. Above, all across the foundry, candles gutter out one by one, like a long exhale.

== s5_boss_pre
# DRAFT
The Choirmaster stands in the loft, baton raised. The iron bells swing toward you, every one at once.
nobody: ...one more voice. Only one more voice...
? Fight. -> fight
? Retreat for now. -> END
[fight]
!boss

== s5_boss_post
# DRAFT
The baton snaps. The hymn falters, and for the first time in centuries, the Iron Choir is quiet.

== s6_boss_pre
# DRAFT: final boss
At the heart of the Fallen Halo sits a saint with no halo, hands folded, eyes closed.
nobody: You came all this way to see it. The light. Here it is.
nobody: Stay. Keep the ledger. Someone must, or the Hollow forgets, and everything it swallowed is lost.
? Refuse. -> fight
? Retreat for now. -> END
[fight]
nobody: Then I will write you down myself.
!boss

== s6_boss_post
# DRAFT: ending
The saint's hands open. Inside them, a single small flame.
It does not go out. It rises, slowly, past the broken halo, up and up toward Hallowmere.
!ending

== ending
# Shown after the final boss. DRAFT
In Hallowmere, every lantern flared at once and then, for the first time anyone could remember, they turned away from the pit.
The Lantern Registry recorded the guild's return in red ink.
The Hollow remains. Its floors are still yours to map.
`,"../content/scenes/town.scene":`== intro
!bg town
Hallowmere clings to the lip of the Hollow, the pit where a cathedral fell into the earth three hundred years ago.
Every lantern in town faces the pit. Nobody remembers why.
!bg guild
!show maren
maren: Another guild. Good. The registry was getting lonely.
maren: I'm Maren. I keep the Lantern Registry: who goes down, who comes back, and what they saw.
maren: The Hollow is a labyrinth now. Moss, water, salt, worse. It changes as you descend, stratum by stratum.
maren: Thirty floors, the old surveys say. No one has charted past the first ten and come back to show me.
? Ask what the guild should do. -> work
? Ask why anyone goes down at all. -> why
[why]
maren: Relics. Materials the forges can't get anywhere else. And the halo.
maren: They say the cathedral's halo is still down there, broken, still shining. People want to see it. Some want to own it.
!goto work
[work]
maren: First, you need people. Register members here at the guild. Five can go down at once: three in front, two behind, or however you like.
maren: Then go to the shop and the inn. Hask sells what the labyrinth gives him; Oswin will patch you up for coin.
maren: And map. Every floor. The labyrinth doesn't forgive a guild that gets lost.
maren: Bring me back proof you've reached the second floor. Then we'll talk about real work.
!flag met_maren
!hide

== first_return
!bg guild
!show maren
maren: You're back. All of you, even. That's more than I can say for most first trips.
maren: Remember: the inn restores you and starts a new day. Gather points refill each day, and FOEs you've felled stay gone a few days.
maren: The big ones that wander the halls are what we call FOEs. Watch them on your map. They move when you move.
!flag first_return

== report_f2
!bg guild
!show maren
maren: The second floor. Good.
maren: There's a rumour the moss gets thicker below, around something the old surveys called the Reed Sanctum.
maren: Whatever lives at the bottom of this stratum, it keeps the stair to the next. Find it.
!give tonic 3
!flag report_f2

== report_s1
!bg guild
!show maren
maren: The Reed Mother. Dead. I'll be writing that one in red ink.
maren: You've opened the way to the Drowned Nave. Bring rain gear.
maren: The registry has a new member class available: an Augur came up from the south looking for a guild with nerve. Hire one if you like.
!show ilse
ilse: And I'm Ilse. Archivist. If you find writing down there, any writing at all, bring me a copy.
!flag report_s1

== report_s2
!bg guild
!show maren
maren: The Drowned Bishop. They used to ring the bells for him, you know. Before the fall.
maren: The Salt Ossuary is next. Nothing rots there. Keep that in mind when you find bodies that look fresh.
maren: A Duelist has signed the registry. Unsettlingly polite. They're yours if you want them.
!flag report_s2

== report_s3
!bg guild
!show ilse
ilse: The Abbess kept records. Did you see? Columns of names in the salt. Every guild that ever went down.
ilse: Some of those names are from guilds that are still registered upstairs. Still alive.
ilse: I don't know what that means yet. I don't like it.
!show maren
maren: An Arbalist arrived with a crossbow bigger than my desk. I've put them on the registry.
!flag report_s3

== report_s4
!bg guild
!show maren
maren: The Wick Engine is cold. The town lamps flickered the moment it stopped. Everyone felt it.
maren: Something below is listening now. Be careful in the Iron Choir.
!flag report_s4

== report_s5
!bg guild
!show maren
maren: One stratum left. The Fallen Halo.
maren: Whatever happens down there, the registry will remember you. I'll make sure of it.
!show vael
vael: So will I.
!flag report_s5
`,"../content/skills/arbalist.json":`[
  { "id": "ab_mastery", "icon": "piercing_shot", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "patk", "amount": [3, 20] }] },
  { "id": "ab_charged", "icon": "deadeye", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "one", "speed": 0.6, "weapons": ["crossbow"],
    "effects": [{ "kind": "damage", "power": [180, 340], "element": "stab", "ranged": true }] },
  { "id": "ab_fire_bolt", "icon": "nightbloom", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 11], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [140, 260], "element": "fire", "ranged": true }] },
  { "id": "ab_frost_bolt", "icon": "mist_lance", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 11], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [140, 260], "element": "ice", "ranged": true }] },
  { "id": "ab_shock_bolt", "icon": "judgement", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 11], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [140, 260], "element": "volt", "ranged": true }] },
  { "id": "ab_ricochet", "icon": "rain_of_arrows", "type": "active", "maxLevel": 10, "part": "arm", "tp": [10, 18], "target": "random", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_charged", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [60, 100], "element": "stab", "hits": [3, 6], "ranged": true }] },
  { "id": "ab_skullcracker", "icon": "shield_bash", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "stab", "ranged": true }, { "kind": "inflict", "status": "head", "chance": [30, 70] }] },
  { "id": "ab_wristbreaker", "icon": "hook", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "stab", "ranged": true }, { "kind": "inflict", "status": "arm", "chance": [30, 70] }] },
  { "id": "ab_kneecap", "icon": "hamstring", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "one", "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_mastery", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "stab", "ranged": true }, { "kind": "inflict", "status": "leg", "chance": [30, 70] }] },
  { "id": "ab_remedy", "icon": "field_medic", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "ally", "priority": true,
    "requires": [{ "skill": "ab_mastery", "level": 2 }],
    "effects": [{ "kind": "cure", "statuses": ["ailments", "binds"] }, { "kind": "heal", "power": [20, 70] }] },
  { "id": "ab_deadeye", "icon": "execution", "type": "active", "maxLevel": 10, "part": "arm", "tp": [20, 32], "target": "one", "speed": 0.4, "weapons": ["crossbow"],
    "requires": [{ "skill": "ab_charged", "level": 7 }],
    "effects": [{ "kind": "damage", "power": [300, 600], "element": "stab", "ranged": true, "crit": [5, 20] }] },
  { "id": "ab_steady_aim", "icon": "keen_eyes", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "acc", "amount": [3, 25] }, { "kind": "mod", "mod": "crit", "amount": [1, 10] }] }
]
`,"../content/skills/augur.json":`[
  { "id": "au_lore", "icon": "hex", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "luc", "pct": [5, 50] }] },
  { "id": "au_reserves", "icon": "eldritch_mind", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "tp", "pct": [3, 30] }] },
  { "id": "au_enfeeble", "icon": "wither", "type": "active", "maxLevel": 10, "part": "head", "tp": [4, 8], "target": "one",
    "effects": [{ "kind": "buff", "mod": "patk", "amount": [-15, -40], "turns": [3, 5] }, { "kind": "buff", "mod": "matk", "amount": [-15, -40], "turns": [3, 5] }] },
  { "id": "au_crumble", "icon": "brittle_curse", "type": "active", "maxLevel": 10, "part": "head", "tp": [4, 8], "target": "one",
    "effects": [{ "kind": "buff", "mod": "pdef", "amount": [-15, -40], "turns": [3, 5] }, { "kind": "buff", "mod": "mdef", "amount": [-15, -40], "turns": [3, 5] }] },
  { "id": "au_lull", "icon": "nightbloom", "type": "active", "maxLevel": 10, "part": "head", "tp": [5, 9], "target": "one",
    "effects": [{ "kind": "inflict", "status": "sleep", "chance": [35, 80] }] },
  { "id": "au_darken", "icon": "grave_sense", "type": "active", "maxLevel": 10, "part": "head", "tp": [5, 9], "target": "one",
    "effects": [{ "kind": "inflict", "status": "blind", "chance": [35, 80] }] },
  { "id": "au_stiffen", "icon": "mist_binder", "type": "active", "maxLevel": 10, "part": "head", "tp": [6, 10], "target": "one",
    "requires": [{ "skill": "au_lull", "level": 3 }],
    "effects": [{ "kind": "inflict", "status": "paralyze", "chance": [30, 72] }] },
  { "id": "au_madness", "icon": "eldritch_mind", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 12], "target": "one",
    "requires": [{ "skill": "au_stiffen", "level": 3 }],
    "effects": [{ "kind": "inflict", "status": "panic", "chance": [25, 65] }] },
  { "id": "au_echoes", "icon": "censure", "type": "active", "maxLevel": 10, "part": "head", "tp": [6, 10], "target": "one",
    "requires": [{ "skill": "au_enfeeble", "level": 3 }],
    "effects": [{ "kind": "inflict", "status": "curse", "chance": [30, 72] }] },
  { "id": "au_retribution", "icon": "judgement", "type": "active", "maxLevel": 10, "part": "head", "tp": [10, 16], "target": "one",
    "requires": [{ "skill": "au_echoes", "level": 3 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "pure", "power": [100, 200], "desperation": [100, 350] }] },
  { "id": "au_final_word", "icon": "execution", "type": "active", "maxLevel": 10, "part": "head", "tp": [16, 24], "target": "one",
    "requires": [{ "skill": "au_madness", "level": 5 }],
    "effects": [{ "kind": "inflict", "status": "death", "chance": [10, 40] }] },
  { "id": "au_plague_chant", "icon": "grave_bloom", "type": "active", "maxLevel": 10, "part": "head", "tp": [14, 22], "target": "all",
    "requires": [{ "skill": "au_darken", "level": 3 }, { "skill": "au_lull", "level": 3 }],
    "effects": [{ "kind": "inflict", "status": "poison", "chance": [30, 60] }, { "kind": "inflict", "status": "blind", "chance": [20, 45] }] }
]
`,"../content/skills/binder.json":`[
  { "id": "bd_mastery", "icon": "hook", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "patk", "amount": [2, 18] }] },
  { "id": "bd_shadowstep", "icon": "light_feet", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "agi", "pct": [3, 25] }] },
  { "id": "bd_head_snare", "icon": "mist_binder", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 9], "target": "one", "weapons": ["whip"],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "weapon" }, { "kind": "inflict", "status": "head", "chance": [30, 75] }] },
  { "id": "bd_arm_snare", "icon": "mist_binder", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 9], "target": "one", "weapons": ["whip"],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "weapon" }, { "kind": "inflict", "status": "arm", "chance": [30, 75] }] },
  { "id": "bd_leg_snare", "icon": "hamstring", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 9], "target": "one", "weapons": ["whip"],
    "effects": [{ "kind": "damage", "power": [90, 140], "element": "weapon" }, { "kind": "inflict", "status": "leg", "chance": [30, 75] }] },
  { "id": "bd_rapture", "icon": "execution", "type": "active", "maxLevel": 10, "part": "arm", "tp": [10, 20], "target": "one", "weapons": ["whip"],
    "requires": [{ "skill": "bd_head_snare", "level": 3 }, { "skill": "bd_arm_snare", "level": 3 }, { "skill": "bd_leg_snare", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [150, 260], "element": "weapon", "vsBound": [60, 120] }] },
  { "id": "bd_viper_lash", "icon": "wither", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "one",
    "requires": [{ "skill": "bd_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [100, 150], "element": "weapon" }, { "kind": "inflict", "status": "poison", "chance": [40, 80] }] },
  { "id": "bd_stone_coil", "icon": "brittle_curse", "type": "active", "maxLevel": 10, "part": "arm", "tp": [12, 18], "target": "one",
    "requires": [{ "skill": "bd_viper_lash", "level": 5 }],
    "effects": [{ "kind": "damage", "power": [80, 120], "element": "weapon" }, { "kind": "inflict", "status": "petrify", "chance": [10, 30] }] },
  { "id": "bd_predator", "icon": "tracker", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "bd_mastery", "level": 3 }],
    "passives": [{ "kind": "chase", "chance": [10, 50], "power": [60, 120] }] },
  { "id": "bd_hold_fast", "icon": "steadfast", "type": "passive", "maxLevel": 5,
    "passives": [{ "kind": "resist", "status": "binds", "pct": [10, 50] }] },
  { "id": "bd_bloodlash", "icon": "rending_cut", "type": "active", "maxLevel": 10, "part": "arm", "tp": [8, 14], "target": "one",
    "requires": [{ "skill": "bd_mastery", "level": 4 }],
    "effects": [{ "kind": "damage", "power": [120, 210], "element": "weapon", "drain": 0.3 }] },
  { "id": "bd_torment", "icon": "hex", "type": "active", "maxLevel": 10, "part": "arm", "tp": [9, 16], "target": "one",
    "requires": [{ "skill": "bd_viper_lash", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [140, 260], "element": "weapon", "vsAilment": [50, 120] }] }
]
`,"../content/skills/bulwark.json":`[
  { "id": "bw_mastery", "icon": "bulwark", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "pdef", "amount": [2, 15] }, { "kind": "mod", "mod": "mdef", "amount": [1, 10] }] },
  { "id": "bw_fortitude", "icon": "iron_hide", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "hp", "pct": [3, 32] }] },
  { "id": "bw_provoke", "icon": "censure", "type": "active", "maxLevel": 5, "part": "head", "tp": [3, 6], "target": "self", "priority": true,
    "effects": [{ "kind": "provoke", "turns": [2, 4] }, { "kind": "guard", "pct": [10, 30] }] },
  { "id": "bw_line_guard", "icon": "hold_the_line", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "allyRow", "priority": true,
    "requires": [{ "skill": "bw_mastery", "level": 1 }],
    "effects": [{ "kind": "guard", "pct": [20, 55] }] },
  { "id": "bw_bastion", "icon": "sanctuary", "type": "active", "maxLevel": 10, "part": "arm", "tp": [12, 22], "target": "allyAll", "priority": true,
    "requires": [{ "skill": "bw_line_guard", "level": 5 }],
    "effects": [{ "kind": "guard", "pct": [15, 45] }] },
  { "id": "bw_fire_ward", "icon": "ward", "type": "active", "maxLevel": 5, "part": "arm", "tp": [14, 6], "target": "self", "priority": true,
    "requires": [{ "skill": "bw_mastery", "level": 3 }],
    "effects": [{ "kind": "elementWall", "element": "fire" }] },
  { "id": "bw_ice_ward", "icon": "ward", "type": "active", "maxLevel": 5, "part": "arm", "tp": [14, 6], "target": "self", "priority": true,
    "requires": [{ "skill": "bw_mastery", "level": 3 }],
    "effects": [{ "kind": "elementWall", "element": "ice" }] },
  { "id": "bw_volt_ward", "icon": "ward", "type": "active", "maxLevel": 5, "part": "arm", "tp": [14, 6], "target": "self", "priority": true,
    "requires": [{ "skill": "bw_mastery", "level": 3 }],
    "effects": [{ "kind": "elementWall", "element": "volt" }] },
  { "id": "bw_sentinel", "icon": "shepherd", "type": "active", "maxLevel": 5, "part": "leg", "tp": [3, 5], "target": "self", "priority": true,
    "requires": [{ "skill": "bw_provoke", "level": 2 }],
    "effects": [{ "kind": "cover", "chance": [45, 100] }] },
  { "id": "bw_shield_bash", "icon": "shield_bash", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 10], "target": "one",
    "requires": [{ "skill": "bw_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [120, 220], "element": "bash" }, { "kind": "inflict", "status": "stun", "chance": [12, 40] }] },
  { "id": "bw_aegis", "icon": "pilgrims_grace", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "bw_fortitude", "level": 4 }],
    "passives": [{ "kind": "regenHp", "pct": [1, 5] }] },
  { "id": "bw_iron_will", "icon": "unbreakable", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "bw_fortitude", "level": 2 }],
    "passives": [{ "kind": "resist", "status": "ailments", "pct": [8, 45] }, { "kind": "resist", "status": "binds", "pct": [8, 45] }] }
]
`,"../content/skills/cantor.json":`[
  { "id": "ct_voice", "icon": "rallying_cry", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "tp", "pct": [3, 30] }] },
  { "id": "ct_battle_hymn", "icon": "rallying_cry", "type": "active", "maxLevel": 10, "part": "head", "tp": [6, 12], "target": "allyAll",
    "effects": [{ "kind": "buff", "mod": "patk", "amount": [10, 32], "turns": [3, 5] }] },
  { "id": "ct_stone_chorale", "icon": "hold_the_line", "type": "active", "maxLevel": 10, "part": "head", "tp": [6, 12], "target": "allyAll",
    "effects": [{ "kind": "buff", "mod": "pdef", "amount": [10, 28], "turns": [3, 5] }] },
  { "id": "ct_quickening", "icon": "fleet", "type": "active", "maxLevel": 10, "part": "head", "tp": [5, 10], "target": "allyAll",
    "effects": [{ "kind": "buff", "mod": "agi", "amount": [10, 40], "turns": [3, 5] }, { "kind": "buff", "mod": "acc", "amount": [5, 15], "turns": [3, 5] }] },
  { "id": "ct_mending_hymn", "icon": "pilgrims_grace", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 14], "target": "allyAll",
    "requires": [{ "skill": "ct_stone_chorale", "level": 3 }],
    "effects": [{ "kind": "regen", "pct": [3, 8], "turns": [3, 5] }] },
  { "id": "ct_clarity", "icon": "arcane_focus", "type": "active", "maxLevel": 10, "part": "head", "tp": [6, 12], "target": "allyAll",
    "requires": [{ "skill": "ct_battle_hymn", "level": 3 }],
    "effects": [{ "kind": "buff", "mod": "matk", "amount": [10, 32], "turns": [3, 5] }] },
  { "id": "ct_canticle", "icon": "ward", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 14], "target": "allyAll",
    "requires": [{ "skill": "ct_stone_chorale", "level": 3 }],
    "effects": [
      { "kind": "buff", "mod": "res.fire", "amount": [10, 40], "turns": [3, 5] },
      { "kind": "buff", "mod": "res.ice", "amount": [10, 40], "turns": [3, 5] },
      { "kind": "buff", "mod": "res.volt", "amount": [10, 40], "turns": [3, 5] }] },
  { "id": "ct_dirge", "icon": "wither", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 14], "target": "all",
    "requires": [{ "skill": "ct_battle_hymn", "level": 3 }],
    "effects": [{ "kind": "buff", "mod": "patk", "amount": [-10, -30], "turns": [3, 5] }] },
  { "id": "ct_breath", "icon": "gilded_touch", "type": "active", "maxLevel": 5, "part": "head", "tp": [14, 18], "target": "allyAll",
    "requires": [{ "skill": "ct_voice", "level": 5 }],
    "effects": [{ "kind": "restoreTp", "amount": [3, 10] }] },
  { "id": "ct_ballad_shot", "icon": "piercing_shot", "type": "active", "maxLevel": 10, "part": "arm", "tp": [3, 6], "target": "one",
    "effects": [{ "kind": "damage", "power": [100, 170], "element": "weapon", "ranged": true }] },
  { "id": "ct_chronicler", "icon": "grave_lore", "type": "passive", "maxLevel": 5,
    "passives": [{ "kind": "expBonus", "pct": [4, 20] }] },
  { "id": "ct_lullaby", "icon": "sanctuary", "type": "active", "maxLevel": 5, "part": "head", "tp": [14, 8], "target": "allyAll",
    "requires": [{ "skill": "ct_mending_hymn", "level": 3 }],
    "effects": [{ "kind": "cure", "statuses": ["ailments"] }] }
]
`,"../content/skills/censer.json":`[
  { "id": "cs_lore", "icon": "arcane_focus", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "matk", "amount": [3, 25] }] },
  { "id": "cs_reserves", "icon": "eldritch_mind", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "tp", "pct": [3, 32] }] },
  { "id": "cs_ignis", "icon": "nightbloom", "type": "active", "maxLevel": 10, "part": "head", "tp": [4, 10], "target": "one",
    "effects": [{ "kind": "damage", "stat": "tec", "element": "fire", "power": [140, 290] }] },
  { "id": "cs_glacies", "icon": "mist_lance", "type": "active", "maxLevel": 10, "part": "head", "tp": [4, 10], "target": "one",
    "effects": [{ "kind": "damage", "stat": "tec", "element": "ice", "power": [140, 290] }] },
  { "id": "cs_fulmen", "icon": "judgement", "type": "active", "maxLevel": 10, "part": "head", "tp": [4, 10], "target": "one",
    "effects": [{ "kind": "damage", "stat": "tec", "element": "volt", "power": [140, 290] }] },
  { "id": "cs_ignis_wave", "icon": "nightbloom", "type": "active", "maxLevel": 10, "part": "head", "tp": [12, 24], "target": "all",
    "requires": [{ "skill": "cs_ignis", "level": 5 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "fire", "power": [95, 200] }] },
  { "id": "cs_glacies_wave", "icon": "mist_binder", "type": "active", "maxLevel": 10, "part": "head", "tp": [12, 24], "target": "all",
    "requires": [{ "skill": "cs_glacies", "level": 5 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "ice", "power": [95, 200] }] },
  { "id": "cs_fulmen_wave", "icon": "judgement", "type": "active", "maxLevel": 10, "part": "head", "tp": [12, 24], "target": "all",
    "requires": [{ "skill": "cs_fulmen", "level": 5 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "volt", "power": [95, 200] }] },
  { "id": "cs_miasma", "icon": "wither", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 14], "target": "all",
    "requires": [{ "skill": "cs_lore", "level": 3 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "pure", "power": [30, 60] }, { "kind": "inflict", "status": "poison", "chance": [30, 70] }] },
  { "id": "cs_analysis", "icon": "grave_lore", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "cs_lore", "level": 2 }],
    "passives": [
      { "kind": "mod", "mod": "dmg.fire", "amount": [2, 20] },
      { "kind": "mod", "mod": "dmg.ice", "amount": [2, 20] },
      { "kind": "mod", "mod": "dmg.volt", "amount": [2, 20] }] },
  { "id": "cs_recycle", "icon": "gilded_touch", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "cs_reserves", "level": 3 }],
    "passives": [{ "kind": "regenTp", "amount": [1, 4] }] },
  { "id": "cs_starfall", "icon": "hex", "type": "active", "maxLevel": 10, "part": "head", "tp": [30, 50], "target": "all",
    "requires": [{ "skill": "cs_ignis_wave", "level": 5 }, { "skill": "cs_glacies_wave", "level": 5 }, { "skill": "cs_fulmen_wave", "level": 5 }],
    "effects": [{ "kind": "damage", "stat": "tec", "element": "pure", "power": [150, 300] }] }
]
`,"../content/skills/duelist.json":`[
  { "id": "dl_discipline", "icon": "rending_cut", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "patk", "amount": [3, 22] }] },
  { "id": "dl_high_stance", "icon": "censure", "type": "active", "maxLevel": 5, "part": "none", "tp": [4, 4], "target": "self", "priority": true,
    "effects": [{ "kind": "stance", "stance": "upper", "turns": [3, 6] }] },
  { "id": "dl_still_stance", "icon": "keen_eyes", "type": "active", "maxLevel": 5, "part": "none", "tp": [4, 4], "target": "self", "priority": true,
    "requires": [{ "skill": "dl_high_stance", "level": 1 }],
    "effects": [{ "kind": "stance", "stance": "clear", "turns": [3, 6] }] },
  { "id": "dl_moonslash", "icon": "cleave", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "one", "stance": "upper", "weapons": ["katana"],
    "requires": [{ "skill": "dl_high_stance", "level": 1 }],
    "effects": [{ "kind": "damage", "power": [200, 380], "element": "cut" }] },
  { "id": "dl_gale_sweep", "icon": "volley", "type": "active", "maxLevel": 10, "part": "arm", "tp": [12, 22], "target": "all", "stance": "upper", "weapons": ["katana"],
    "requires": [{ "skill": "dl_moonslash", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [110, 210], "element": "cut" }] },
  { "id": "dl_iaido", "icon": "execution", "type": "active", "maxLevel": 10, "part": "arm", "tp": [8, 14], "target": "one", "stance": "clear", "weapons": ["katana"],
    "requires": [{ "skill": "dl_still_stance", "level": 1 }],
    "effects": [{ "kind": "damage", "power": [150, 260], "element": "cut" }, { "kind": "inflict", "status": "death", "chance": [5, 25] }] },
  { "id": "dl_needles", "icon": "piercing_shot", "type": "active", "maxLevel": 10, "part": "arm", "tp": [10, 18], "target": "random", "stance": "clear", "weapons": ["katana"],
    "requires": [{ "skill": "dl_iaido", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [60, 100], "element": "stab", "hits": [3, 5] }] },
  { "id": "dl_swallow", "icon": "thorned_mail", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "self", "priority": true,
    "requires": [{ "skill": "dl_discipline", "level": 2 }],
    "effects": [{ "kind": "counterStance", "chance": [40, 90], "power": [120, 220] }] },
  { "id": "dl_swiftblade", "icon": "fleet", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "agi", "pct": [3, 25] }] },
  { "id": "dl_follow_through", "icon": "trailbreaker", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "dl_discipline", "level": 3 }],
    "passives": [{ "kind": "chase", "chance": [10, 45], "power": [70, 130] }] },
  { "id": "dl_hardened", "icon": "iron_hide", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "hp", "pct": [3, 25] }] },
  { "id": "dl_killing_intent", "icon": "deadeye", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "dl_discipline", "level": 4 }],
    "passives": [{ "kind": "mod", "mod": "crit", "amount": [2, 20] }] }
]
`,"../content/skills/physician.json":`[
  { "id": "ph_arts", "icon": "field_medic", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "heal", "amount": [5, 45] }] },
  { "id": "ph_composure", "icon": "eldritch_mind", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "tp", "pct": [3, 30] }] },
  { "id": "ph_mend", "icon": "mend", "type": "active", "maxLevel": 10, "part": "head", "tp": [3, 8], "target": "ally", "field": true,
    "effects": [{ "kind": "heal", "power": [36, 130] }] },
  { "id": "ph_ward_mend", "icon": "greater_mend", "type": "active", "maxLevel": 10, "part": "head", "tp": [8, 15], "target": "allyRow", "field": true,
    "requires": [{ "skill": "ph_mend", "level": 3 }],
    "effects": [{ "kind": "heal", "power": [32, 110] }] },
  { "id": "ph_benediction", "icon": "blessed", "type": "active", "maxLevel": 10, "part": "head", "tp": [16, 28], "target": "allyAll", "field": true,
    "requires": [{ "skill": "ph_ward_mend", "level": 5 }, { "skill": "ph_arts", "level": 5 }],
    "effects": [{ "kind": "heal", "power": [40, 125] }] },
  { "id": "ph_purge", "icon": "sure_path", "type": "active", "maxLevel": 5, "part": "head", "tp": [7, 3], "target": "ally", "priority": true,
    "effects": [{ "kind": "cure", "statuses": ["ailments"] }] },
  { "id": "ph_release", "icon": "trailbreaker", "type": "active", "maxLevel": 5, "part": "head", "tp": [7, 3], "target": "ally", "priority": true,
    "requires": [{ "skill": "ph_purge", "level": 1 }],
    "effects": [{ "kind": "cure", "statuses": ["binds"] }] },
  { "id": "ph_resuscitate", "icon": "lantern_bearer", "type": "active", "maxLevel": 10, "part": "head", "tp": [14, 8], "target": "allyDead", "field": true,
    "requires": [{ "skill": "ph_mend", "level": 5 }],
    "effects": [{ "kind": "revive", "pct": [10, 60] }] },
  { "id": "ph_triage", "icon": "shepherd", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "ph_arts", "level": 2 }],
    "passives": [{ "kind": "afterBattleHeal", "pct": [2, 12] }] },
  { "id": "ph_heavy_hand", "icon": "shield_bash", "type": "active", "maxLevel": 10, "part": "arm", "tp": [4, 8], "target": "one",
    "effects": [{ "kind": "damage", "power": [130, 250], "element": "bash" }, { "kind": "inflict", "status": "stun", "chance": [5, 20] }] },
  { "id": "ph_salve_circle", "icon": "grave_bloom", "type": "active", "maxLevel": 10, "part": "head", "tp": [10, 18], "target": "allyAll",
    "requires": [{ "skill": "ph_triage", "level": 3 }],
    "effects": [{ "kind": "regen", "pct": [4, 10], "turns": [3, 5] }] },
  { "id": "ph_calm_mind", "icon": "arcane_focus", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "ph_composure", "level": 4 }],
    "passives": [{ "kind": "regenTp", "amount": [1, 4] }] }
]
`,"../content/skills/ranger.json":`[
  { "id": "rg_mastery", "icon": "keen_eyes", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "patk", "amount": [2, 18] }, { "kind": "mod", "mod": "acc", "amount": [2, 15] }] },
  { "id": "rg_fleetfoot", "icon": "light_feet", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "agi", "pct": [3, 30] }, { "kind": "mod", "mod": "eva", "amount": [1, 10] }] },
  { "id": "rg_twin_shot", "icon": "piercing_shot", "type": "active", "maxLevel": 10, "part": "arm", "tp": [4, 9], "target": "one", "weapons": ["bow"],
    "requires": [{ "skill": "rg_mastery", "level": 1 }],
    "effects": [{ "kind": "damage", "power": [70, 130], "element": "weapon", "hits": 2, "ranged": true }] },
  { "id": "rg_arrow_rain", "icon": "rain_of_arrows", "type": "active", "maxLevel": 10, "part": "arm", "tp": [10, 18], "target": "random", "weapons": ["bow"],
    "requires": [{ "skill": "rg_twin_shot", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [55, 90], "element": "weapon", "hits": [3, 6], "ranged": true }] },
  { "id": "rg_pinning_shot", "icon": "hamstring", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 9], "target": "one", "weapons": ["bow"],
    "requires": [{ "skill": "rg_mastery", "level": 2 }],
    "effects": [{ "kind": "damage", "power": [100, 160], "element": "weapon", "ranged": true }, { "kind": "inflict", "status": "leg", "chance": [30, 70] }] },
  { "id": "rg_drowsing_shot", "icon": "nightbloom", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 10], "target": "one", "weapons": ["bow"],
    "requires": [{ "skill": "rg_pinning_shot", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [80, 120], "element": "weapon", "ranged": true }, { "kind": "inflict", "status": "sleep", "chance": [25, 60] }] },
  { "id": "rg_quickstep", "icon": "fleet", "type": "active", "maxLevel": 10, "part": "leg", "tp": [8, 14], "target": "allyAll", "priority": true,
    "requires": [{ "skill": "rg_fleetfoot", "level": 2 }],
    "effects": [{ "kind": "buff", "mod": "eva", "amount": [10, 30], "turns": [2, 4] }] },
  { "id": "rg_forage", "icon": "pathfinder", "type": "passive", "maxLevel": 5,
    "passives": [{ "kind": "gather", "bonus": [0.4, 2] }] },
  { "id": "rg_stalker", "icon": "tracker", "type": "passive", "maxLevel": 5,
    "passives": [{ "kind": "encounter", "pct": [6, 35] }] },
  { "id": "rg_keen_senses", "icon": "grave_sense", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "rg_stalker", "level": 2 }],
    "passives": [{ "kind": "preemptive", "pct": [5, 30] }, { "kind": "ambushGuard", "pct": [4, 8] }] },
  { "id": "rg_retreat", "icon": "quick_exit", "type": "active", "maxLevel": 5, "part": "leg", "tp": [10, 4], "target": "self", "priority": true,
    "effects": [{ "kind": "escape" }] },
  { "id": "rg_heartseeker", "icon": "deadeye", "type": "active", "maxLevel": 10, "part": "arm", "tp": [12, 22], "target": "one", "speed": 0.5, "weapons": ["bow"],
    "requires": [{ "skill": "rg_arrow_rain", "level": 5 }, { "skill": "rg_mastery", "level": 5 }],
    "effects": [{ "kind": "damage", "power": [200, 400], "element": "weapon", "crit": [10, 40], "ranged": true }] }
]
`,"../content/skills/sellsword.json":`[
  { "id": "ss_mastery", "icon": "rending_cut", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "mod", "mod": "patk", "amount": [3, 22] }] },
  { "id": "ss_vigor", "icon": "steadfast", "type": "passive", "maxLevel": 10,
    "passives": [{ "kind": "stat", "stat": "hp", "pct": [3, 30] }] },
  { "id": "ss_cleave", "icon": "cleave", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 11], "target": "spread",
    "requires": [{ "skill": "ss_mastery", "level": 1 }],
    "effects": [{ "kind": "damage", "power": [130, 250], "element": "weapon", "splash": 0.6 }] },
  { "id": "ss_rend", "icon": "execution", "type": "active", "maxLevel": 10, "part": "arm", "tp": [5, 10], "target": "one",
    "requires": [{ "skill": "ss_mastery", "level": 3 }],
    "effects": [{ "kind": "damage", "power": [180, 340], "element": "weapon", "crit": [5, 15] }] },
  { "id": "ss_fire_link", "icon": "rallying_cry", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "self", "priority": true,
    "requires": [{ "skill": "ss_mastery", "level": 2 }],
    "effects": [{ "kind": "link", "element": "fire", "power": [45, 95], "chance": [60, 100], "max": [2, 6] }] },
  { "id": "ss_ice_link", "icon": "mist_lance", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "self", "priority": true,
    "requires": [{ "skill": "ss_fire_link", "level": 3 }],
    "effects": [{ "kind": "link", "element": "ice", "power": [45, 95], "chance": [60, 100], "max": [2, 6] }] },
  { "id": "ss_volt_link", "icon": "judgement", "type": "active", "maxLevel": 10, "part": "arm", "tp": [6, 12], "target": "self", "priority": true,
    "requires": [{ "skill": "ss_ice_link", "level": 3 }],
    "effects": [{ "kind": "link", "element": "volt", "power": [45, 95], "chance": [60, 100], "max": [2, 6] }] },
  { "id": "ss_war_cry", "icon": "censure", "type": "active", "maxLevel": 5, "part": "head", "tp": [8, 14], "target": "self", "priority": true,
    "requires": [{ "skill": "ss_vigor", "level": 2 }],
    "effects": [{ "kind": "buff", "mod": "patk", "amount": [20, 45], "turns": [3, 5] }] },
  { "id": "ss_whirlwind", "icon": "volley", "type": "active", "maxLevel": 10, "part": "arm", "tp": [14, 26], "target": "all",
    "requires": [{ "skill": "ss_cleave", "level": 5 }],
    "effects": [{ "kind": "damage", "power": [100, 190], "element": "weapon" }] },
  { "id": "ss_last_stand", "icon": "unbreakable", "type": "active", "maxLevel": 10, "part": "arm", "tp": [10, 18], "target": "one",
    "requires": [{ "skill": "ss_rend", "level": 5 }, { "skill": "ss_vigor", "level": 5 }],
    "effects": [{ "kind": "damage", "power": [220, 420], "element": "weapon", "desperation": [50, 150] }] },
  { "id": "ss_riposte", "icon": "thorned_mail", "type": "passive", "maxLevel": 10,
    "requires": [{ "skill": "ss_mastery", "level": 5 }],
    "passives": [{ "kind": "counter", "chance": [6, 30], "power": [80, 150] }] },
  { "id": "ss_second_wind", "icon": "second_wind", "type": "passive", "maxLevel": 5,
    "requires": [{ "skill": "ss_vigor", "level": 7 }],
    "passives": [{ "kind": "endure", "chance": [8, 35] }] }
]
`,"../content/start.json":`{
  "gold": 600,
  "items": { "tonic": 5, "lantern_thread": 2 },
  "flags": []
}
`,"../content/strata.json":`[
  {
    "id": "s1",
    "index": 1,
    "floors": [
      1,
      2,
      3,
      4,
      5
    ],
    "theme": {
      "wall": "#3f4a37",
      "wallAccent": "#6b7a3a",
      "floor": "#262b20",
      "ceiling": "#12150d",
      "fog": "#1d2a1b",
      "pattern": "roots"
    },
    "boss": "reed_mother",
    "clearFlag": "s1_clear",
    "backdrop": "mossy_fen"
  },
  {
    "id": "s2",
    "index": 2,
    "floors": [
      6,
      7,
      8,
      9,
      10
    ],
    "theme": {
      "wall": "#33474a",
      "wallAccent": "#5e7c78",
      "floor": "#1d282a",
      "ceiling": "#0c1415",
      "fog": "#1a3134",
      "pattern": "brick"
    },
    "backdrop": "drowned_crypt",
    "boss": "drowned_bishop",
    "clearFlag": "s2_clear"
  },
  {
    "id": "s3",
    "index": 3,
    "floors": [
      11,
      12,
      13,
      14,
      15
    ],
    "theme": {
      "wall": "#7d786b",
      "wallAccent": "#d8cdb4",
      "floor": "#3f3b33",
      "ceiling": "#1d1b17",
      "fog": "#57534a",
      "pattern": "bone"
    },
    "backdrop": "salt_ossuary",
    "boss": "salt_abbess",
    "clearFlag": "s3_clear"
  },
  {
    "id": "s4",
    "index": 4,
    "floors": [
      16,
      17,
      18,
      19,
      20
    ],
    "theme": {
      "wall": "#5a4630",
      "wallAccent": "#f2a541",
      "floor": "#2b2116",
      "ceiling": "#140e07",
      "fog": "#3a2812",
      "pattern": "wax"
    },
    "boss": "wick_engine",
    "clearFlag": "s4_clear",
    "backdrop": "wax_foundry"
  },
  {
    "id": "s5",
    "index": 5,
    "floors": [
      21,
      22,
      23,
      24,
      25
    ],
    "theme": {
      "wall": "#4a3430",
      "wallAccent": "#a8443a",
      "floor": "#241817",
      "ceiling": "#110a09",
      "fog": "#361915",
      "pattern": "iron"
    },
    "boss": "choirmaster",
    "clearFlag": "s5_clear",
    "backdrop": "bell_choir"
  },
  {
    "id": "s6",
    "index": 6,
    "floors": [
      26,
      27,
      28,
      29,
      30
    ],
    "theme": {
      "wall": "#3b3449",
      "wallAccent": "#9d8cb8",
      "floor": "#1d1927",
      "ceiling": "#0d0c12",
      "fog": "#29213a",
      "pattern": "tile"
    },
    "boss": "unhaloed_saint",
    "clearFlag": "s6_clear",
    "backdrop": "fallen_sanctum"
  }
]
`,"../content/text/classes.json":`{
  "sellsword": { "name": "Sellsword", "desc": "Hired steel. Hits hard up front and chains elemental follow-ups onto the party's attacks." },
  "bulwark": { "name": "Bulwark", "desc": "An iron wall. Draws blows, guards rows and wards the party from fire, ice and volt." },
  "physician": { "name": "Physician", "desc": "Keeps the party breathing. Heals, cures ailments and binds, and raises the fallen." },
  "censer": { "name": "Censer", "desc": "Swings a smoking thurible of formulae. Burns, freezes and shocks from the back row." },
  "ranger": { "name": "Ranger", "desc": "Quick and sharp-eyed. Shoots from any row, gathers more, and dodges trouble on the trail." },
  "binder": { "name": "Binder", "desc": "Lashes enemies' heads, arms and legs, then punishes whatever can no longer fight back." },
  "cantor": { "name": "Cantor", "desc": "Sings the old hymns. Raises the party's strength, guard and speed, and wears down foes." },
  "augur": { "name": "Augur", "desc": "Reads bad omens and makes them true. Sleep, paralysis, madness and worse." },
  "duelist": { "name": "Duelist", "desc": "A wandering blade. Shifts between stances to unlock devastating or deadly cuts." },
  "arbalist": { "name": "Arbalist", "desc": "Heavy crossbow, heavier bolts. Slow, precise shots that cripple and burn." }
}
`,"../content/text/enemies.json":`{
  "candle_rat": {
    "name": "Candle Rat"
  },
  "moss_hound": {
    "name": "Moss Hound"
  },
  "hooded_novice": {
    "name": "Hooded Novice"
  },
  "lantern_wisp": {
    "name": "Lantern Wisp"
  },
  "bramble_archer": {
    "name": "Bramble Archer"
  },
  "moss_crone": {
    "name": "Moss Crone"
  },
  "mosshelm_knight": {
    "name": "Mosshelm Knight"
  },
  "thornback_hound": {
    "name": "Thornback Hound"
  },
  "reed_mother": {
    "name": "The Reed Mother"
  },
  "bilge_rat": {
    "name": "Bilge Rat"
  },
  "brine_hexer": {
    "name": "Brine Hexer"
  },
  "chain_warden": {
    "name": "Chain Warden"
  },
  "nave_crawler": {
    "name": "Nave Crawler"
  },
  "drowned_wisp": {
    "name": "Drowned Wisp"
  },
  "tide_acolyte": {
    "name": "Tide Acolyte"
  },
  "tidewarden": {
    "name": "Tidewarden"
  },
  "weeping_crone": {
    "name": "Weeping Crone"
  },
  "drowned_bishop": {
    "name": "The Drowned Bishop"
  },
  "salt_sentinel": {
    "name": "Salt Sentinel"
  },
  "ossuary_crawler": {
    "name": "Ossuary Crawler"
  },
  "marrow_acolyte": {
    "name": "Marrow Acolyte"
  },
  "salt_archer": {
    "name": "Salt Archer"
  },
  "ossuary_hound": {
    "name": "Ossuary Hound"
  },
  "salt_hexer": {
    "name": "Salt Hexer"
  },
  "salted_knight": {
    "name": "Salted Knight"
  },
  "the_gaoler": {
    "name": "The Gaoler"
  },
  "salt_abbess": {
    "name": "The Salt Abbess"
  },
  "tallow_rat": {
    "name": "Tallow Rat"
  },
  "wick_cultist": {
    "name": "Wick Cultist"
  },
  "foundry_wisp": {
    "name": "Foundry Wisp"
  },
  "foundry_warden": {
    "name": "Foundry Warden"
  },
  "tallow_crone": {
    "name": "Tallow Crone"
  },
  "wax_sentinel": {
    "name": "Wax Sentinel"
  },
  "wax_spinner": {
    "name": "Wax Spinner"
  },
  "candle_abbot": {
    "name": "Candle Abbot"
  },
  "wick_engine": {
    "name": "The Wick Engine"
  },
  "choir_knight": {
    "name": "Choir Knight"
  },
  "bell_archer": {
    "name": "Bell Archer"
  },
  "rust_hexer": {
    "name": "Rust Hexer"
  },
  "iron_hound": {
    "name": "Iron Hound"
  },
  "choir_crawler": {
    "name": "Choir Crawler"
  },
  "hollow_cantor": {
    "name": "Hollow Cantor"
  },
  "bell_colossus": {
    "name": "Bell Colossus"
  },
  "requiem_wraith": {
    "name": "Requiem Wraith"
  },
  "choirmaster": {
    "name": "The Choirmaster"
  },
  "haloed_warden": {
    "name": "Haloed Warden"
  },
  "starved_crone": {
    "name": "Starved Crone"
  },
  "unhaloed_pilgrim": {
    "name": "Unhaloed Pilgrim"
  },
  "seraph_husk": {
    "name": "Seraph Husk"
  },
  "halo_eater": {
    "name": "Halo-Eater"
  },
  "fallen_light": {
    "name": "Fallen Light"
  },
  "reed_unborn": {
    "name": "Mother Unborn"
  },
  "censer_engine": {
    "name": "Censer Engine"
  },
  "unhaloed_saint": {
    "name": "The Unhaloed Saint"
  },
  "bog_toad": {
    "name": "Bog Toad"
  },
  "fen_cultist": {
    "name": "Fen Cultist"
  },
  "mire_witch": {
    "name": "Mire Witch"
  },
  "lichen_engine": {
    "name": "Lichen Engine"
  },
  "grave_rat": {
    "name": "Grave Rat"
  },
  "crypt_eel": {
    "name": "Crypt Eel"
  },
  "barnacle_monk": {
    "name": "Barnacle Monk"
  },
  "lantern_wraith": {
    "name": "Lantern Wraith"
  },
  "salt_moth": {
    "name": "Salt Moth"
  },
  "brine_skull": {
    "name": "Brine Skull"
  },
  "bone_archer": {
    "name": "Bone Archer"
  },
  "carrion_knight": {
    "name": "Carrion Knight"
  },
  "slag_imp": {
    "name": "Slag Imp"
  },
  "drip_mimic": {
    "name": "Drip Mimic"
  },
  "hollow_hound": {
    "name": "Hollow Hound"
  },
  "forge_bellows": {
    "name": "Forge Bellows"
  },
  "clapper_bat": {
    "name": "Clapper Bat"
  },
  "rust_cherub": {
    "name": "Rust Cherub"
  },
  "organ_spider": {
    "name": "Organ Spider"
  },
  "tolling_monk": {
    "name": "Tolling Monk"
  },
  "halo_wisp": {
    "name": "Halo Wisp"
  },
  "shattered_cherub": {
    "name": "Shattered Cherub"
  },
  "feather_drake": {
    "name": "Feather Drake"
  },
  "penitent_giant": {
    "name": "Penitent Giant"
  },
  "thornling_brute": {
    "name": "Thornling Brute"
  },
  "fen_leech": {
    "name": "Fen Leech"
  },
  "rot_stag": {
    "name": "Rot Stag"
  },
  "mushroom_shaman": {
    "name": "Mushroom Shaman"
  },
  "briar_wolf": {
    "name": "Briar Wolf"
  },
  "peat_golem": {
    "name": "Peat Golem"
  },
  "gloom_heron": {
    "name": "Gloom Heron"
  },
  "root_strangler": {
    "name": "Root Strangler"
  },
  "marsh_ogre": {
    "name": "Marsh Ogre"
  },
  "willow_wight": {
    "name": "Willow Wight"
  },
  "drowned_sexton": {
    "name": "Drowned Sexton"
  },
  "coral_crab": {
    "name": "Coral Crab"
  },
  "kelp_hangman": {
    "name": "Kelp Hangman"
  },
  "bell_jelly": {
    "name": "Bell Jelly"
  },
  "tide_gargoyle": {
    "name": "Tide Gargoyle"
  },
  "sunken_squire": {
    "name": "Sunken Squire"
  },
  "abyss_angler": {
    "name": "Abyss Angler"
  },
  "silt_siren": {
    "name": "Silt Siren"
  },
  "anchor_brute": {
    "name": "Anchor Brute"
  },
  "crypt_octopus": {
    "name": "Crypt Octopus"
  },
  "salt_golem": {
    "name": "Salt Golem"
  },
  "bone_vulture": {
    "name": "Bone Vulture"
  },
  "ossuary_abbot": {
    "name": "Ossuary Abbot"
  },
  "crystal_scorpion": {
    "name": "Crystal Scorpion"
  },
  "marrow_drake": {
    "name": "Marrow Drake"
  },
  "salt_widow": {
    "name": "Salt Widow"
  },
  "reliquary_knight": {
    "name": "Reliquary Knight"
  },
  "skull_totem": {
    "name": "Skull Totem"
  },
  "brine_lich": {
    "name": "Brine Lich"
  },
  "femur_giant": {
    "name": "Femur Giant"
  },
  "tallow_ogre": {
    "name": "Tallow Ogre"
  },
  "kiln_toad": {
    "name": "Kiln Toad"
  },
  "candle_knight": {
    "name": "Candle Knight"
  },
  "anvil_beetle": {
    "name": "Anvil Beetle"
  },
  "wax_effigy": {
    "name": "Wax Effigy"
  },
  "cinder_wyrm": {
    "name": "Cinder Wyrm"
  },
  "foundry_golem": {
    "name": "Foundry Golem"
  },
  "wick_witch": {
    "name": "Wick Witch"
  },
  "smelter_brute": {
    "name": "Smelter Brute"
  },
  "ingot_mimic": {
    "name": "Ingot Mimic"
  },
  "chime_knight": {
    "name": "Chime Knight"
  },
  "gargoyle_cantor": {
    "name": "Gargoyle Cantor"
  },
  "bellhead_brute": {
    "name": "Bellhead Brute"
  },
  "rust_raven": {
    "name": "Rust Raven"
  },
  "organ_golem": {
    "name": "Organ Golem"
  },
  "censer_monk": {
    "name": "Censer Monk"
  },
  "choir_automaton": {
    "name": "Choir Automaton"
  },
  "tuning_fork_imp": {
    "name": "Tuning Fork Imp"
  },
  "requiem_knight": {
    "name": "Requiem Knight"
  },
  "bronze_lion": {
    "name": "Bronze Lion"
  },
  "fallen_paladin": {
    "name": "Fallen Paladin"
  },
  "halo_serpent": {
    "name": "Halo Serpent"
  },
  "throne_watcher": {
    "name": "Throne Watcher"
  },
  "ashen_seraph": {
    "name": "Ashen Seraph"
  },
  "void_pilgrim": {
    "name": "Void Pilgrim"
  },
  "marble_lion": {
    "name": "Marble Lion"
  },
  "lightless_angel": {
    "name": "Lightless Angel"
  },
  "chalice_golem": {
    "name": "Chalice Golem"
  },
  "eclipse_knight": {
    "name": "Eclipse Knight"
  },
  "archon_husk": {
    "name": "Archon Husk"
  }
}
`,"../content/text/enemySkills.json":`{
  "attack": { "name": "Attack" },
  "bite": { "name": "Bite" },
  "claw": { "name": "Claw" },
  "heavy_blow": { "name": "Heavy Blow" },
  "rending_slash": { "name": "Rending Slash" },
  "sweep": { "name": "Sweep" },
  "trample": { "name": "Trample" },
  "rampage": { "name": "Rampage" },
  "arrow": { "name": "Bone Arrow" },
  "volley": { "name": "Volley" },
  "venom_bite": { "name": "Venom Bite" },
  "toxic_cloud": { "name": "Toxic Cloud" },
  "spore_burst": { "name": "Spore Burst" },
  "lullaby": { "name": "Drowned Lullaby" },
  "blinding_glare": { "name": "Blinding Glare" },
  "paralyzing_sting": { "name": "Paralyzing Sting" },
  "maddening_wail": { "name": "Maddening Wail" },
  "curse_mark": { "name": "Curse Mark" },
  "petrify_gaze": { "name": "Salt Gaze" },
  "death_touch": { "name": "Last Rites" },
  "stunning_blow": { "name": "Stunning Blow" },
  "head_lock": { "name": "Skull Clamp" },
  "arm_lock": { "name": "Arm Shackle" },
  "leg_lock": { "name": "Leg Shackle" },
  "chain_lash": { "name": "Chain Lash" },
  "ember": { "name": "Ember" },
  "frost": { "name": "Frost" },
  "spark": { "name": "Spark" },
  "fire_wave": { "name": "Firestorm" },
  "ice_wave": { "name": "Blizzard" },
  "volt_wave": { "name": "Thunderhead" },
  "drain": { "name": "Drain" },
  "dark_hymn": { "name": "Dark Hymn" },
  "mend_ally": { "name": "Mend" },
  "rally": { "name": "Rally" },
  "harden": { "name": "Harden" },
  "ward_magic": { "name": "Ward" },
  "howl": { "name": "Howl" },
  "weaken": { "name": "Withering Breath" },
  "devour": { "name": "Devour" },
  "cataclysm": { "name": "Cataclysm" },
  "wait": { "name": "Watch" },
  "tongue_lash": { "name": "Tongue Lash" },
  "brine_spray": { "name": "Brine Spray" },
  "scald": { "name": "Scald" },
  "molten_spit": { "name": "Molten Spit" },
  "toll": { "name": "Toll" },
  "shrapnel": { "name": "Shrapnel" },
  "feather_storm": { "name": "Feather Storm" },
  "penance": { "name": "Penance" },
  "dust_wings": { "name": "Dust Wings" },
  "mimic_snap": { "name": "Snap Shut" },
  "thorn_bind": { "name": "Thorn Bind" },
  "leech_bite": { "name": "Leech Bite" },
  "antler_charge": { "name": "Antler Charge" },
  "rot_spores": { "name": "Rot Spores" },
  "peat_slam": { "name": "Peat Slam" },
  "strangle": { "name": "Strangle" },
  "willow_dirge": { "name": "Willow Dirge" },
  "anchor_swing": { "name": "Anchor Swing" },
  "ink_cloud": { "name": "Ink Cloud" },
  "tide_crush": { "name": "Tide Crush" },
  "siren_song": { "name": "Siren Song" },
  "salt_storm": { "name": "Salt Storm" },
  "bone_rain": { "name": "Bone Rain" },
  "crystal_sting": { "name": "Crystal Sting" },
  "lich_curse": { "name": "Lich Curse" },
  "wax_drench": { "name": "Wax Drench" },
  "cinder_breath": { "name": "Cinder Breath" },
  "furnace_blast": { "name": "Furnace Blast" },
  "anvil_drop": { "name": "Anvil Drop" },
  "chime_burst": { "name": "Chime Burst" },
  "dirge": { "name": "Dirge" },
  "clockwork_volley": { "name": "Clockwork Volley" },
  "bronze_roar": { "name": "Bronze Roar" },
  "holy_smite": { "name": "Holy Smite" },
  "eclipse": { "name": "Eclipse" },
  "judgment": { "name": "Judgment" },
  "watching_gaze": { "name": "Watching Gaze" },
  "wing_gale": { "name": "Wing Gale" }
}
`,"../content/text/items.json":`{
  "rat_tail": {
    "name": "Rat Tail",
    "desc": "Taken from a Candle Rat. Sells to the shop."
  },
  "wax_nub": {
    "name": "Wax Nub",
    "desc": "A rare find from a Candle Rat. Sells to the shop."
  },
  "hound_pelt": {
    "name": "Mossy Pelt",
    "desc": "Taken from a Moss Hound. Sells to the shop."
  },
  "hound_fang": {
    "name": "Hound Fang",
    "desc": "A rare find from a Moss Hound. Sells to the shop."
  },
  "novice_cord": {
    "name": "Knotted Cord",
    "desc": "Taken from a Hooded Novice. Sells to the shop."
  },
  "ash_bell": {
    "name": "Ash Bell",
    "desc": "A rare find from a Hooded Novice. Sells to the shop."
  },
  "wisp_glass": {
    "name": "Wisp Glass",
    "desc": "Taken from a Lantern Wisp. Sells to the shop."
  },
  "cold_ember": {
    "name": "Cold Ember",
    "desc": "A rare find from a Lantern Wisp. Sells to the shop."
  },
  "brittle_bone": {
    "name": "Brittle Bone",
    "desc": "Taken from a Bramble Archer. Sells to the shop."
  },
  "bramble_shaft": {
    "name": "Bramble Shaft",
    "desc": "A rare find from a Bramble Archer. Sells to the shop."
  },
  "crone_moss": {
    "name": "Crone Moss",
    "desc": "Taken from a Moss Crone. Sells to the shop."
  },
  "witch_vial": {
    "name": "Green Vial",
    "desc": "A rare find from a Moss Crone. Sells to the shop."
  },
  "mosshelm_crest": {
    "name": "Mosshelm Crest",
    "desc": "Proof of felling the Mosshelm Knight. Highly prized."
  },
  "coral_antler": {
    "name": "Coral Antler",
    "desc": "A rare piece of the Mosshelm Knight."
  },
  "thornback_spine": {
    "name": "Thornback Spine",
    "desc": "Proof of felling the Thornback Hound. Highly prized."
  },
  "thorn_hide": {
    "name": "Thorn Hide",
    "desc": "A rare piece of the Thornback Hound."
  },
  "reed_heart": {
    "name": "Reed Heart",
    "desc": "Taken from The Reed Mother. The shop will want this."
  },
  "moss_herb": {
    "name": "Cloister Moss",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bitter_root": {
    "name": "Bitter Root",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "green_slate": {
    "name": "Green Slate",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "candle_stub": {
    "name": "Candle Stub",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "root_wood": {
    "name": "Root Wood",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "amber_sap": {
    "name": "Amber Sap",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bilge_tail": {
    "name": "Bilge Tail",
    "desc": "Taken from a Bilge Rat. Sells to the shop."
  },
  "pearl_grit": {
    "name": "Pearl Grit",
    "desc": "A rare find from a Bilge Rat. Sells to the shop."
  },
  "hexer_salt": {
    "name": "Hexer Salt",
    "desc": "Taken from a Brine Hexer. Sells to the shop."
  },
  "tide_glass": {
    "name": "Tide Glass",
    "desc": "A rare find from a Brine Hexer. Sells to the shop."
  },
  "rusted_link": {
    "name": "Rusted Link",
    "desc": "Taken from a Chain Warden. Sells to the shop."
  },
  "warden_key": {
    "name": "Warden Key",
    "desc": "A rare find from a Chain Warden. Sells to the shop."
  },
  "crawler_leg": {
    "name": "Crawler Leg",
    "desc": "Taken from a Nave Crawler. Sells to the shop."
  },
  "crawler_eye": {
    "name": "Pale Eye",
    "desc": "A rare find from a Nave Crawler. Sells to the shop."
  },
  "drowned_glass": {
    "name": "Drowned Glass",
    "desc": "Taken from a Drowned Wisp. Sells to the shop."
  },
  "still_flame": {
    "name": "Still Flame",
    "desc": "A rare find from a Drowned Wisp. Sells to the shop."
  },
  "acolyte_beads": {
    "name": "Wet Beads",
    "desc": "Taken from a Tide Acolyte. Sells to the shop."
  },
  "tidal_censer": {
    "name": "Tidal Censer",
    "desc": "A rare find from a Tide Acolyte. Sells to the shop."
  },
  "tide_helm": {
    "name": "Tidewarden Helm",
    "desc": "Proof of felling the Tidewarden. Highly prized."
  },
  "brine_iron": {
    "name": "Brine Iron",
    "desc": "A rare piece of the Tidewarden."
  },
  "crone_tear": {
    "name": "Crone's Tear",
    "desc": "Proof of felling the Weeping Crone. Highly prized."
  },
  "weeping_veil": {
    "name": "Weeping Veil",
    "desc": "A rare piece of the Weeping Crone."
  },
  "bishop_mitre": {
    "name": "Drowned Mitre",
    "desc": "Taken from The Drowned Bishop. The shop will want this."
  },
  "nave_kelp": {
    "name": "Nave Kelp",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bell_lily": {
    "name": "Bell Lily",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "tide_stone": {
    "name": "Tide Stone",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "brine_crystal": {
    "name": "Brine Crystal",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "pew_oak": {
    "name": "Sunken Oak",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "drift_resin": {
    "name": "Drift Resin",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "salt_shard": {
    "name": "Salt Shard",
    "desc": "Taken from a Salt Sentinel. Sells to the shop."
  },
  "sentinel_core": {
    "name": "Sentinel Core",
    "desc": "A rare find from a Salt Sentinel. Sells to the shop."
  },
  "bone_leg": {
    "name": "Jointed Bone",
    "desc": "Taken from a Ossuary Crawler. Sells to the shop."
  },
  "skull_lamp": {
    "name": "Skull Lamp",
    "desc": "A rare find from a Ossuary Crawler. Sells to the shop."
  },
  "marrow_wax": {
    "name": "Marrow Wax",
    "desc": "Taken from a Marrow Acolyte. Sells to the shop."
  },
  "bone_rosary": {
    "name": "Bone Rosary",
    "desc": "A rare find from a Marrow Acolyte. Sells to the shop."
  },
  "salt_bone": {
    "name": "Salted Bone",
    "desc": "Taken from a Salt Archer. Sells to the shop."
  },
  "white_fletch": {
    "name": "White Fletching",
    "desc": "A rare find from a Salt Archer. Sells to the shop."
  },
  "salt_pelt": {
    "name": "Salt-Stiff Pelt",
    "desc": "Taken from a Ossuary Hound. Sells to the shop."
  },
  "grave_fang": {
    "name": "Grave Fang",
    "desc": "A rare find from a Ossuary Hound. Sells to the shop."
  },
  "hex_salt": {
    "name": "Bitter Salt",
    "desc": "Taken from a Salt Hexer. Sells to the shop."
  },
  "salt_eye": {
    "name": "Salt Eye",
    "desc": "A rare find from a Salt Hexer. Sells to the shop."
  },
  "salted_plume": {
    "name": "Salted Plume",
    "desc": "Proof of felling the Salted Knight. Highly prized."
  },
  "knight_salt": {
    "name": "Knight's Salt",
    "desc": "A rare piece of the Salted Knight."
  },
  "gaoler_ring": {
    "name": "Gaoler's Ring",
    "desc": "Proof of felling the The Gaoler. Highly prized."
  },
  "iron_tongue": {
    "name": "Iron Tongue",
    "desc": "A rare piece of the The Gaoler."
  },
  "abbess_veil": {
    "name": "Salt Veil",
    "desc": "Taken from The Salt Abbess. The shop will want this."
  },
  "salt_bloom": {
    "name": "Salt Bloom",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bone_moss": {
    "name": "Bone Moss",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "rock_salt": {
    "name": "Rock Salt",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "marrow_ore": {
    "name": "Marrow Ore",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "petrified_wood": {
    "name": "Petrified Wood",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "white_resin": {
    "name": "White Resin",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "tallow_tail": {
    "name": "Tallow Tail",
    "desc": "Taken from a Tallow Rat. Sells to the shop."
  },
  "melted_bell": {
    "name": "Melted Bell",
    "desc": "A rare find from a Tallow Rat. Sells to the shop."
  },
  "wick_cord": {
    "name": "Wick Cord",
    "desc": "Taken from a Wick Cultist. Sells to the shop."
  },
  "ash_mask": {
    "name": "Ash Mask",
    "desc": "A rare find from a Wick Cultist. Sells to the shop."
  },
  "furnace_glass": {
    "name": "Furnace Glass",
    "desc": "Taken from a Foundry Wisp. Sells to the shop."
  },
  "living_flame": {
    "name": "Living Flame",
    "desc": "A rare find from a Foundry Wisp. Sells to the shop."
  },
  "hot_link": {
    "name": "Hot Link",
    "desc": "Taken from a Foundry Warden. Sells to the shop."
  },
  "foundry_key": {
    "name": "Foundry Key",
    "desc": "A rare find from a Foundry Warden. Sells to the shop."
  },
  "tallow_lump": {
    "name": "Tallow Lump",
    "desc": "Taken from a Tallow Crone. Sells to the shop."
  },
  "crone_ladle": {
    "name": "Crone's Ladle",
    "desc": "A rare find from a Tallow Crone. Sells to the shop."
  },
  "wax_plate": {
    "name": "Wax Plate",
    "desc": "Taken from a Wax Sentinel. Sells to the shop."
  },
  "sentinel_wick": {
    "name": "Sentinel Wick",
    "desc": "A rare find from a Wax Sentinel. Sells to the shop."
  },
  "spinner_silk": {
    "name": "Waxen Silk",
    "desc": "Proof of felling the Wax Spinner. Highly prized."
  },
  "spinner_fang": {
    "name": "Spinner Fang",
    "desc": "A rare piece of the Wax Spinner."
  },
  "abbot_candle": {
    "name": "Abbot's Candle",
    "desc": "Proof of felling the Candle Abbot. Highly prized."
  },
  "tallow_crown": {
    "name": "Tallow Crown",
    "desc": "A rare piece of the Candle Abbot."
  },
  "engine_heart": {
    "name": "Engine Heart",
    "desc": "Taken from The Wick Engine. The shop will want this."
  },
  "ash_lily": {
    "name": "Ash Lily",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "ember_seed": {
    "name": "Ember Seed",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "slag_iron": {
    "name": "Slag Iron",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "tallow_vein": {
    "name": "Tallow Vein",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "charred_beam": {
    "name": "Charred Beam",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "wick_reed": {
    "name": "Wick Reed",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "rust_plate": {
    "name": "Rust Plate",
    "desc": "Taken from a Choir Knight. Sells to the shop."
  },
  "choir_plume": {
    "name": "Choir Plume",
    "desc": "A rare find from a Choir Knight. Sells to the shop."
  },
  "bell_bone": {
    "name": "Bell Bone",
    "desc": "Taken from a Bell Archer. Sells to the shop."
  },
  "iron_fletch": {
    "name": "Iron Fletching",
    "desc": "A rare find from a Bell Archer. Sells to the shop."
  },
  "rust_dust": {
    "name": "Rust Dust",
    "desc": "Taken from a Rust Hexer. Sells to the shop."
  },
  "hex_bell": {
    "name": "Hex Bell",
    "desc": "A rare find from a Rust Hexer. Sells to the shop."
  },
  "iron_pelt": {
    "name": "Iron Pelt",
    "desc": "Taken from a Iron Hound. Sells to the shop."
  },
  "iron_fang": {
    "name": "Iron Fang",
    "desc": "A rare find from a Iron Hound. Sells to the shop."
  },
  "pipe_leg": {
    "name": "Pipe Leg",
    "desc": "Taken from a Choir Crawler. Sells to the shop."
  },
  "choir_eye": {
    "name": "Choir Eye",
    "desc": "A rare find from a Choir Crawler. Sells to the shop."
  },
  "cantor_beads": {
    "name": "Iron Beads",
    "desc": "Taken from a Hollow Cantor. Sells to the shop."
  },
  "hymnal_page": {
    "name": "Hymnal Page",
    "desc": "A rare find from a Hollow Cantor. Sells to the shop."
  },
  "great_clapper": {
    "name": "Great Clapper",
    "desc": "Proof of felling the Bell Colossus. Highly prized."
  },
  "bell_bronze": {
    "name": "Bell Bronze",
    "desc": "A rare piece of the Bell Colossus."
  },
  "requiem_lamp": {
    "name": "Requiem Lamp",
    "desc": "Proof of felling the Requiem Wraith. Highly prized."
  },
  "grave_wick": {
    "name": "Grave Wick",
    "desc": "A rare piece of the Requiem Wraith."
  },
  "choir_baton": {
    "name": "Choirmaster's Baton",
    "desc": "Taken from The Choirmaster. The shop will want this."
  },
  "rust_thistle": {
    "name": "Rust Thistle",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bell_moss": {
    "name": "Bell Moss",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "bellmetal_ore": {
    "name": "Bellmetal Ore",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "red_iron": {
    "name": "Red Iron",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "organ_pine": {
    "name": "Organ Pine",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "iron_bark": {
    "name": "Iron Bark",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "halo_link": {
    "name": "Halo Link",
    "desc": "Taken from a Haloed Warden. Sells to the shop."
  },
  "warden_halo": {
    "name": "Warden's Halo",
    "desc": "A rare find from a Haloed Warden. Sells to the shop."
  },
  "starved_hair": {
    "name": "Starved Hair",
    "desc": "Taken from a Starved Crone. Sells to the shop."
  },
  "void_vial": {
    "name": "Void Vial",
    "desc": "A rare find from a Starved Crone. Sells to the shop."
  },
  "pilgrim_ash": {
    "name": "Pilgrim Ash",
    "desc": "Taken from a Unhaloed Pilgrim. Sells to the shop."
  },
  "broken_halo": {
    "name": "Broken Halo",
    "desc": "A rare find from a Unhaloed Pilgrim. Sells to the shop."
  },
  "husk_shell": {
    "name": "Husk Shell",
    "desc": "Taken from a Seraph Husk. Sells to the shop."
  },
  "seraph_feather": {
    "name": "Seraph Feather",
    "desc": "A rare find from a Seraph Husk. Sells to the shop."
  },
  "eater_tooth": {
    "name": "Eater Tooth",
    "desc": "Taken from a Halo-Eater. Sells to the shop."
  },
  "light_gland": {
    "name": "Light Gland",
    "desc": "A rare find from a Halo-Eater. Sells to the shop."
  },
  "fallen_glass": {
    "name": "Fallen Glass",
    "desc": "Taken from a Fallen Light. Sells to the shop."
  },
  "pure_light": {
    "name": "Pure Light",
    "desc": "A rare find from a Fallen Light. Sells to the shop."
  },
  "unborn_reed": {
    "name": "Unborn Reed",
    "desc": "Proof of felling the Mother Unborn. Highly prized."
  },
  "violet_seed": {
    "name": "Violet Seed",
    "desc": "A rare piece of the Mother Unborn."
  },
  "censer_gear": {
    "name": "Censer Gear",
    "desc": "Proof of felling the Censer Engine. Highly prized."
  },
  "halo_piston": {
    "name": "Halo Piston",
    "desc": "A rare piece of the Censer Engine."
  },
  "saint_halo": {
    "name": "Saint's Halo",
    "desc": "Taken from The Unhaloed Saint. The shop will want this."
  },
  "halo_petal": {
    "name": "Halo Petal",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "star_moss": {
    "name": "Star Moss",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "haloglass": {
    "name": "Haloglass",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "void_ore": {
    "name": "Void Ore",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "inverted_ash": {
    "name": "Inverted Ash",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "light_sap": {
    "name": "Light Sap",
    "desc": "Gathered in the labyrinth. Sells to the shop."
  },
  "tonic": {
    "name": "Fen Tonic",
    "desc": "Restores 60 HP to one ally."
  },
  "draught": {
    "name": "Brine Draught",
    "desc": "Restores 220 HP to one ally."
  },
  "elixir": {
    "name": "Saint's Elixir",
    "desc": "Restores 700 HP to one ally."
  },
  "ether": {
    "name": "Ether Salts",
    "desc": "Restores 25 TP to one ally."
  },
  "ether_plus": {
    "name": "Clear Salts",
    "desc": "Restores 80 TP to one ally."
  },
  "poultice": {
    "name": "Mire Poultice",
    "desc": "Cures one ally's ailment. In battle only."
  },
  "unbinder": {
    "name": "Loosening Oil",
    "desc": "Frees one ally's binds. In battle only."
  },
  "phoenix_wax": {
    "name": "Smelling Salts",
    "desc": "Revives a fallen ally with some HP."
  },
  "lantern_thread": {
    "name": "Lantern Thread",
    "desc": "Follow it home: returns the party to town. Not in battle."
  },
  "smoke_bell": {
    "name": "Smoke Bell",
    "desc": "Lets the party slip away from a fight that allows escape."
  },
  "s1_sword": {
    "name": "Rusted Blade",
    "desc": "Sword. ATK 9."
  },
  "s1_axe": {
    "name": "Rusted Axe",
    "desc": "Axe. ATK 10."
  },
  "s1_mace": {
    "name": "Rusted Mace",
    "desc": "Mace. ATK 9, formula ATK 2."
  },
  "s1_staff": {
    "name": "Rusted Staff",
    "desc": "Staff. ATK 5, formula ATK 9."
  },
  "s1_bow": {
    "name": "Rusted Bow",
    "desc": "Bow. ATK 8."
  },
  "s1_whip": {
    "name": "Rusted Lash",
    "desc": "Whip. ATK 7."
  },
  "s1_katana": {
    "name": "Rusted Katana",
    "desc": "Katana. ATK 10."
  },
  "s1_crossbow": {
    "name": "Rusted Arbalest",
    "desc": "Crossbow. ATK 11."
  },
  "s1_heavy": {
    "name": "Rusted Mail",
    "desc": "Heavy armor. DEF 7, formula DEF 3."
  },
  "s1_light": {
    "name": "Rusted Jerkin",
    "desc": "Light armor. DEF 5, formula DEF 4."
  },
  "s1_robe": {
    "name": "Rusted Vestment",
    "desc": "Robe armor. DEF 3, formula DEF 6."
  },
  "s1b_sword": {
    "name": "Moss-Iron Blade",
    "desc": "Sword. ATK 12."
  },
  "s1b_axe": {
    "name": "Moss-Iron Axe",
    "desc": "Axe. ATK 14."
  },
  "s1b_mace": {
    "name": "Moss-Iron Mace",
    "desc": "Mace. ATK 13, formula ATK 2."
  },
  "s1b_staff": {
    "name": "Moss-Iron Staff",
    "desc": "Staff. ATK 7, formula ATK 12."
  },
  "s1b_bow": {
    "name": "Moss-Iron Bow",
    "desc": "Bow. ATK 10."
  },
  "s1b_whip": {
    "name": "Moss-Iron Lash",
    "desc": "Whip. ATK 10."
  },
  "s1b_katana": {
    "name": "Moss-Iron Katana",
    "desc": "Katana. ATK 13."
  },
  "s1b_crossbow": {
    "name": "Moss-Iron Arbalest",
    "desc": "Crossbow. ATK 14."
  },
  "s1b_heavy": {
    "name": "Moss-Iron Plate",
    "desc": "Heavy armor. DEF 9, formula DEF 3."
  },
  "s1b_light": {
    "name": "Moss-Iron Coat",
    "desc": "Light armor. DEF 7, formula DEF 5."
  },
  "s1b_robe": {
    "name": "Moss-Iron Robe",
    "desc": "Robe armor. DEF 4, formula DEF 8."
  },
  "pilgrim_ring": {
    "name": "Pilgrim's Ring",
    "desc": "A plain iron ring. Max HP +12."
  },
  "miner_rosary": {
    "name": "Miner's Rosary",
    "desc": "Beads of green slate. Luck +3, TP +6."
  },
  "s2_sword": {
    "name": "Brine Blade",
    "desc": "Sword. ATK 16."
  },
  "s2_axe": {
    "name": "Brine Axe",
    "desc": "Axe. ATK 18."
  },
  "s2_mace": {
    "name": "Brine Mace",
    "desc": "Mace. ATK 17, formula ATK 3."
  },
  "s2_staff": {
    "name": "Brine Staff",
    "desc": "Staff. ATK 9, formula ATK 16."
  },
  "s2_bow": {
    "name": "Brine Bow",
    "desc": "Bow. ATK 14."
  },
  "s2_whip": {
    "name": "Brine Lash",
    "desc": "Whip. ATK 13."
  },
  "s2_katana": {
    "name": "Brine Katana",
    "desc": "Katana. ATK 18."
  },
  "s2_crossbow": {
    "name": "Brine Arbalest",
    "desc": "Crossbow. ATK 19."
  },
  "s2_heavy": {
    "name": "Brine Mail",
    "desc": "Heavy armor. DEF 11, formula DEF 4."
  },
  "s2_light": {
    "name": "Brine Jerkin",
    "desc": "Light armor. DEF 9, formula DEF 6."
  },
  "s2_robe": {
    "name": "Brine Vestment",
    "desc": "Robe armor. DEF 5, formula DEF 10."
  },
  "s2b_sword": {
    "name": "Tidewrought Blade",
    "desc": "Sword. ATK 21."
  },
  "s2b_axe": {
    "name": "Tidewrought Axe",
    "desc": "Axe. ATK 24."
  },
  "s2b_mace": {
    "name": "Tidewrought Mace",
    "desc": "Mace. ATK 22, formula ATK 4."
  },
  "s2b_staff": {
    "name": "Tidewrought Staff",
    "desc": "Staff. ATK 12, formula ATK 21."
  },
  "s2b_bow": {
    "name": "Tidewrought Bow",
    "desc": "Bow. ATK 18."
  },
  "s2b_whip": {
    "name": "Tidewrought Lash",
    "desc": "Whip. ATK 17."
  },
  "s2b_katana": {
    "name": "Tidewrought Katana",
    "desc": "Katana. ATK 24."
  },
  "s2b_crossbow": {
    "name": "Tidewrought Arbalest",
    "desc": "Crossbow. ATK 25."
  },
  "s2b_heavy": {
    "name": "Tidewrought Plate",
    "desc": "Heavy armor. DEF 15, formula DEF 6."
  },
  "s2b_light": {
    "name": "Tidewrought Coat",
    "desc": "Light armor. DEF 11, formula DEF 8."
  },
  "s2b_robe": {
    "name": "Tidewrought Robe",
    "desc": "Robe armor. DEF 7, formula DEF 13."
  },
  "tide_charm": {
    "name": "Tide Charm",
    "desc": "Cool to the touch. Ice damage taken -25%."
  },
  "bell_pendant": {
    "name": "Bell Pendant",
    "desc": "Rings faintly before danger. Agility +6."
  },
  "s3_sword": {
    "name": "Saltsteel Blade",
    "desc": "Sword. ATK 28."
  },
  "s3_axe": {
    "name": "Saltsteel Axe",
    "desc": "Axe. ATK 32."
  },
  "s3_mace": {
    "name": "Saltsteel Mace",
    "desc": "Mace. ATK 30, formula ATK 6."
  },
  "s3_staff": {
    "name": "Saltsteel Staff",
    "desc": "Staff. ATK 15, formula ATK 28."
  },
  "s3_bow": {
    "name": "Saltsteel Bow",
    "desc": "Bow. ATK 24."
  },
  "s3_whip": {
    "name": "Saltsteel Lash",
    "desc": "Whip. ATK 23."
  },
  "s3_katana": {
    "name": "Saltsteel Katana",
    "desc": "Katana. ATK 32."
  },
  "s3_crossbow": {
    "name": "Saltsteel Arbalest",
    "desc": "Crossbow. ATK 34."
  },
  "s3_heavy": {
    "name": "Saltsteel Mail",
    "desc": "Heavy armor. DEF 19, formula DEF 7."
  },
  "s3_light": {
    "name": "Saltsteel Jerkin",
    "desc": "Light armor. DEF 15, formula DEF 11."
  },
  "s3_robe": {
    "name": "Saltsteel Vestment",
    "desc": "Robe armor. DEF 9, formula DEF 18."
  },
  "s3b_sword": {
    "name": "Ossuary Blade",
    "desc": "Sword. ATK 37."
  },
  "s3b_axe": {
    "name": "Ossuary Axe",
    "desc": "Axe. ATK 43."
  },
  "s3b_mace": {
    "name": "Ossuary Mace",
    "desc": "Mace. ATK 39, formula ATK 7."
  },
  "s3b_staff": {
    "name": "Ossuary Staff",
    "desc": "Staff. ATK 21, formula ATK 37."
  },
  "s3b_bow": {
    "name": "Ossuary Bow",
    "desc": "Bow. ATK 32."
  },
  "s3b_whip": {
    "name": "Ossuary Lash",
    "desc": "Whip. ATK 30."
  },
  "s3b_katana": {
    "name": "Ossuary Katana",
    "desc": "Katana. ATK 42."
  },
  "s3b_crossbow": {
    "name": "Ossuary Arbalest",
    "desc": "Crossbow. ATK 45."
  },
  "s3b_heavy": {
    "name": "Ossuary Plate",
    "desc": "Heavy armor. DEF 25, formula DEF 10."
  },
  "s3b_light": {
    "name": "Ossuary Coat",
    "desc": "Light armor. DEF 19, formula DEF 14."
  },
  "s3b_robe": {
    "name": "Ossuary Robe",
    "desc": "Robe armor. DEF 12, formula DEF 23."
  },
  "salt_amulet": {
    "name": "Salt Amulet",
    "desc": "Wards off rot. Fire damage taken -25%."
  },
  "marrow_band": {
    "name": "Marrow Band",
    "desc": "Bone set in silver. Strength +8."
  },
  "s4_sword": {
    "name": "Tallow-Forged Blade",
    "desc": "Sword. ATK 50."
  },
  "s4_axe": {
    "name": "Tallow-Forged Axe",
    "desc": "Axe. ATK 57."
  },
  "s4_mace": {
    "name": "Tallow-Forged Mace",
    "desc": "Mace. ATK 52, formula ATK 10."
  },
  "s4_staff": {
    "name": "Tallow-Forged Staff",
    "desc": "Staff. ATK 27, formula ATK 50."
  },
  "s4_bow": {
    "name": "Tallow-Forged Bow",
    "desc": "Bow. ATK 42."
  },
  "s4_whip": {
    "name": "Tallow-Forged Lash",
    "desc": "Whip. ATK 40."
  },
  "s4_katana": {
    "name": "Tallow-Forged Katana",
    "desc": "Katana. ATK 56."
  },
  "s4_crossbow": {
    "name": "Tallow-Forged Arbalest",
    "desc": "Crossbow. ATK 60."
  },
  "s4_heavy": {
    "name": "Tallow-Forged Mail",
    "desc": "Heavy armor. DEF 33, formula DEF 13."
  },
  "s4_light": {
    "name": "Tallow-Forged Jerkin",
    "desc": "Light armor. DEF 25, formula DEF 19."
  },
  "s4_robe": {
    "name": "Tallow-Forged Vestment",
    "desc": "Robe armor. DEF 15, formula DEF 30."
  },
  "s4b_sword": {
    "name": "Wickbright Blade",
    "desc": "Sword. ATK 66."
  },
  "s4b_axe": {
    "name": "Wickbright Axe",
    "desc": "Axe. ATK 76."
  },
  "s4b_mace": {
    "name": "Wickbright Mace",
    "desc": "Mace. ATK 70, formula ATK 13."
  },
  "s4b_staff": {
    "name": "Wickbright Staff",
    "desc": "Staff. ATK 36, formula ATK 66."
  },
  "s4b_bow": {
    "name": "Wickbright Bow",
    "desc": "Bow. ATK 56."
  },
  "s4b_whip": {
    "name": "Wickbright Lash",
    "desc": "Whip. ATK 53."
  },
  "s4b_katana": {
    "name": "Wickbright Katana",
    "desc": "Katana. ATK 74."
  },
  "s4b_crossbow": {
    "name": "Wickbright Arbalest",
    "desc": "Crossbow. ATK 80."
  },
  "s4b_heavy": {
    "name": "Wickbright Plate",
    "desc": "Heavy armor. DEF 43, formula DEF 17."
  },
  "s4b_light": {
    "name": "Wickbright Coat",
    "desc": "Light armor. DEF 33, formula DEF 25."
  },
  "s4b_robe": {
    "name": "Wickbright Robe",
    "desc": "Robe armor. DEF 20, formula DEF 40."
  },
  "wax_seal": {
    "name": "Wax Seal",
    "desc": "Pressed with an unknown crest. Volt damage taken -25%."
  },
  "wick_circlet": {
    "name": "Wick Circlet",
    "desc": "Still smouldering. Technique +10."
  },
  "s5_sword": {
    "name": "Choir-Iron Blade",
    "desc": "Sword. ATK 88."
  },
  "s5_axe": {
    "name": "Choir-Iron Axe",
    "desc": "Axe. ATK 101."
  },
  "s5_mace": {
    "name": "Choir-Iron Mace",
    "desc": "Mace. ATK 93, formula ATK 18."
  },
  "s5_staff": {
    "name": "Choir-Iron Staff",
    "desc": "Staff. ATK 48, formula ATK 88."
  },
  "s5_bow": {
    "name": "Choir-Iron Bow",
    "desc": "Bow. ATK 75."
  },
  "s5_whip": {
    "name": "Choir-Iron Lash",
    "desc": "Whip. ATK 70."
  },
  "s5_katana": {
    "name": "Choir-Iron Katana",
    "desc": "Katana. ATK 99."
  },
  "s5_crossbow": {
    "name": "Choir-Iron Arbalest",
    "desc": "Crossbow. ATK 106."
  },
  "s5_heavy": {
    "name": "Choir-Iron Mail",
    "desc": "Heavy armor. DEF 56, formula DEF 22."
  },
  "s5_light": {
    "name": "Choir-Iron Jerkin",
    "desc": "Light armor. DEF 43, formula DEF 33."
  },
  "s5_robe": {
    "name": "Choir-Iron Vestment",
    "desc": "Robe armor. DEF 26, formula DEF 52."
  },
  "s5b_sword": {
    "name": "Bellmetal Blade",
    "desc": "Sword. ATK 117."
  },
  "s5b_axe": {
    "name": "Bellmetal Axe",
    "desc": "Axe. ATK 135."
  },
  "s5b_mace": {
    "name": "Bellmetal Mace",
    "desc": "Mace. ATK 123, formula ATK 23."
  },
  "s5b_staff": {
    "name": "Bellmetal Staff",
    "desc": "Staff. ATK 64, formula ATK 117."
  },
  "s5b_bow": {
    "name": "Bellmetal Bow",
    "desc": "Bow. ATK 100."
  },
  "s5b_whip": {
    "name": "Bellmetal Lash",
    "desc": "Whip. ATK 94."
  },
  "s5b_katana": {
    "name": "Bellmetal Katana",
    "desc": "Katana. ATK 131."
  },
  "s5b_crossbow": {
    "name": "Bellmetal Arbalest",
    "desc": "Crossbow. ATK 141."
  },
  "s5b_heavy": {
    "name": "Bellmetal Plate",
    "desc": "Heavy armor. DEF 74, formula DEF 28."
  },
  "s5b_light": {
    "name": "Bellmetal Coat",
    "desc": "Light armor. DEF 57, formula DEF 43."
  },
  "s5b_robe": {
    "name": "Bellmetal Robe",
    "desc": "Robe armor. DEF 34, formula DEF 68."
  },
  "iron_hymnal": {
    "name": "Iron Hymnal",
    "desc": "Pages of beaten tin. Max HP +60, Vitality +8."
  },
  "clapper_charm": {
    "name": "Clapper Charm",
    "desc": "A tiny bell clapper. Accuracy +10, critical +5."
  },
  "s6_sword": {
    "name": "Haloglass Blade",
    "desc": "Sword. ATK 156."
  },
  "s6_axe": {
    "name": "Haloglass Axe",
    "desc": "Axe. ATK 179."
  },
  "s6_mace": {
    "name": "Haloglass Mace",
    "desc": "Mace. ATK 164, formula ATK 31."
  },
  "s6_staff": {
    "name": "Haloglass Staff",
    "desc": "Staff. ATK 86, formula ATK 156."
  },
  "s6_bow": {
    "name": "Haloglass Bow",
    "desc": "Bow. ATK 132."
  },
  "s6_whip": {
    "name": "Haloglass Lash",
    "desc": "Whip. ATK 125."
  },
  "s6_katana": {
    "name": "Haloglass Katana",
    "desc": "Katana. ATK 175."
  },
  "s6_crossbow": {
    "name": "Haloglass Arbalest",
    "desc": "Crossbow. ATK 187."
  },
  "s6_heavy": {
    "name": "Haloglass Mail",
    "desc": "Heavy armor. DEF 97, formula DEF 37."
  },
  "s6_light": {
    "name": "Haloglass Jerkin",
    "desc": "Light armor. DEF 74, formula DEF 56."
  },
  "s6_robe": {
    "name": "Haloglass Vestment",
    "desc": "Robe armor. DEF 45, formula DEF 89."
  },
  "s6b_sword": {
    "name": "Unhallowed Blade",
    "desc": "Sword. ATK 207."
  },
  "s6b_axe": {
    "name": "Unhallowed Axe",
    "desc": "Axe. ATK 238."
  },
  "s6b_mace": {
    "name": "Unhallowed Mace",
    "desc": "Mace. ATK 218, formula ATK 41."
  },
  "s6b_staff": {
    "name": "Unhallowed Staff",
    "desc": "Staff. ATK 114, formula ATK 207."
  },
  "s6b_bow": {
    "name": "Unhallowed Bow",
    "desc": "Bow. ATK 176."
  },
  "s6b_whip": {
    "name": "Unhallowed Lash",
    "desc": "Whip. ATK 166."
  },
  "s6b_katana": {
    "name": "Unhallowed Katana",
    "desc": "Katana. ATK 232."
  },
  "s6b_crossbow": {
    "name": "Unhallowed Arbalest",
    "desc": "Crossbow. ATK 249."
  },
  "s6b_heavy": {
    "name": "Unhallowed Plate",
    "desc": "Heavy armor. DEF 127, formula DEF 49."
  },
  "s6b_light": {
    "name": "Unhallowed Coat",
    "desc": "Light armor. DEF 97, formula DEF 73."
  },
  "s6b_robe": {
    "name": "Unhallowed Robe",
    "desc": "Robe armor. DEF 58, formula DEF 117."
  },
  "halo_fragment": {
    "name": "Halo Fragment",
    "desc": "A shard of the fallen ring. All elements taken -15%."
  },
  "saint_tear": {
    "name": "Saint's Tear",
    "desc": "It never dries. All stats +6."
  },
  "candle_rat_rare": {
    "name": "Candle Rat Cinder Heart",
    "desc": "A pristine find from a Candle Rat. Only taken when it falls a certain way."
  },
  "moss_hound_rare": {
    "name": "Moss Hound Rooted Foot",
    "desc": "A pristine find from a Moss Hound. Only taken when it falls a certain way."
  },
  "hooded_novice_rare": {
    "name": "Hooded Novice Severed Sinew",
    "desc": "A pristine find from a Hooded Novice. Only taken when it falls a certain way."
  },
  "lantern_wisp_rare": {
    "name": "Lantern Wisp Quickened Heart",
    "desc": "A pristine find from a Lantern Wisp. Only taken when it falls a certain way."
  },
  "bramble_archer_rare": {
    "name": "Bramble Archer Dreaming Eye",
    "desc": "A pristine find from a Bramble Archer. Only taken when it falls a certain way."
  },
  "moss_crone_rare": {
    "name": "Moss Crone Cinder Heart",
    "desc": "A pristine find from a Moss Crone. Only taken when it falls a certain way."
  },
  "mosshelm_knight_rare": {
    "name": "Mosshelm Knight Silent Tongue",
    "desc": "A pristine find from a Mosshelm Knight. Only taken when it falls a certain way."
  },
  "thornback_hound_rare": {
    "name": "Thornback Hound Venom Sac",
    "desc": "A pristine find from a Thornback Hound. Only taken when it falls a certain way."
  },
  "bilge_rat_rare": {
    "name": "Bilge Rat Storm Heart",
    "desc": "A pristine find from a Bilge Rat. Only taken when it falls a certain way."
  },
  "brine_hexer_rare": {
    "name": "Brine Hexer Stilled Hand",
    "desc": "A pristine find from a Brine Hexer. Only taken when it falls a certain way."
  },
  "chain_warden_rare": {
    "name": "Chain Warden Storm Heart",
    "desc": "A pristine find from a Chain Warden. Only taken when it falls a certain way."
  },
  "nave_crawler_rare": {
    "name": "Nave Crawler Quickened Heart",
    "desc": "A pristine find from a Nave Crawler. Only taken when it falls a certain way."
  },
  "drowned_wisp_rare": {
    "name": "Drowned Wisp Numb Nerve",
    "desc": "A pristine find from a Drowned Wisp. Only taken when it falls a certain way."
  },
  "tide_acolyte_rare": {
    "name": "Tide Acolyte Cinder Heart",
    "desc": "A pristine find from a Tide Acolyte. Only taken when it falls a certain way."
  },
  "tidewarden_rare": {
    "name": "Tidewarden Storm Heart",
    "desc": "A pristine find from a Tidewarden. Only taken when it falls a certain way."
  },
  "weeping_crone_rare": {
    "name": "Weeping Crone Cinder Heart",
    "desc": "A pristine find from a Weeping Crone. Only taken when it falls a certain way."
  },
  "salt_sentinel_rare": {
    "name": "Salt Sentinel Storm Heart",
    "desc": "A pristine find from a Salt Sentinel. Only taken when it falls a certain way."
  },
  "ossuary_crawler_rare": {
    "name": "Ossuary Crawler Clouded Eye",
    "desc": "A pristine find from a Ossuary Crawler. Only taken when it falls a certain way."
  },
  "marrow_acolyte_rare": {
    "name": "Marrow Acolyte Cinder Heart",
    "desc": "A pristine find from a Marrow Acolyte. Only taken when it falls a certain way."
  },
  "salt_archer_rare": {
    "name": "Salt Archer Quickened Heart",
    "desc": "A pristine find from a Salt Archer. Only taken when it falls a certain way."
  },
  "ossuary_hound_rare": {
    "name": "Ossuary Hound Rooted Foot",
    "desc": "A pristine find from a Ossuary Hound. Only taken when it falls a certain way."
  },
  "salt_hexer_rare": {
    "name": "Salt Hexer Cinder Heart",
    "desc": "A pristine find from a Salt Hexer. Only taken when it falls a certain way."
  },
  "salted_knight_rare": {
    "name": "Salted Knight Dreaming Eye",
    "desc": "A pristine find from a Salted Knight. Only taken when it falls a certain way."
  },
  "the_gaoler_rare": {
    "name": "Gaoler Silent Tongue",
    "desc": "A pristine find from a Gaoler. Only taken when it falls a certain way."
  },
  "tallow_rat_rare": {
    "name": "Tallow Rat Rime Heart",
    "desc": "A pristine find from a Tallow Rat. Only taken when it falls a certain way."
  },
  "wick_cultist_rare": {
    "name": "Wick Cultist Venom Sac",
    "desc": "A pristine find from a Wick Cultist. Only taken when it falls a certain way."
  },
  "foundry_wisp_rare": {
    "name": "Foundry Wisp Rime Heart",
    "desc": "A pristine find from a Foundry Wisp. Only taken when it falls a certain way."
  },
  "foundry_warden_rare": {
    "name": "Foundry Warden Quickened Heart",
    "desc": "A pristine find from a Foundry Warden. Only taken when it falls a certain way."
  },
  "tallow_crone_rare": {
    "name": "Tallow Crone Stilled Hand",
    "desc": "A pristine find from a Tallow Crone. Only taken when it falls a certain way."
  },
  "wax_sentinel_rare": {
    "name": "Wax Sentinel Cinder Heart",
    "desc": "A pristine find from a Wax Sentinel. Only taken when it falls a certain way."
  },
  "wax_spinner_rare": {
    "name": "Wax Spinner Cinder Heart",
    "desc": "A pristine find from a Wax Spinner. Only taken when it falls a certain way."
  },
  "candle_abbot_rare": {
    "name": "Candle Abbot Rime Heart",
    "desc": "A pristine find from a Candle Abbot. Only taken when it falls a certain way."
  },
  "choir_knight_rare": {
    "name": "Choir Knight Storm Heart",
    "desc": "A pristine find from a Choir Knight. Only taken when it falls a certain way."
  },
  "bell_archer_rare": {
    "name": "Bell Archer Numb Nerve",
    "desc": "A pristine find from a Bell Archer. Only taken when it falls a certain way."
  },
  "rust_hexer_rare": {
    "name": "Rust Hexer Rime Heart",
    "desc": "A pristine find from a Rust Hexer. Only taken when it falls a certain way."
  },
  "iron_hound_rare": {
    "name": "Iron Hound Quickened Heart",
    "desc": "A pristine find from a Iron Hound. Only taken when it falls a certain way."
  },
  "choir_crawler_rare": {
    "name": "Choir Crawler Clouded Eye",
    "desc": "A pristine find from a Choir Crawler. Only taken when it falls a certain way."
  },
  "hollow_cantor_rare": {
    "name": "Hollow Cantor Cinder Heart",
    "desc": "A pristine find from a Hollow Cantor. Only taken when it falls a certain way."
  },
  "bell_colossus_rare": {
    "name": "Bell Colossus Storm Heart",
    "desc": "A pristine find from a Bell Colossus. Only taken when it falls a certain way."
  },
  "requiem_wraith_rare": {
    "name": "Requiem Wraith Cinder Heart",
    "desc": "A pristine find from a Requiem Wraith. Only taken when it falls a certain way."
  },
  "haloed_warden_rare": {
    "name": "Haloed Warden Cinder Heart",
    "desc": "A pristine find from a Haloed Warden. Only taken when it falls a certain way."
  },
  "starved_crone_rare": {
    "name": "Starved Crone Rooted Foot",
    "desc": "A pristine find from a Starved Crone. Only taken when it falls a certain way."
  },
  "unhaloed_pilgrim_rare": {
    "name": "Unhaloed Pilgrim Rime Heart",
    "desc": "A pristine find from a Unhaloed Pilgrim. Only taken when it falls a certain way."
  },
  "seraph_husk_rare": {
    "name": "Seraph Husk Quickened Heart",
    "desc": "A pristine find from a Seraph Husk. Only taken when it falls a certain way."
  },
  "halo_eater_rare": {
    "name": "Halo-Eater Dreaming Eye",
    "desc": "A pristine find from a Halo-Eater. Only taken when it falls a certain way."
  },
  "fallen_light_rare": {
    "name": "Fallen Light Rime Heart",
    "desc": "A pristine find from a Fallen Light. Only taken when it falls a certain way."
  },
  "reed_unborn_rare": {
    "name": "Mother Unborn Cinder Heart",
    "desc": "A pristine find from a Mother Unborn. Only taken when it falls a certain way."
  },
  "censer_engine_rare": {
    "name": "Censer Engine Storm Heart",
    "desc": "A pristine find from a Censer Engine. Only taken when it falls a certain way."
  },
  "reed_charm": {
    "name": "Reedwoven Charm",
    "desc": "A charm braided from fen reeds and a living heart."
  },
  "thorn_signet": {
    "name": "Thorn Signet",
    "desc": "A ring of hardened thorn that keeps the mind sharp."
  },
  "brine_locket": {
    "name": "Brine Locket",
    "desc": "Seawater sealed in glass, heavy as an anchor."
  },
  "tidebreaker_band": {
    "name": "Tidebreaker Band",
    "desc": "Worn by those who strike before the wave turns."
  },
  "ossuary_rosary": {
    "name": "Ossuary Rosary",
    "desc": "Finger bones strung on salt-stiff cord."
  },
  "salt_ward": {
    "name": "Salt Ward",
    "desc": "A pouch of consecrated salt that turns blades."
  },
  "wickrunner_spur": {
    "name": "Wickrunner Spur",
    "desc": "A spur of cooled wax that never quite sets."
  },
  "foundry_brand": {
    "name": "Foundry Brand",
    "desc": "Still warm. It always will be."
  },
  "cathedral_bell": {
    "name": "Cathedral Bell",
    "desc": "A hand bell whose toll steadies the heart."
  },
  "requiem_score": {
    "name": "Requiem Score",
    "desc": "A page of hymn that mends what it is sung over."
  },
  "seraph_quill": {
    "name": "Seraph Quill",
    "desc": "A feather that writes blows into the air."
  },
  "unhaloed_crown": {
    "name": "Unhaloed Crown",
    "desc": "A broken halo, cold and bright, that thins the cost of prayer."
  },
  "toad_skin": {
    "name": "Toad Skin",
    "desc": "Taken from a Bog Toad. Sells to the shop."
  },
  "lantern_fly": {
    "name": "Lantern Fly",
    "desc": "A rare find from a Bog Toad. Sells to the shop."
  },
  "bog_toad_rare": {
    "name": "Bog Toad Pale Tongue",
    "desc": "A pristine find from a Bog Toad. Only taken when it falls a certain way."
  },
  "fen_censer": {
    "name": "Fen Censer",
    "desc": "A rare find from a Fen Cultist. Sells to the shop."
  },
  "fen_cultist_rare": {
    "name": "Fen Cultist Unburnt Mask",
    "desc": "A pristine find from a Fen Cultist. Only taken when it falls a certain way."
  },
  "mire_root": {
    "name": "Mire Root",
    "desc": "Taken from a Mire Witch. Sells to the shop."
  },
  "witch_knot": {
    "name": "Witch Knot",
    "desc": "A rare find from a Mire Witch. Sells to the shop."
  },
  "mire_witch_rare": {
    "name": "Mire Witch Sleeping Eye",
    "desc": "A pristine find from a Mire Witch. Only taken when it falls a certain way."
  },
  "lichen_gear": {
    "name": "Lichen Gear",
    "desc": "Taken from a Lichen Engine. Sells to the shop."
  },
  "moss_spring": {
    "name": "Moss Spring",
    "desc": "A rare find from a Lichen Engine. Sells to the shop."
  },
  "lichen_engine_rare": {
    "name": "Lichen Engine Live Coil",
    "desc": "A pristine find from a Lichen Engine. Only taken when it falls a certain way."
  },
  "grave_tail": {
    "name": "Grave Tail",
    "desc": "Taken from a Grave Rat. Sells to the shop."
  },
  "coffin_nail": {
    "name": "Coffin Nail",
    "desc": "A rare find from a Grave Rat. Sells to the shop."
  },
  "grave_rat_rare": {
    "name": "Grave Rat Clean Skull",
    "desc": "A pristine find from a Grave Rat. Only taken when it falls a certain way."
  },
  "eel_slime": {
    "name": "Eel Slime",
    "desc": "Taken from a Crypt Eel. Sells to the shop."
  },
  "lamprey_ring": {
    "name": "Lamprey Ring",
    "desc": "A rare find from a Crypt Eel. Sells to the shop."
  },
  "crypt_eel_rare": {
    "name": "Crypt Eel Glowing Spine",
    "desc": "A pristine find from a Crypt Eel. Only taken when it falls a certain way."
  },
  "barnacle_crust": {
    "name": "Barnacle Crust",
    "desc": "Taken from a Barnacle Monk. Sells to the shop."
  },
  "sea_censer": {
    "name": "Sea Censer",
    "desc": "A rare find from a Barnacle Monk. Sells to the shop."
  },
  "barnacle_monk_rare": {
    "name": "Barnacle Monk Pearl Rosary",
    "desc": "A pristine find from a Barnacle Monk. Only taken when it falls a certain way."
  },
  "wraith_veil": {
    "name": "Wraith Veil",
    "desc": "Taken from a Lantern Wraith. Sells to the shop."
  },
  "drowned_lamp": {
    "name": "Drowned Lamp",
    "desc": "A rare find from a Lantern Wraith. Sells to the shop."
  },
  "lantern_wraith_rare": {
    "name": "Lantern Wraith Last Light",
    "desc": "A pristine find from a Lantern Wraith. Only taken when it falls a certain way."
  },
  "moth_dust": {
    "name": "Moth Dust",
    "desc": "Taken from a Salt Moth. Sells to the shop."
  },
  "bone_wing": {
    "name": "Bone Wing",
    "desc": "A rare find from a Salt Moth. Sells to the shop."
  },
  "salt_moth_rare": {
    "name": "Salt Moth Unbroken Wing",
    "desc": "A pristine find from a Salt Moth. Only taken when it falls a certain way."
  },
  "salt_crystal": {
    "name": "Salt Crystal",
    "desc": "Taken from a Brine Skull. Sells to the shop."
  },
  "ghost_ember": {
    "name": "Ghost Ember",
    "desc": "A rare find from a Brine Skull. Sells to the shop."
  },
  "brine_skull_rare": {
    "name": "Brine Skull Crowned Jaw",
    "desc": "A pristine find from a Brine Skull. Only taken when it falls a certain way."
  },
  "bone_shaft": {
    "name": "Bone Shaft",
    "desc": "Taken from a Bone Archer. Sells to the shop."
  },
  "archer_ring": {
    "name": "Archer's Ring",
    "desc": "A rare find from a Bone Archer. Sells to the shop."
  },
  "bone_archer_rare": {
    "name": "Bone Archer Steady Hand",
    "desc": "A pristine find from a Bone Archer. Only taken when it falls a certain way."
  },
  "carrion_plate": {
    "name": "Carrion Plate",
    "desc": "Taken from a Carrion Knight. Sells to the shop."
  },
  "black_pennant": {
    "name": "Black Pennant",
    "desc": "A rare find from a Carrion Knight. Sells to the shop."
  },
  "carrion_knight_rare": {
    "name": "Carrion Knight Rusted Crest",
    "desc": "A pristine find from a Carrion Knight. Only taken when it falls a certain way."
  },
  "slag_bead": {
    "name": "Slag Bead",
    "desc": "Taken from a Slag Imp. Sells to the shop."
  },
  "forge_tongs": {
    "name": "Forge Tongs",
    "desc": "A rare find from a Slag Imp. Sells to the shop."
  },
  "slag_imp_rare": {
    "name": "Slag Imp Cooled Heart",
    "desc": "A pristine find from a Slag Imp. Only taken when it falls a certain way."
  },
  "mimic_wax": {
    "name": "Mimic Wax",
    "desc": "Taken from a Drip Mimic. Sells to the shop."
  },
  "brass_candelabra": {
    "name": "Brass Candelabra",
    "desc": "A rare find from a Drip Mimic. Sells to the shop."
  },
  "drip_mimic_rare": {
    "name": "Drip Mimic Gilded Fang",
    "desc": "A pristine find from a Drip Mimic. Only taken when it falls a certain way."
  },
  "hollow_pelt": {
    "name": "Hollow Pelt",
    "desc": "Taken from a Hollow Hound. Sells to the shop."
  },
  "wax_fang": {
    "name": "Wax Fang",
    "desc": "A rare find from a Hollow Hound. Sells to the shop."
  },
  "hollow_hound_rare": {
    "name": "Hollow Hound Ember Core",
    "desc": "A pristine find from a Hollow Hound. Only taken when it falls a certain way."
  },
  "bellows_leather": {
    "name": "Bellows Leather",
    "desc": "Taken from a Forge Bellows. Sells to the shop."
  },
  "spark_nozzle": {
    "name": "Spark Nozzle",
    "desc": "A rare find from a Forge Bellows. Sells to the shop."
  },
  "forge_bellows_rare": {
    "name": "Forge Bellows Whole Hide",
    "desc": "A pristine find from a Forge Bellows. Only taken when it falls a certain way."
  },
  "bat_bell": {
    "name": "Bat Bell",
    "desc": "Taken from a Clapper Bat. Sells to the shop."
  },
  "rust_membrane": {
    "name": "Rust Membrane",
    "desc": "A rare find from a Clapper Bat. Sells to the shop."
  },
  "clapper_bat_rare": {
    "name": "Clapper Bat True Clapper",
    "desc": "A pristine find from a Clapper Bat. Only taken when it falls a certain way."
  },
  "cherub_scrap": {
    "name": "Cherub Scrap",
    "desc": "Taken from a Rust Cherub. Sells to the shop."
  },
  "broken_trumpet": {
    "name": "Broken Trumpet",
    "desc": "A rare find from a Rust Cherub. Sells to the shop."
  },
  "rust_cherub_rare": {
    "name": "Rust Cherub Clear Note",
    "desc": "A pristine find from a Rust Cherub. Only taken when it falls a certain way."
  },
  "organ_pipe": {
    "name": "Organ Pipe",
    "desc": "Taken from a Organ Spider. Sells to the shop."
  },
  "steam_gland": {
    "name": "Steam Gland",
    "desc": "A rare find from a Organ Spider. Sells to the shop."
  },
  "organ_spider_rare": {
    "name": "Organ Spider Tuned Pipe",
    "desc": "A pristine find from a Organ Spider. Only taken when it falls a certain way."
  },
  "bell_rope": {
    "name": "Bell Rope",
    "desc": "Taken from a Tolling Monk. Sells to the shop."
  },
  "monk_mallet": {
    "name": "Monk's Mallet",
    "desc": "A rare find from a Tolling Monk. Sells to the shop."
  },
  "tolling_monk_rare": {
    "name": "Tolling Monk Silent Bell",
    "desc": "A pristine find from a Tolling Monk. Only taken when it falls a certain way."
  },
  "halo_mote": {
    "name": "Halo Mote",
    "desc": "Taken from a Halo Wisp. Sells to the shop."
  },
  "weeping_lens": {
    "name": "Weeping Lens",
    "desc": "A rare find from a Halo Wisp. Sells to the shop."
  },
  "halo_wisp_rare": {
    "name": "Halo Wisp Dry Eye",
    "desc": "A pristine find from a Halo Wisp. Only taken when it falls a certain way."
  },
  "marble_shard": {
    "name": "Marble Shard",
    "desc": "Taken from a Shattered Cherub. Sells to the shop."
  },
  "violet_core": {
    "name": "Violet Core",
    "desc": "A rare find from a Shattered Cherub. Sells to the shop."
  },
  "shattered_cherub_rare": {
    "name": "Shattered Cherub Whole Face",
    "desc": "A pristine find from a Shattered Cherub. Only taken when it falls a certain way."
  },
  "drake_quill": {
    "name": "Drake Quill",
    "desc": "Taken from a Feather Drake. Sells to the shop."
  },
  "halo_horn": {
    "name": "Halo Horn",
    "desc": "A rare find from a Feather Drake. Sells to the shop."
  },
  "feather_drake_rare": {
    "name": "Feather Drake Gold Plume",
    "desc": "A pristine find from a Feather Drake. Only taken when it falls a certain way."
  },
  "sackcloth": {
    "name": "Sackcloth",
    "desc": "Taken from a Penitent Giant. Sells to the shop."
  },
  "carved_slab": {
    "name": "Carved Slab",
    "desc": "A rare find from a Penitent Giant. Sells to the shop."
  },
  "penitent_giant_rare": {
    "name": "Penitent Giant Wax Crown",
    "desc": "A pristine find from a Penitent Giant. Only taken when it falls a certain way."
  },
  "reed_token": {
    "name": "Reed Token",
    "desc": "Taken from a Fen Cultist. Sells to the shop."
  },
  "fen_salve": {
    "name": "Fen Salve",
    "desc": "Mends the whole party a little."
  },
  "brine_salve": {
    "name": "Brine Salve",
    "desc": "Mends the whole party."
  },
  "salt_tincture": {
    "name": "Salt Tincture",
    "desc": "Restores some TP to the whole party."
  },
  "wax_poultice": {
    "name": "Wax Poultice",
    "desc": "Mends the whole party well."
  },
  "bell_tonic": {
    "name": "Bell Tonic",
    "desc": "Mends one ally almost completely."
  },
  "halo_balm": {
    "name": "Halo Balm",
    "desc": "Mends the whole party greatly."
  },
  "bog_charm": {
    "name": "Bog Charm",
    "desc": "A toad-skin pouch that toughens the wearer."
  },
  "lichen_locket": {
    "name": "Lichen Locket",
    "desc": "Living lichen that drinks lightning."
  },
  "sexton_ring": {
    "name": "Sexton's Ring",
    "desc": "A gravedigger's ring, heavy with work."
  },
  "lamprey_band": {
    "name": "Lamprey Band",
    "desc": "Cold to the touch, quick to mend."
  },
  "moth_brooch": {
    "name": "Moth Brooch",
    "desc": "Light as dust. The wearer moves sooner."
  },
  "knight_crest": {
    "name": "Carrion Crest",
    "desc": "A grim crest that steadies the guard."
  },
  "slag_signet": {
    "name": "Slag Signet",
    "desc": "Cooled slag set in iron. Sharpens the mind."
  },
  "bellows_charm": {
    "name": "Bellows Charm",
    "desc": "Breathes with the forge."
  },
  "cherub_medal": {
    "name": "Cherub Medal",
    "desc": "A rusted medal of a smiling cherub."
  },
  "organ_stop": {
    "name": "Organ Stop",
    "desc": "A brass stop pulled from a dead organ."
  },
  "drake_quill_pin": {
    "name": "Drake Quill Pin",
    "desc": "A quill that never stops trembling."
  },
  "penitent_slab": {
    "name": "Penitent's Slab",
    "desc": "A sliver of carved stone, impossibly heavy."
  },
  "thornling_brute_hide": {
    "name": "Thornling Brute Hide",
    "desc": "Taken from a Thornling Brute. Sells to the shop."
  },
  "thornling_brute_relic": {
    "name": "Thornling Brute Relic",
    "desc": "A rare find from a Thornling Brute. Sells to the shop."
  },
  "thornling_brute_rare": {
    "name": "Thornling Brute Pristine Core",
    "desc": "A pristine find from a Thornling Brute. Only taken when it falls a certain way."
  },
  "fen_leech_hide": {
    "name": "Fen Leech Plating",
    "desc": "Taken from a Fen Leech. Sells to the shop."
  },
  "fen_leech_relic": {
    "name": "Fen Leech Relic",
    "desc": "A rare find from a Fen Leech. Sells to the shop."
  },
  "fen_leech_rare": {
    "name": "Fen Leech Pristine Core",
    "desc": "A pristine find from a Fen Leech. Only taken when it falls a certain way."
  },
  "rot_stag_hide": {
    "name": "Rot Stag Hide",
    "desc": "Taken from a Rot Stag. Sells to the shop."
  },
  "rot_stag_relic": {
    "name": "Rot Stag Relic",
    "desc": "A rare find from a Rot Stag. Sells to the shop."
  },
  "rot_stag_rare": {
    "name": "Rot Stag Pristine Core",
    "desc": "A pristine find from a Rot Stag. Only taken when it falls a certain way."
  },
  "mushroom_shaman_hide": {
    "name": "Mushroom Shaman Essence",
    "desc": "Taken from a Mushroom Shaman. Sells to the shop."
  },
  "mushroom_shaman_relic": {
    "name": "Mushroom Shaman Relic",
    "desc": "A rare find from a Mushroom Shaman. Sells to the shop."
  },
  "mushroom_shaman_rare": {
    "name": "Mushroom Shaman Pristine Core",
    "desc": "A pristine find from a Mushroom Shaman. Only taken when it falls a certain way."
  },
  "briar_wolf_hide": {
    "name": "Briar Wolf Hide",
    "desc": "Taken from a Briar Wolf. Sells to the shop."
  },
  "briar_wolf_relic": {
    "name": "Briar Wolf Relic",
    "desc": "A rare find from a Briar Wolf. Sells to the shop."
  },
  "briar_wolf_rare": {
    "name": "Briar Wolf Pristine Core",
    "desc": "A pristine find from a Briar Wolf. Only taken when it falls a certain way."
  },
  "peat_golem_hide": {
    "name": "Peat Golem Plating",
    "desc": "Taken from a Peat Golem. Sells to the shop."
  },
  "peat_golem_relic": {
    "name": "Peat Golem Relic",
    "desc": "A rare find from a Peat Golem. Sells to the shop."
  },
  "peat_golem_rare": {
    "name": "Peat Golem Pristine Core",
    "desc": "A pristine find from a Peat Golem. Only taken when it falls a certain way."
  },
  "gloom_heron_hide": {
    "name": "Gloom Heron Hide",
    "desc": "Taken from a Gloom Heron. Sells to the shop."
  },
  "gloom_heron_relic": {
    "name": "Gloom Heron Relic",
    "desc": "A rare find from a Gloom Heron. Sells to the shop."
  },
  "gloom_heron_rare": {
    "name": "Gloom Heron Pristine Core",
    "desc": "A pristine find from a Gloom Heron. Only taken when it falls a certain way."
  },
  "root_strangler_hide": {
    "name": "Root Strangler Plating",
    "desc": "Taken from a Root Strangler. Sells to the shop."
  },
  "root_strangler_relic": {
    "name": "Root Strangler Relic",
    "desc": "A rare find from a Root Strangler. Sells to the shop."
  },
  "root_strangler_rare": {
    "name": "Root Strangler Pristine Core",
    "desc": "A pristine find from a Root Strangler. Only taken when it falls a certain way."
  },
  "marsh_ogre_hide": {
    "name": "Marsh Ogre Hide",
    "desc": "Taken from a Marsh Ogre. Sells to the shop."
  },
  "marsh_ogre_relic": {
    "name": "Marsh Ogre Relic",
    "desc": "A rare find from a Marsh Ogre. Sells to the shop."
  },
  "marsh_ogre_rare": {
    "name": "Marsh Ogre Pristine Core",
    "desc": "A pristine find from a Marsh Ogre. Only taken when it falls a certain way."
  },
  "willow_wight_hide": {
    "name": "Willow Wight Essence",
    "desc": "Taken from a Willow Wight. Sells to the shop."
  },
  "willow_wight_relic": {
    "name": "Willow Wight Relic",
    "desc": "A rare find from a Willow Wight. Sells to the shop."
  },
  "willow_wight_rare": {
    "name": "Willow Wight Pristine Core",
    "desc": "A pristine find from a Willow Wight. Only taken when it falls a certain way."
  },
  "drowned_sexton_hide": {
    "name": "Drowned Sexton Hide",
    "desc": "Taken from a Drowned Sexton. Sells to the shop."
  },
  "drowned_sexton_relic": {
    "name": "Drowned Sexton Relic",
    "desc": "A rare find from a Drowned Sexton. Sells to the shop."
  },
  "drowned_sexton_rare": {
    "name": "Drowned Sexton Pristine Core",
    "desc": "A pristine find from a Drowned Sexton. Only taken when it falls a certain way."
  },
  "coral_crab_hide": {
    "name": "Coral Crab Plating",
    "desc": "Taken from a Coral Crab. Sells to the shop."
  },
  "coral_crab_relic": {
    "name": "Coral Crab Relic",
    "desc": "A rare find from a Coral Crab. Sells to the shop."
  },
  "coral_crab_rare": {
    "name": "Coral Crab Pristine Core",
    "desc": "A pristine find from a Coral Crab. Only taken when it falls a certain way."
  },
  "kelp_hangman_hide": {
    "name": "Kelp Hangman Hide",
    "desc": "Taken from a Kelp Hangman. Sells to the shop."
  },
  "kelp_hangman_relic": {
    "name": "Kelp Hangman Relic",
    "desc": "A rare find from a Kelp Hangman. Sells to the shop."
  },
  "kelp_hangman_rare": {
    "name": "Kelp Hangman Pristine Core",
    "desc": "A pristine find from a Kelp Hangman. Only taken when it falls a certain way."
  },
  "bell_jelly_hide": {
    "name": "Bell Jelly Essence",
    "desc": "Taken from a Bell Jelly. Sells to the shop."
  },
  "bell_jelly_relic": {
    "name": "Bell Jelly Relic",
    "desc": "A rare find from a Bell Jelly. Sells to the shop."
  },
  "bell_jelly_rare": {
    "name": "Bell Jelly Pristine Core",
    "desc": "A pristine find from a Bell Jelly. Only taken when it falls a certain way."
  },
  "tide_gargoyle_hide": {
    "name": "Tide Gargoyle Plating",
    "desc": "Taken from a Tide Gargoyle. Sells to the shop."
  },
  "tide_gargoyle_relic": {
    "name": "Tide Gargoyle Relic",
    "desc": "A rare find from a Tide Gargoyle. Sells to the shop."
  },
  "tide_gargoyle_rare": {
    "name": "Tide Gargoyle Pristine Core",
    "desc": "A pristine find from a Tide Gargoyle. Only taken when it falls a certain way."
  },
  "sunken_squire_hide": {
    "name": "Sunken Squire Hide",
    "desc": "Taken from a Sunken Squire. Sells to the shop."
  },
  "sunken_squire_relic": {
    "name": "Sunken Squire Relic",
    "desc": "A rare find from a Sunken Squire. Sells to the shop."
  },
  "sunken_squire_rare": {
    "name": "Sunken Squire Pristine Core",
    "desc": "A pristine find from a Sunken Squire. Only taken when it falls a certain way."
  },
  "abyss_angler_hide": {
    "name": "Abyss Angler Hide",
    "desc": "Taken from a Abyss Angler. Sells to the shop."
  },
  "abyss_angler_relic": {
    "name": "Abyss Angler Relic",
    "desc": "A rare find from a Abyss Angler. Sells to the shop."
  },
  "abyss_angler_rare": {
    "name": "Abyss Angler Pristine Core",
    "desc": "A pristine find from a Abyss Angler. Only taken when it falls a certain way."
  },
  "silt_siren_hide": {
    "name": "Silt Siren Essence",
    "desc": "Taken from a Silt Siren. Sells to the shop."
  },
  "silt_siren_relic": {
    "name": "Silt Siren Relic",
    "desc": "A rare find from a Silt Siren. Sells to the shop."
  },
  "silt_siren_rare": {
    "name": "Silt Siren Pristine Core",
    "desc": "A pristine find from a Silt Siren. Only taken when it falls a certain way."
  },
  "anchor_brute_hide": {
    "name": "Anchor Brute Plating",
    "desc": "Taken from a Anchor Brute. Sells to the shop."
  },
  "anchor_brute_relic": {
    "name": "Anchor Brute Relic",
    "desc": "A rare find from a Anchor Brute. Sells to the shop."
  },
  "anchor_brute_rare": {
    "name": "Anchor Brute Pristine Core",
    "desc": "A pristine find from a Anchor Brute. Only taken when it falls a certain way."
  },
  "crypt_octopus_hide": {
    "name": "Crypt Octopus Essence",
    "desc": "Taken from a Crypt Octopus. Sells to the shop."
  },
  "crypt_octopus_relic": {
    "name": "Crypt Octopus Relic",
    "desc": "A rare find from a Crypt Octopus. Sells to the shop."
  },
  "crypt_octopus_rare": {
    "name": "Crypt Octopus Pristine Core",
    "desc": "A pristine find from a Crypt Octopus. Only taken when it falls a certain way."
  },
  "salt_golem_hide": {
    "name": "Salt Golem Plating",
    "desc": "Taken from a Salt Golem. Sells to the shop."
  },
  "salt_golem_relic": {
    "name": "Salt Golem Relic",
    "desc": "A rare find from a Salt Golem. Sells to the shop."
  },
  "salt_golem_rare": {
    "name": "Salt Golem Pristine Core",
    "desc": "A pristine find from a Salt Golem. Only taken when it falls a certain way."
  },
  "bone_vulture_hide": {
    "name": "Bone Vulture Hide",
    "desc": "Taken from a Bone Vulture. Sells to the shop."
  },
  "bone_vulture_relic": {
    "name": "Bone Vulture Relic",
    "desc": "A rare find from a Bone Vulture. Sells to the shop."
  },
  "bone_vulture_rare": {
    "name": "Bone Vulture Pristine Core",
    "desc": "A pristine find from a Bone Vulture. Only taken when it falls a certain way."
  },
  "ossuary_abbot_hide": {
    "name": "Ossuary Abbot Essence",
    "desc": "Taken from a Ossuary Abbot. Sells to the shop."
  },
  "ossuary_abbot_relic": {
    "name": "Ossuary Abbot Relic",
    "desc": "A rare find from a Ossuary Abbot. Sells to the shop."
  },
  "ossuary_abbot_rare": {
    "name": "Ossuary Abbot Pristine Core",
    "desc": "A pristine find from a Ossuary Abbot. Only taken when it falls a certain way."
  },
  "crystal_scorpion_hide": {
    "name": "Crystal Scorpion Hide",
    "desc": "Taken from a Crystal Scorpion. Sells to the shop."
  },
  "crystal_scorpion_relic": {
    "name": "Crystal Scorpion Relic",
    "desc": "A rare find from a Crystal Scorpion. Sells to the shop."
  },
  "crystal_scorpion_rare": {
    "name": "Crystal Scorpion Pristine Core",
    "desc": "A pristine find from a Crystal Scorpion. Only taken when it falls a certain way."
  },
  "marrow_drake_hide": {
    "name": "Marrow Drake Hide",
    "desc": "Taken from a Marrow Drake. Sells to the shop."
  },
  "marrow_drake_relic": {
    "name": "Marrow Drake Relic",
    "desc": "A rare find from a Marrow Drake. Sells to the shop."
  },
  "marrow_drake_rare": {
    "name": "Marrow Drake Pristine Core",
    "desc": "A pristine find from a Marrow Drake. Only taken when it falls a certain way."
  },
  "salt_widow_hide": {
    "name": "Salt Widow Essence",
    "desc": "Taken from a Salt Widow. Sells to the shop."
  },
  "salt_widow_relic": {
    "name": "Salt Widow Relic",
    "desc": "A rare find from a Salt Widow. Sells to the shop."
  },
  "salt_widow_rare": {
    "name": "Salt Widow Pristine Core",
    "desc": "A pristine find from a Salt Widow. Only taken when it falls a certain way."
  },
  "reliquary_knight_hide": {
    "name": "Reliquary Knight Plating",
    "desc": "Taken from a Reliquary Knight. Sells to the shop."
  },
  "reliquary_knight_relic": {
    "name": "Reliquary Knight Relic",
    "desc": "A rare find from a Reliquary Knight. Sells to the shop."
  },
  "reliquary_knight_rare": {
    "name": "Reliquary Knight Pristine Core",
    "desc": "A pristine find from a Reliquary Knight. Only taken when it falls a certain way."
  },
  "skull_totem_hide": {
    "name": "Skull Totem Essence",
    "desc": "Taken from a Skull Totem. Sells to the shop."
  },
  "skull_totem_relic": {
    "name": "Skull Totem Relic",
    "desc": "A rare find from a Skull Totem. Sells to the shop."
  },
  "skull_totem_rare": {
    "name": "Skull Totem Pristine Core",
    "desc": "A pristine find from a Skull Totem. Only taken when it falls a certain way."
  },
  "brine_lich_hide": {
    "name": "Brine Lich Essence",
    "desc": "Taken from a Brine Lich. Sells to the shop."
  },
  "brine_lich_relic": {
    "name": "Brine Lich Relic",
    "desc": "A rare find from a Brine Lich. Sells to the shop."
  },
  "brine_lich_rare": {
    "name": "Brine Lich Pristine Core",
    "desc": "A pristine find from a Brine Lich. Only taken when it falls a certain way."
  },
  "femur_giant_hide": {
    "name": "Femur Giant Plating",
    "desc": "Taken from a Femur Giant. Sells to the shop."
  },
  "femur_giant_relic": {
    "name": "Femur Giant Relic",
    "desc": "A rare find from a Femur Giant. Sells to the shop."
  },
  "femur_giant_rare": {
    "name": "Femur Giant Pristine Core",
    "desc": "A pristine find from a Femur Giant. Only taken when it falls a certain way."
  },
  "tallow_ogre_hide": {
    "name": "Tallow Ogre Plating",
    "desc": "Taken from a Tallow Ogre. Sells to the shop."
  },
  "tallow_ogre_relic": {
    "name": "Tallow Ogre Relic",
    "desc": "A rare find from a Tallow Ogre. Sells to the shop."
  },
  "tallow_ogre_rare": {
    "name": "Tallow Ogre Pristine Core",
    "desc": "A pristine find from a Tallow Ogre. Only taken when it falls a certain way."
  },
  "kiln_toad_hide": {
    "name": "Kiln Toad Essence",
    "desc": "Taken from a Kiln Toad. Sells to the shop."
  },
  "kiln_toad_relic": {
    "name": "Kiln Toad Relic",
    "desc": "A rare find from a Kiln Toad. Sells to the shop."
  },
  "kiln_toad_rare": {
    "name": "Kiln Toad Pristine Core",
    "desc": "A pristine find from a Kiln Toad. Only taken when it falls a certain way."
  },
  "candle_knight_hide": {
    "name": "Candle Knight Hide",
    "desc": "Taken from a Candle Knight. Sells to the shop."
  },
  "candle_knight_relic": {
    "name": "Candle Knight Relic",
    "desc": "A rare find from a Candle Knight. Sells to the shop."
  },
  "candle_knight_rare": {
    "name": "Candle Knight Pristine Core",
    "desc": "A pristine find from a Candle Knight. Only taken when it falls a certain way."
  },
  "anvil_beetle_hide": {
    "name": "Anvil Beetle Plating",
    "desc": "Taken from a Anvil Beetle. Sells to the shop."
  },
  "anvil_beetle_relic": {
    "name": "Anvil Beetle Relic",
    "desc": "A rare find from a Anvil Beetle. Sells to the shop."
  },
  "anvil_beetle_rare": {
    "name": "Anvil Beetle Pristine Core",
    "desc": "A pristine find from a Anvil Beetle. Only taken when it falls a certain way."
  },
  "wax_effigy_hide": {
    "name": "Wax Effigy Essence",
    "desc": "Taken from a Wax Effigy. Sells to the shop."
  },
  "wax_effigy_relic": {
    "name": "Wax Effigy Relic",
    "desc": "A rare find from a Wax Effigy. Sells to the shop."
  },
  "wax_effigy_rare": {
    "name": "Wax Effigy Pristine Core",
    "desc": "A pristine find from a Wax Effigy. Only taken when it falls a certain way."
  },
  "cinder_wyrm_hide": {
    "name": "Cinder Wyrm Hide",
    "desc": "Taken from a Cinder Wyrm. Sells to the shop."
  },
  "cinder_wyrm_relic": {
    "name": "Cinder Wyrm Relic",
    "desc": "A rare find from a Cinder Wyrm. Sells to the shop."
  },
  "cinder_wyrm_rare": {
    "name": "Cinder Wyrm Pristine Core",
    "desc": "A pristine find from a Cinder Wyrm. Only taken when it falls a certain way."
  },
  "foundry_golem_hide": {
    "name": "Foundry Golem Plating",
    "desc": "Taken from a Foundry Golem. Sells to the shop."
  },
  "foundry_golem_relic": {
    "name": "Foundry Golem Relic",
    "desc": "A rare find from a Foundry Golem. Sells to the shop."
  },
  "foundry_golem_rare": {
    "name": "Foundry Golem Pristine Core",
    "desc": "A pristine find from a Foundry Golem. Only taken when it falls a certain way."
  },
  "wick_witch_hide": {
    "name": "Wick Witch Essence",
    "desc": "Taken from a Wick Witch. Sells to the shop."
  },
  "wick_witch_relic": {
    "name": "Wick Witch Relic",
    "desc": "A rare find from a Wick Witch. Sells to the shop."
  },
  "wick_witch_rare": {
    "name": "Wick Witch Pristine Core",
    "desc": "A pristine find from a Wick Witch. Only taken when it falls a certain way."
  },
  "smelter_brute_hide": {
    "name": "Smelter Brute Hide",
    "desc": "Taken from a Smelter Brute. Sells to the shop."
  },
  "smelter_brute_relic": {
    "name": "Smelter Brute Relic",
    "desc": "A rare find from a Smelter Brute. Sells to the shop."
  },
  "smelter_brute_rare": {
    "name": "Smelter Brute Pristine Core",
    "desc": "A pristine find from a Smelter Brute. Only taken when it falls a certain way."
  },
  "ingot_mimic_hide": {
    "name": "Ingot Mimic Plating",
    "desc": "Taken from a Ingot Mimic. Sells to the shop."
  },
  "ingot_mimic_relic": {
    "name": "Ingot Mimic Relic",
    "desc": "A rare find from a Ingot Mimic. Sells to the shop."
  },
  "ingot_mimic_rare": {
    "name": "Ingot Mimic Pristine Core",
    "desc": "A pristine find from a Ingot Mimic. Only taken when it falls a certain way."
  },
  "chime_knight_hide": {
    "name": "Chime Knight Plating",
    "desc": "Taken from a Chime Knight. Sells to the shop."
  },
  "chime_knight_relic": {
    "name": "Chime Knight Relic",
    "desc": "A rare find from a Chime Knight. Sells to the shop."
  },
  "chime_knight_rare": {
    "name": "Chime Knight Pristine Core",
    "desc": "A pristine find from a Chime Knight. Only taken when it falls a certain way."
  },
  "gargoyle_cantor_hide": {
    "name": "Gargoyle Cantor Essence",
    "desc": "Taken from a Gargoyle Cantor. Sells to the shop."
  },
  "gargoyle_cantor_relic": {
    "name": "Gargoyle Cantor Relic",
    "desc": "A rare find from a Gargoyle Cantor. Sells to the shop."
  },
  "gargoyle_cantor_rare": {
    "name": "Gargoyle Cantor Pristine Core",
    "desc": "A pristine find from a Gargoyle Cantor. Only taken when it falls a certain way."
  },
  "bellhead_brute_hide": {
    "name": "Bellhead Brute Hide",
    "desc": "Taken from a Bellhead Brute. Sells to the shop."
  },
  "bellhead_brute_relic": {
    "name": "Bellhead Brute Relic",
    "desc": "A rare find from a Bellhead Brute. Sells to the shop."
  },
  "bellhead_brute_rare": {
    "name": "Bellhead Brute Pristine Core",
    "desc": "A pristine find from a Bellhead Brute. Only taken when it falls a certain way."
  },
  "rust_raven_hide": {
    "name": "Rust Raven Hide",
    "desc": "Taken from a Rust Raven. Sells to the shop."
  },
  "rust_raven_relic": {
    "name": "Rust Raven Relic",
    "desc": "A rare find from a Rust Raven. Sells to the shop."
  },
  "rust_raven_rare": {
    "name": "Rust Raven Pristine Core",
    "desc": "A pristine find from a Rust Raven. Only taken when it falls a certain way."
  },
  "organ_golem_hide": {
    "name": "Organ Golem Plating",
    "desc": "Taken from a Organ Golem. Sells to the shop."
  },
  "organ_golem_relic": {
    "name": "Organ Golem Relic",
    "desc": "A rare find from a Organ Golem. Sells to the shop."
  },
  "organ_golem_rare": {
    "name": "Organ Golem Pristine Core",
    "desc": "A pristine find from a Organ Golem. Only taken when it falls a certain way."
  },
  "censer_monk_hide": {
    "name": "Censer Monk Essence",
    "desc": "Taken from a Censer Monk. Sells to the shop."
  },
  "censer_monk_relic": {
    "name": "Censer Monk Relic",
    "desc": "A rare find from a Censer Monk. Sells to the shop."
  },
  "censer_monk_rare": {
    "name": "Censer Monk Pristine Core",
    "desc": "A pristine find from a Censer Monk. Only taken when it falls a certain way."
  },
  "choir_automaton_hide": {
    "name": "Choir Automaton Essence",
    "desc": "Taken from a Choir Automaton. Sells to the shop."
  },
  "choir_automaton_relic": {
    "name": "Choir Automaton Relic",
    "desc": "A rare find from a Choir Automaton. Sells to the shop."
  },
  "choir_automaton_rare": {
    "name": "Choir Automaton Pristine Core",
    "desc": "A pristine find from a Choir Automaton. Only taken when it falls a certain way."
  },
  "tuning_fork_imp_hide": {
    "name": "Tuning Fork Imp Hide",
    "desc": "Taken from a Tuning Fork Imp. Sells to the shop."
  },
  "tuning_fork_imp_relic": {
    "name": "Tuning Fork Imp Relic",
    "desc": "A rare find from a Tuning Fork Imp. Sells to the shop."
  },
  "tuning_fork_imp_rare": {
    "name": "Tuning Fork Imp Pristine Core",
    "desc": "A pristine find from a Tuning Fork Imp. Only taken when it falls a certain way."
  },
  "requiem_knight_hide": {
    "name": "Requiem Knight Plating",
    "desc": "Taken from a Requiem Knight. Sells to the shop."
  },
  "requiem_knight_relic": {
    "name": "Requiem Knight Relic",
    "desc": "A rare find from a Requiem Knight. Sells to the shop."
  },
  "requiem_knight_rare": {
    "name": "Requiem Knight Pristine Core",
    "desc": "A pristine find from a Requiem Knight. Only taken when it falls a certain way."
  },
  "bronze_lion_hide": {
    "name": "Bronze Lion Hide",
    "desc": "Taken from a Bronze Lion. Sells to the shop."
  },
  "bronze_lion_relic": {
    "name": "Bronze Lion Relic",
    "desc": "A rare find from a Bronze Lion. Sells to the shop."
  },
  "bronze_lion_rare": {
    "name": "Bronze Lion Pristine Core",
    "desc": "A pristine find from a Bronze Lion. Only taken when it falls a certain way."
  },
  "fallen_paladin_hide": {
    "name": "Fallen Paladin Plating",
    "desc": "Taken from a Fallen Paladin. Sells to the shop."
  },
  "fallen_paladin_relic": {
    "name": "Fallen Paladin Relic",
    "desc": "A rare find from a Fallen Paladin. Sells to the shop."
  },
  "fallen_paladin_rare": {
    "name": "Fallen Paladin Pristine Core",
    "desc": "A pristine find from a Fallen Paladin. Only taken when it falls a certain way."
  },
  "halo_serpent_hide": {
    "name": "Halo Serpent Essence",
    "desc": "Taken from a Halo Serpent. Sells to the shop."
  },
  "halo_serpent_relic": {
    "name": "Halo Serpent Relic",
    "desc": "A rare find from a Halo Serpent. Sells to the shop."
  },
  "halo_serpent_rare": {
    "name": "Halo Serpent Pristine Core",
    "desc": "A pristine find from a Halo Serpent. Only taken when it falls a certain way."
  },
  "throne_watcher_hide": {
    "name": "Throne Watcher Essence",
    "desc": "Taken from a Throne Watcher. Sells to the shop."
  },
  "throne_watcher_relic": {
    "name": "Throne Watcher Relic",
    "desc": "A rare find from a Throne Watcher. Sells to the shop."
  },
  "throne_watcher_rare": {
    "name": "Throne Watcher Pristine Core",
    "desc": "A pristine find from a Throne Watcher. Only taken when it falls a certain way."
  },
  "ashen_seraph_hide": {
    "name": "Ashen Seraph Hide",
    "desc": "Taken from a Ashen Seraph. Sells to the shop."
  },
  "ashen_seraph_relic": {
    "name": "Ashen Seraph Relic",
    "desc": "A rare find from a Ashen Seraph. Sells to the shop."
  },
  "ashen_seraph_rare": {
    "name": "Ashen Seraph Pristine Core",
    "desc": "A pristine find from a Ashen Seraph. Only taken when it falls a certain way."
  },
  "void_pilgrim_hide": {
    "name": "Void Pilgrim Essence",
    "desc": "Taken from a Void Pilgrim. Sells to the shop."
  },
  "void_pilgrim_relic": {
    "name": "Void Pilgrim Relic",
    "desc": "A rare find from a Void Pilgrim. Sells to the shop."
  },
  "void_pilgrim_rare": {
    "name": "Void Pilgrim Pristine Core",
    "desc": "A pristine find from a Void Pilgrim. Only taken when it falls a certain way."
  },
  "marble_lion_hide": {
    "name": "Marble Lion Plating",
    "desc": "Taken from a Marble Lion. Sells to the shop."
  },
  "marble_lion_relic": {
    "name": "Marble Lion Relic",
    "desc": "A rare find from a Marble Lion. Sells to the shop."
  },
  "marble_lion_rare": {
    "name": "Marble Lion Pristine Core",
    "desc": "A pristine find from a Marble Lion. Only taken when it falls a certain way."
  },
  "lightless_angel_hide": {
    "name": "Lightless Angel Hide",
    "desc": "Taken from a Lightless Angel. Sells to the shop."
  },
  "lightless_angel_relic": {
    "name": "Lightless Angel Relic",
    "desc": "A rare find from a Lightless Angel. Sells to the shop."
  },
  "lightless_angel_rare": {
    "name": "Lightless Angel Pristine Core",
    "desc": "A pristine find from a Lightless Angel. Only taken when it falls a certain way."
  },
  "chalice_golem_hide": {
    "name": "Chalice Golem Plating",
    "desc": "Taken from a Chalice Golem. Sells to the shop."
  },
  "chalice_golem_relic": {
    "name": "Chalice Golem Relic",
    "desc": "A rare find from a Chalice Golem. Sells to the shop."
  },
  "chalice_golem_rare": {
    "name": "Chalice Golem Pristine Core",
    "desc": "A pristine find from a Chalice Golem. Only taken when it falls a certain way."
  },
  "eclipse_knight_hide": {
    "name": "Eclipse Knight Plating",
    "desc": "Taken from a Eclipse Knight. Sells to the shop."
  },
  "eclipse_knight_relic": {
    "name": "Eclipse Knight Relic",
    "desc": "A rare find from a Eclipse Knight. Sells to the shop."
  },
  "eclipse_knight_rare": {
    "name": "Eclipse Knight Pristine Core",
    "desc": "A pristine find from a Eclipse Knight. Only taken when it falls a certain way."
  },
  "archon_husk_hide": {
    "name": "Archon Husk Essence",
    "desc": "Taken from a Archon Husk. Sells to the shop."
  },
  "archon_husk_relic": {
    "name": "Archon Husk Relic",
    "desc": "A rare find from a Archon Husk. Sells to the shop."
  },
  "archon_husk_rare": {
    "name": "Archon Husk Pristine Core",
    "desc": "A pristine find from a Archon Husk. Only taken when it falls a certain way."
  },
  "s1e_sword": {
    "name": "Thornheart Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_axe": {
    "name": "Thornheart Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_mace": {
    "name": "Thornheart Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_staff": {
    "name": "Thornheart Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_bow": {
    "name": "Thornheart Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_whip": {
    "name": "Thornheart Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_katana": {
    "name": "Thornheart Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_crossbow": {
    "name": "Thornheart Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_heavy": {
    "name": "Thornheart Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_light": {
    "name": "Thornheart Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s1e_robe": {
    "name": "Thornheart Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_sword": {
    "name": "Deepwater Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_axe": {
    "name": "Deepwater Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_mace": {
    "name": "Deepwater Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_staff": {
    "name": "Deepwater Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_bow": {
    "name": "Deepwater Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_whip": {
    "name": "Deepwater Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_katana": {
    "name": "Deepwater Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_crossbow": {
    "name": "Deepwater Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_heavy": {
    "name": "Deepwater Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_light": {
    "name": "Deepwater Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s2e_robe": {
    "name": "Deepwater Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_sword": {
    "name": "Saltking Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_axe": {
    "name": "Saltking Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_mace": {
    "name": "Saltking Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_staff": {
    "name": "Saltking Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_bow": {
    "name": "Saltking Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_whip": {
    "name": "Saltking Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_katana": {
    "name": "Saltking Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_crossbow": {
    "name": "Saltking Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_heavy": {
    "name": "Saltking Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_light": {
    "name": "Saltking Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s3e_robe": {
    "name": "Saltking Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_sword": {
    "name": "Forgeborn Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_axe": {
    "name": "Forgeborn Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_mace": {
    "name": "Forgeborn Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_staff": {
    "name": "Forgeborn Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_bow": {
    "name": "Forgeborn Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_whip": {
    "name": "Forgeborn Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_katana": {
    "name": "Forgeborn Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_crossbow": {
    "name": "Forgeborn Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_heavy": {
    "name": "Forgeborn Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_light": {
    "name": "Forgeborn Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s4e_robe": {
    "name": "Forgeborn Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_sword": {
    "name": "Choirsteel Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_axe": {
    "name": "Choirsteel Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_mace": {
    "name": "Choirsteel Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_staff": {
    "name": "Choirsteel Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_bow": {
    "name": "Choirsteel Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_whip": {
    "name": "Choirsteel Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_katana": {
    "name": "Choirsteel Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_crossbow": {
    "name": "Choirsteel Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_heavy": {
    "name": "Choirsteel Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_light": {
    "name": "Choirsteel Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s5e_robe": {
    "name": "Choirsteel Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_sword": {
    "name": "Haloforged Blade",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_axe": {
    "name": "Haloforged Axe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_mace": {
    "name": "Haloforged Mace",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_staff": {
    "name": "Haloforged Staff",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_bow": {
    "name": "Haloforged Bow",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_whip": {
    "name": "Haloforged Lash",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_katana": {
    "name": "Haloforged Katana",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_crossbow": {
    "name": "Haloforged Arbalest",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_heavy": {
    "name": "Haloforged Plate",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_light": {
    "name": "Haloforged Coat",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  },
  "s6e_robe": {
    "name": "Haloforged Robe",
    "desc": "Forged from the spoils of the strongest beasts of the stratum."
  }
}
`,"../content/text/msg.json":`{
  "dungeon": {
    "chestEmpty": "The chest is empty.",
    "gatherEmpty": "Picked clean. It will regrow in a few days.",
    "noFurther": "The way down is sealed. For now.",
    "poleActivated": "The lantern pole flares to life. You can return here from town.",
    "secretFound": "A draft through the stones. The wall gives way to a hidden passage.",
    "barred": "Barred from the other side.",
    "unbarred": "You lift the bar. The way back is open now.",
    "foeAlert": "A FOE has noticed you!"
  },
  "equip": {
    "cannot": "That can't be equipped."
  },
  "guild": {
    "classLocked": "That class hasn't been unlocked.",
    "partyFull": "The party is full.",
    "rosterFull": "The guild roster is full.",
    "cannotCustomize": "That name or look can't be used."
  },
  "inn": {
    "noGold": "Not enough gold."
  },
  "items": {
    "cannotUse": "That can't be used now.",
    "needTarget": "Choose who to use it on.",
    "noEffect": "It would have no effect."
  },
  "quest": {
    "cannotAccept": "That request can't be taken right now.",
    "notReady": "The request isn't finished yet.",
    "ready": "Request ready to report: {title}"
  },
  "scene": {
    "expGained": "Everyone gains {amount} EXP.",
    "goldGained": "Received {amount} gold.",
    "goldLost": "Lost {amount} gold."
  },
  "shop": {
    "cannotBuy": "Can't buy that.",
    "cannotSell": "Can't sell that."
  },
  "skills": {
    "cannotLearn": "Can't learn that yet.",
    "noTp": "Not enough TP."
  },
  "town": {
    "noParty": "Form a party at the Guild first.",
    "noWarp": "You can't reach that floor yet."
  }
}
`,"../content/text/npcs.json":`{
  "maren": { "name": "Guildmistress Maren", "short": "Maren" },
  "oswin": { "name": "Oswin the Innkeep", "short": "Oswin" },
  "hask": { "name": "Hask, Merchant", "short": "Hask" },
  "ilse": { "name": "Archivist Ilse", "short": "Ilse" },
  "vael": { "name": "Vael of the Ember Guild", "short": "Vael" },
  "nobody": { "name": "A Voice", "short": "???" }
}
`,"../content/text/places.json":`{
  "s1": {
    "name": "Mossbound Cloister",
    "desc": "A cloister swallowed by moss and roots, where candles still burn for no one.",
    "floors": {
      "f1": "Root Gate",
      "f2": "Candle Walk",
      "f3": "Mossy Choir",
      "f4": "Sunken Garth",
      "f5": "Reed Sanctum"
    }
  },
  "s2": {
    "name": "Drowned Nave",
    "desc": "The flooded heart of a vast church. Bells ring under the water.",
    "floors": {
      "f6": "Font of Tides",
      "f7": "Pew Shallows",
      "f8": "Bell Cistern",
      "f9": "Drowned Choir",
      "f10": "Bishop's Deep"
    }
  },
  "s3": {
    "name": "Salt Ossuary",
    "desc": "Bone galleries crusted white with salt. Nothing rots here; it only waits.",
    "floors": {
      "f11": "Brine Steps",
      "f12": "Gallery of Teeth",
      "f13": "White Cloister",
      "f14": "Charnel Wells",
      "f15": "Abbess's Rest"
    }
  },
  "s4": {
    "name": "Tallow Foundry",
    "desc": "Furnaces that render the faithful into candles. The heat never fades.",
    "floors": {
      "f16": "Rendering Halls",
      "f17": "Wick Galleries",
      "f18": "Mold Pits",
      "f19": "Bellows Heart",
      "f20": "Engine Chancel"
    }
  },
  "s5": {
    "name": "Iron Choir",
    "desc": "A cathedral of bells and rust where the hymn never stops.",
    "floors": {
      "f21": "Bell Approach",
      "f22": "Rust Transept",
      "f23": "Organ Pipes",
      "f24": "Clapper Hall",
      "f25": "The Loft"
    }
  },
  "s6": {
    "name": "Fallen Halo",
    "desc": "Where the broken halo came to rest. Light falls upward here.",
    "floors": {
      "f26": "Rim of Light",
      "f27": "Upturned Nave",
      "f28": "Halo Shards",
      "f29": "The Inversion",
      "f30": "Seat of the Saint"
    }
  }
}
`,"../content/text/quests.json":`{
  "q_rat_cull": {
    "title": "Rats in the Cellar Stair",
    "summary": "Candle Rats have been creeping up from B1F into the inn cellar. Thin them out: defeat 5.",
    "done": "Oswin pours you something warm, on the house."
  },
  "q_first_survey": {
    "title": "A Proper Map of B1F",
    "summary": "The archive’s map of B1F is a century old. Walk at least 80% of the floor so Ilse can copy yours.",
    "done": "Ilse traces your lines with a fingertip and nods."
  },
  "q_cinder_heart": {
    "title": "A Heart Still Burning",
    "summary": "Hask wants a Candle Rat Cinder Heart. It only survives if the rat is finished off with fire.",
    "done": "Hask holds the heart up to the light and grins."
  },
  "q_mosshelm": {
    "title": "The Knight in the Moss",
    "summary": "A Mosshelm Knight patrols the upper floors and has turned back three guilds. Defeat it.",
    "done": "Maren marks the knight off her board in red."
  },
  "q_satchel": {
    "title": "The Courier’s Satchel",
    "summary": "A courier never came back from B4F. Find their satchel somewhere in a far corner of the floor.",
    "done": "Oswin sets the satchel on the bar and goes quiet for a while."
  },
  "q_fen_survey": {
    "title": "The Reed Mother’s Garden",
    "summary": "Now that the Reed Mother is gone, map at least 75% of B5F before the fen grows back.",
    "done": "Ilse files the map under “quiet, for now.”"
  },
  "q_bilge": {
    "title": "Bilge and Brine",
    "summary": "Bilge Rats are fouling the wells that drain into the crypt. Defeat 6.",
    "done": "Oswin swears the water already tastes cleaner."
  },
  "q_crypt_survey": {
    "title": "Charting the Drowned Halls",
    "summary": "Walk at least 75% of B8F. Mark where the water stands.",
    "done": "Ilse pins your map beside an older, wetter one."
  },
  "q_storm_heart": {
    "title": "Lightning in a Jar",
    "summary": "Bring 2 Bilge Rat Storm Hearts. Bilge Rats only leave one when lightning finishes them.",
    "done": "Hask’s hair stands on end as he takes the jar."
  },
  "q_tidewarden": {
    "title": "The Tidewarden",
    "summary": "A Tidewarden guards the deeper stair. Defeat it so the other guilds can follow.",
    "done": "Maren posts the news before you finish telling it."
  },
  "q_drowned_bell": {
    "title": "The Drowned Bell",
    "summary": "Vael says a bell rings under the water on B9F. Find where it is hanging.",
    "done": "Vael listens to your report and says nothing for a long time."
  },
  "q_ossuary_cull": {
    "title": "Salt and Stone",
    "summary": "Salt Sentinels have started walking the upper ossuary. Defeat 6.",
    "done": "Maren pays you in coin that smells faintly of salt."
  },
  "q_ossuary_survey": {
    "title": "The Ossuary Ledger",
    "summary": "Walk at least 75% of B13F. Ilse wants every niche counted.",
    "done": "Ilse counts your niches twice and smiles."
  },
  "q_marrow_wax": {
    "title": "Wax from Bone",
    "summary": "Bring 2 Marrow Acolyte Cinder Hearts. An acolyte only leaves one when burned down.",
    "done": "Hask melts a little and the shop fills with incense."
  },
  "q_gaoler": {
    "title": "Keys of the Gaoler",
    "summary": "The Gaoler stalks B13F to B15F. Defeat it and bring back word.",
    "done": "Maren hangs a heavy iron ring above the guild door."
  },
  "q_salt_letters": {
    "title": "Letters in Salt",
    "summary": "An expedition carved letters into the walls of B14F. Find the carvings.",
    "done": "Ilse reads the rubbing aloud, then stops."
  },
  "q_tallow_cull": {
    "title": "Fat of the Foundry",
    "summary": "Tallow Rats are carrying embers into the storerooms. Defeat 8.",
    "done": "Oswin finally blows out the candle he kept for you."
  },
  "q_foundry_survey": {
    "title": "Blueprints of the Foundry",
    "summary": "Walk at least 75% of B18F. Someone built this place on purpose.",
    "done": "Ilse lays your map over a drawing older than the town."
  },
  "q_wick_venom": {
    "title": "Bitter Wicks",
    "summary": "Bring 2 Wick Cultist Venom Sacs. A cultist only leaves one if it dies poisoned.",
    "done": "Hask handles the sacs with tongs and a nervous laugh."
  },
  "q_wax_spinner": {
    "title": "The Spinner’s Web",
    "summary": "A Wax Spinner has sealed off half of B18F. Defeat it.",
    "done": "Maren peels a curl of wax from your boot and keeps it."
  },
  "q_wick_journal": {
    "title": "The Foreman’s Journal",
    "summary": "Vael wants the journal of the foundry’s last foreman, lost somewhere on B19F.",
    "done": "Vael tucks the journal away before you can read the last page."
  },
  "q_iron_hounds": {
    "title": "The Iron Pack",
    "summary": "Iron Hounds hunt in packs below the choir. Defeat 8.",
    "done": "Maren says the town slept better last night."
  },
  "q_choir_survey": {
    "title": "The Shape of the Hymn",
    "summary": "Walk at least 75% of B23F. Ilse thinks the halls are laid out like a score.",
    "done": "Ilse hums along the corridors of your map."
  },
  "q_rime_hymn": {
    "title": "Frost on the Rust",
    "summary": "Bring 2 Rust Hexer Rime Hearts. A hexer only leaves one when ice finishes it.",
    "done": "Hask breathes fog over the counter as he pays."
  },
  "q_bell_colossus": {
    "title": "Silence the Colossus",
    "summary": "The Bell Colossus tolls through B22F to B24F. Defeat it.",
    "done": "For the first time in weeks, the town hears no bell."
  },
  "q_silent_bell": {
    "title": "The Bell That Will Not Ring",
    "summary": "Vael speaks of a bell on B24F that has never rung. Find it.",
    "done": "Vael asks whether it rang for you. You don’t answer."
  },
  "q_halo_eaters": {
    "title": "Eaters of Light",
    "summary": "Halo-Eaters are draining the lanterns on the poles. Defeat 8.",
    "done": "Maren relights the guild lantern herself."
  },
  "q_sanctum_survey": {
    "title": "A Map of Heaven",
    "summary": "Walk at least 75% of B28F. Ilse’s hands shake as she asks.",
    "done": "Ilse closes the archive early that night."
  },
  "q_quick_heart": {
    "title": "Before the Second Breath",
    "summary": "Bring 2 Seraph Husk Quickened Hearts. A husk only leaves one when it falls by the second turn.",
    "done": "Hask locks the hearts in his strongbox and doesn’t say why."
  },
  "q_censer_engine": {
    "title": "The Engine of Incense",
    "summary": "A Censer Engine fills the deep sanctum with choking smoke. Defeat it.",
    "done": "Maren clears the smoke from the board and writes your guild’s name at the top."
  },
  "q_last_pilgrim": {
    "title": "The Last Pilgrim",
    "summary": "Vael asks you to find what remains of the last pilgrim to walk B29F.",
    "done": "Vael thanks you, and means it."
  }
}
`,"../content/text/skills.json":`{
  "ss_mastery": { "name": "Arms Mastery", "desc": "Raises physical attack." },
  "ss_vigor": { "name": "Vigor", "desc": "Raises max HP." },
  "ss_cleave": { "name": "Cleave", "desc": "Strikes one foe and those beside it." },
  "ss_rend": { "name": "Rending Blow", "desc": "A heavy single strike with a raised critical rate." },
  "ss_fire_link": { "name": "Fire Link", "desc": "Acts first. This turn, follows allies' attacks with fire strikes." },
  "ss_ice_link": { "name": "Ice Link", "desc": "Acts first. This turn, follows allies' attacks with ice strikes." },
  "ss_volt_link": { "name": "Volt Link", "desc": "Acts first. This turn, follows allies' attacks with volt strikes." },
  "ss_war_cry": { "name": "War Cry", "desc": "Acts first. Raises own attack for a few turns." },
  "ss_whirlwind": { "name": "Whirlwind", "desc": "Sweeps every foe." },
  "ss_last_stand": { "name": "Last Stand", "desc": "A huge strike that grows stronger the more HP is missing." },
  "ss_riposte": { "name": "Riposte", "desc": "May counter physical attacks." },
  "ss_second_wind": { "name": "Second Wind", "desc": "May survive a lethal blow with 1 HP." },

  "bw_mastery": { "name": "Guard Mastery", "desc": "Reduces physical and elemental damage taken." },
  "bw_fortitude": { "name": "Fortitude", "desc": "Raises max HP." },
  "bw_provoke": { "name": "Provoke", "desc": "Acts first. Draws enemy single-target attacks and braces against them." },
  "bw_line_guard": { "name": "Line Guard", "desc": "Acts first. Reduces damage to one row this turn." },
  "bw_bastion": { "name": "Bastion", "desc": "Acts first. Reduces damage to the whole party this turn." },
  "bw_fire_ward": { "name": "Fire Ward", "desc": "Acts first. Nullifies fire against the party this turn." },
  "bw_ice_ward": { "name": "Ice Ward", "desc": "Acts first. Nullifies ice against the party this turn." },
  "bw_volt_ward": { "name": "Volt Ward", "desc": "Acts first. Nullifies volt against the party this turn." },
  "bw_sentinel": { "name": "Sentinel", "desc": "Acts first. May take hits meant for badly wounded allies this turn." },
  "bw_shield_bash": { "name": "Shield Bash", "desc": "A bash attack that may stun." },
  "bw_aegis": { "name": "Aegis", "desc": "Recovers a little HP each turn." },
  "bw_iron_will": { "name": "Iron Will", "desc": "Resists ailments and binds." },

  "ph_arts": { "name": "Healing Arts", "desc": "Raises the power of healing skills." },
  "ph_composure": { "name": "Composure", "desc": "Raises max TP." },
  "ph_mend": { "name": "Mend", "desc": "Restores one ally's HP. Usable while exploring." },
  "ph_ward_mend": { "name": "Ward Mend", "desc": "Restores HP to one row. Usable while exploring." },
  "ph_benediction": { "name": "Benediction", "desc": "Restores the whole party's HP. Usable while exploring." },
  "ph_purge": { "name": "Purge", "desc": "Acts first. Cures one ally's ailment." },
  "ph_release": { "name": "Release", "desc": "Acts first. Frees one ally's binds." },
  "ph_resuscitate": { "name": "Resuscitate", "desc": "Revives a fallen ally. Usable while exploring." },
  "ph_triage": { "name": "Triage", "desc": "Heals the party a little after each victory." },
  "ph_heavy_hand": { "name": "Heavy Hand", "desc": "A staff blow that may stun." },
  "ph_salve_circle": { "name": "Salve Circle", "desc": "The party regains HP each turn for a while." },
  "ph_calm_mind": { "name": "Calm Mind", "desc": "Recovers a little TP each turn." },

  "cs_lore": { "name": "Formula Lore", "desc": "Raises formula attack." },
  "cs_reserves": { "name": "Deep Reserves", "desc": "Raises max TP." },
  "cs_ignis": { "name": "Ignis", "desc": "Fire formula on one foe." },
  "cs_glacies": { "name": "Glacies", "desc": "Ice formula on one foe." },
  "cs_fulmen": { "name": "Fulmen", "desc": "Volt formula on one foe." },
  "cs_ignis_wave": { "name": "Ignis Wave", "desc": "Fire formula on every foe." },
  "cs_glacies_wave": { "name": "Glacies Wave", "desc": "Ice formula on every foe." },
  "cs_fulmen_wave": { "name": "Fulmen Wave", "desc": "Volt formula on every foe." },
  "cs_miasma": { "name": "Miasma", "desc": "Light damage to every foe; may poison." },
  "cs_analysis": { "name": "Analysis", "desc": "Raises fire, ice and volt damage." },
  "cs_recycle": { "name": "Recycle", "desc": "Recovers a little TP each turn." },
  "cs_starfall": { "name": "Starfall", "desc": "Unaspected formula that strikes every foe." },

  "rg_mastery": { "name": "Bow Mastery", "desc": "Raises physical attack and accuracy." },
  "rg_fleetfoot": { "name": "Fleetfoot", "desc": "Raises agility and evasion." },
  "rg_twin_shot": { "name": "Twin Shot", "desc": "Two arrows at one foe. Needs a bow." },
  "rg_arrow_rain": { "name": "Arrow Rain", "desc": "Arrows fall on random foes. Needs a bow." },
  "rg_pinning_shot": { "name": "Pinning Shot", "desc": "May bind the target's legs. Needs a bow." },
  "rg_drowsing_shot": { "name": "Drowsing Shot", "desc": "May put the target to sleep. Needs a bow." },
  "rg_quickstep": { "name": "Quickstep", "desc": "Acts first. Raises party evasion." },
  "rg_forage": { "name": "Forage", "desc": "Gather more from take, mine and chop points." },
  "rg_stalker": { "name": "Stalker", "desc": "Lowers the random encounter rate." },
  "rg_keen_senses": { "name": "Keen Senses", "desc": "More preemptive attacks, fewer ambushes." },
  "rg_retreat": { "name": "Retreat", "desc": "Acts first. Escapes battle for certain, if escape is possible." },
  "rg_heartseeker": { "name": "Heartseeker", "desc": "A slow, devastating shot with high critical rate. Needs a bow." },

  "bd_mastery": { "name": "Lash Mastery", "desc": "Raises physical attack." },
  "bd_shadowstep": { "name": "Shadowstep", "desc": "Raises agility." },
  "bd_head_snare": { "name": "Head Snare", "desc": "May bind the target's head. Needs a whip." },
  "bd_arm_snare": { "name": "Arm Snare", "desc": "May bind the target's arms. Needs a whip." },
  "bd_leg_snare": { "name": "Leg Snare", "desc": "May bind the target's legs. Needs a whip." },
  "bd_rapture": { "name": "Rapture", "desc": "Huge damage for each bound part on the target. Needs a whip." },
  "bd_viper_lash": { "name": "Viper Lash", "desc": "May poison the target." },
  "bd_stone_coil": { "name": "Stone Coil", "desc": "May petrify the target." },
  "bd_predator": { "name": "Predator", "desc": "May follow up when an ally hits a bound or ailing foe." },
  "bd_hold_fast": { "name": "Hold Fast", "desc": "Resists binds." },
  "bd_bloodlash": { "name": "Bloodlash", "desc": "Drains HP from the target." },
  "bd_torment": { "name": "Torment", "desc": "Huge damage against a foe with an ailment." },

  "ct_voice": { "name": "Voice Training", "desc": "Raises max TP." },
  "ct_battle_hymn": { "name": "Battle Hymn", "desc": "Raises party physical attack." },
  "ct_stone_chorale": { "name": "Stone Chorale", "desc": "Reduces physical damage to the party." },
  "ct_quickening": { "name": "Quickening Air", "desc": "Raises party agility and accuracy." },
  "ct_mending_hymn": { "name": "Mending Hymn", "desc": "The party regains HP each turn for a while." },
  "ct_clarity": { "name": "Clarity", "desc": "Raises party formula attack." },
  "ct_canticle": { "name": "Elemental Canticle", "desc": "Reduces fire, ice and volt damage to the party." },
  "ct_dirge": { "name": "Dirge", "desc": "Lowers every foe's physical attack." },
  "ct_breath": { "name": "Breath of Tallow", "desc": "Restores some TP to the party." },
  "ct_ballad_shot": { "name": "Ballad Shot", "desc": "A shot that ignores rows." },
  "ct_chronicler": { "name": "Chronicler", "desc": "Earns more experience." },
  "ct_lullaby": { "name": "Lullaby of Calm", "desc": "Cures the party's ailments." },

  "au_lore": { "name": "Omen Lore", "desc": "Raises luck, making curses land more often." },
  "au_reserves": { "name": "Dark Reserves", "desc": "Raises max TP." },
  "au_enfeeble": { "name": "Enfeeble", "desc": "Lowers a foe's physical and formula attack." },
  "au_crumble": { "name": "Crumble", "desc": "Lowers a foe's defenses." },
  "au_lull": { "name": "Lull", "desc": "May put a foe to sleep." },
  "au_darken": { "name": "Darken", "desc": "May blind a foe." },
  "au_stiffen": { "name": "Stiffen", "desc": "May paralyze a foe." },
  "au_madness": { "name": "Madness", "desc": "May panic a foe." },
  "au_echoes": { "name": "Hex of Echoes", "desc": "May curse a foe so its blows hurt itself." },
  "au_retribution": { "name": "Retribution", "desc": "Damage that grows with the user's missing HP." },
  "au_final_word": { "name": "Final Word", "desc": "May kill a foe outright." },
  "au_plague_chant": { "name": "Plague Chant", "desc": "May poison and blind every foe." },

  "dl_discipline": { "name": "Blade Discipline", "desc": "Raises physical attack." },
  "dl_high_stance": { "name": "High Stance", "desc": "Acts first. Raises attack and critical rate; lowers defense." },
  "dl_still_stance": { "name": "Still Stance", "desc": "Acts first. Raises accuracy and critical rate." },
  "dl_moonslash": { "name": "Moonslash", "desc": "A massive cut. Needs High Stance and a katana." },
  "dl_gale_sweep": { "name": "Gale Sweep", "desc": "Cuts every foe. Needs High Stance and a katana." },
  "dl_iaido": { "name": "Iaido", "desc": "May kill outright. Needs Still Stance and a katana." },
  "dl_needles": { "name": "Thousand Needles", "desc": "Thrusts at random foes. Needs Still Stance and a katana." },
  "dl_swallow": { "name": "Swallow Stance", "desc": "Acts first. Counters physical attacks this turn." },
  "dl_swiftblade": { "name": "Swiftblade", "desc": "Raises agility." },
  "dl_follow_through": { "name": "Follow Through", "desc": "May follow up when an ally hits a bound or ailing foe." },
  "dl_hardened": { "name": "Hardened", "desc": "Raises max HP." },
  "dl_killing_intent": { "name": "Killing Intent", "desc": "Raises critical rate." },

  "ab_mastery": { "name": "Bolt Mastery", "desc": "Raises physical attack." },
  "ab_charged": { "name": "Charged Bolt", "desc": "A slow, heavy shot. Needs a crossbow." },
  "ab_fire_bolt": { "name": "Fire Bolt", "desc": "A burning shot. Needs a crossbow." },
  "ab_frost_bolt": { "name": "Frost Bolt", "desc": "A freezing shot. Needs a crossbow." },
  "ab_shock_bolt": { "name": "Shock Bolt", "desc": "A crackling shot. Needs a crossbow." },
  "ab_ricochet": { "name": "Ricochet", "desc": "Bolts bounce between random foes. Needs a crossbow." },
  "ab_skullcracker": { "name": "Skullcracker", "desc": "May bind the head. Needs a crossbow." },
  "ab_wristbreaker": { "name": "Wristbreaker", "desc": "May bind the arms. Needs a crossbow." },
  "ab_kneecap": { "name": "Kneecap", "desc": "May bind the legs. Needs a crossbow." },
  "ab_remedy": { "name": "Remedy Bolt", "desc": "Acts first. Cures an ally's ailments and binds and heals a little." },
  "ab_deadeye": { "name": "Deadeye", "desc": "The heaviest shot there is. Very slow. Needs a crossbow." },
  "ab_steady_aim": { "name": "Steady Aim", "desc": "Raises accuracy and critical rate." }
}
`,"../content/text/ui.json":`{
  "common": {
    "back": "Back",
    "cancel": "Cancel",
    "close": "Close",
    "ok": "OK",
    "on": "On",
    "off": "Off",
    "gold": "{gold} g",
    "floorLabel": "B{floor}F"
  },
  "title": {
    "name": "Lantern Hollow",
    "tagline": "Thirty floors down, every lantern faces the pit.",
    "continue": "Continue",
    "newGame": "New Game",
    "load": "Load",
    "guildPrompt": "Name your guild.",
    "guildPlaceholder": "Guild name",
    "defaultGuild": "Lanternbearers",
    "begin": "Begin",
    "footer": "Progress is saved automatically."
  },
  "save": {
    "slot": {
      "auto": "Autosave",
      "quick": "Quick Save",
      "slot1": "Slot 1",
      "slot2": "Slot 2",
      "slot3": "Slot 3",
      "battle": "Before Battle"
    },
    "empty": "Empty",
    "inTown": "Town",
    "summary": "{guild} · Day {day} · Lv {level} · {where} · Deepest {deepest} · {time}",
    "saved": "Saved to {slot}.",
    "loaded": "Loaded.",
    "autoHint": "The game autosaves after every action. Manual slots keep a copy you can return to."
  },
  "menu": {
    "title": "Menu",
    "quickSave": "Quick Save",
    "quickLoad": "Quick Load",
    "items": "Items",
    "party": "Party",
    "save": "Save",
    "load": "Load",
    "settings": "Settings",
    "toTitle": "Title Screen",
    "requests": "Requests",
    "bestiary": "Bestiary"
  },
  "settings": {
    "autoFloor": "Auto-map floor",
    "autoWalls": "Auto-map walls",
    "battleSpeed": "Battle speed",
    "version": "Build {build}"
  },
  "items": {
    "none": "No usable items."
  },
  "toast": {
    "obtained": "Obtained {item} ×{count}.",
    "hazard": "The floor bites! The party takes {damage} damage."
  },
  "stat": {
    "hp": "HP",
    "tp": "TP",
    "str": "STR",
    "tec": "TEC",
    "vit": "VIT",
    "wis": "WIS",
    "agi": "AGI",
    "luc": "LUC",
    "atk": "ATK",
    "matk": "MATK",
    "def": "DEF",
    "mdef": "MDEF",
    "level": "Level",
    "next": "Next",
    "lv": "Lv"
  },
  "status": {
    "poison": "Poison",
    "blind": "Blind",
    "sleep": "Sleep",
    "paralyze": "Paralysis",
    "panic": "Panic",
    "curse": "Curse",
    "stun": "Stun",
    "petrify": "Stone",
    "death": "Death",
    "head": "Head bind",
    "arm": "Arm bind",
    "leg": "Leg bind"
  },
  "town": {
    "name": "Hallowmere",
    "day": "Day {day}",
    "welcomeNew": "The Lantern Registry waits. Visit the Guild to enlist your first members.",
    "welcome": "Lanterns sway over the pit. The Hollow is quiet, for now.",
    "deepest": "Deepest reached: {floor} {name}",
    "nav": {
      "guild": "Guild",
      "party": "Party",
      "shop": "Shop",
      "inn": "Inn",
      "labyrinth": "Hollow",
      "quests": "Requests"
    }
  },
  "guild": {
    "title": "Lantern Registry",
    "formationHint": "Tap a slot, then a member or another slot. Tap a slot twice to empty it.",
    "front": "Front",
    "back": "Back",
    "empty": "Empty",
    "create": "Enlist",
    "count": "{count}/{max} members",
    "inParty": "Party",
    "dismiss": "Dismiss",
    "dismissConfirm": "Strike {name} from the registry? Their gear returns to the guild."
  },
  "create": {
    "locked": "Locked",
    "tapPortrait": "Tap to change",
    "row": "Suited to the {row} row.",
    "namePlaceholder": "Name",
    "defaultName": "Nameless",
    "confirm": "Enlist"
  },
  "party": {
    "noMembers": "No guild members yet.",
    "tab": {
      "status": "Status",
      "skills": "Skills",
      "equip": "Equip",
      "customize": "Look"
    },
    "exp": "EXP",
    "toNext": "{exp} to next",
    "maxLevel": "Max level",
    "base": "base",
    "bonus": "gear",
    "passives": "Passives",
    "none": "None yet",
    "rename": "Name",
    "portrait": "Portrait",
    "save": "Save",
    "title": "Party",
    "class": "Class"
  },
  "skills": {
    "points": "Skill points: {points}",
    "respec": "Rest",
    "respecConfirm": "{name} will forget every skill and lose {levels} levels. Continue?",
    "requires": "Needs {skill} {level}",
    "passive": "Passive",
    "active": "Active",
    "field": "Field",
    "learn": "Learn",
    "now": "Now",
    "next": "Next",
    "maxed": "Mastered",
    "usesPart": "Uses {part}",
    "weapons": "Needs {weapons}",
    "tapNode": "Tap a skill to see what it does.",
    "tier": "Tier {n}",
    "locked": "Locked"
  },
  "equip": {
    "weapon": "Weapon",
    "armor": "Armor",
    "accessory": "Accessory",
    "none": "Nothing",
    "remove": "Remove",
    "nothing": "Nothing suitable in storage.",
    "totals": "Totals",
    "equipped": "Equipped",
    "better": "better",
    "worse": "worse"
  },
  "inn": {
    "title": "The Guttered Wick",
    "body": "Rest restores every guild member and lets a day pass.",
    "rest": "Rest ({cost} g)",
    "save": "Write in the ledger (Quick Save)"
  },
  "shop": {
    "title": "Oswin's Trading Post",
    "buy": "Buy",
    "sell": "Sell",
    "buyOne": "Buy",
    "sellOne": "Sell",
    "owned": "Owned {count}",
    "nothing": "Nothing to sell.",
    "sellMaterials": "Sell all materials ({gold} g)",
    "sellHint": "Selling materials lets Oswin craft new goods.",
    "usableBy": "Usable by: {classes}",
    "filter": {
      "all": "All",
      "weapon": "Weapons",
      "armor": "Armour",
      "accessory": "Trinkets",
      "consumable": "Supplies"
    },
    "fitHint": "Portraits show how each party member's stats would change. Tap an item to compare and equip.",
    "noStock": "Nothing of this kind in stock.",
    "upcoming": "In the works",
    "upcomingHint": "Oswin has started on these. Sell the rest of the materials to stock them.",
    "worn": "E",
    "equip": "Equip",
    "buyEquip": "Buy & equip",
    "equipped": "{name} equipped {item}.",
    "now": "Now: {item}",
    "nowNone": "Now: nothing",
    "cannotEquip": "Can't equip this.",
    "wearing": "Already wearing this.",
    "noChange": "No change to stats.",
    "priceLine": "{gold} g · owned {owned} · purse {purse} g",
    "forParty": "For your party",
    "newStock": "New stock!",
    "newStockBody": "Oswin worked your materials into new goods:",
    "viewStock": "See the shop",
    "noUser": "No one in the party can use this."
  },
  "labyrinth": {
    "title": "The Hollow",
    "body": "Choose where to descend. Lantern poles you light become new starting points.",
    "needParty": "Form a party with at least one conscious member first."
  },
  "dungeon": {
    "toTown": "Return to Town",
    "upstairs": "Climb Up",
    "downstairs": "Descend",
    "openChest": "Open Chest",
    "gather": {
      "take": "Gather",
      "mine": "Mine",
      "chop": "Chop"
    },
    "spring": "Drink",
    "pole": "Return to Town",
    "search": "Search Wall"
  },
  "map": {
    "icons": "Map Icons",
    "completion": "Mapped {pct}%",
    "icon": {
      "up": "Up",
      "down": "Down",
      "chest": "Chest",
      "opened": "Opened",
      "take": "Herbs",
      "mine": "Ore",
      "chop": "Timber",
      "foe": "FOE",
      "danger": "Danger",
      "event": "Event",
      "note": "Note",
      "pole": "Pole",
      "shortcut": "Shortcut",
      "boss": "Boss",
      "spring": "Spring",
      "door": "Door",
      "locked": "Locked door",
      "secret": "Secret passage",
      "hazard": "Hazard",
      "npc": "Person",
      "loot": "Loot",
      "star": "Important",
      "cross": "Dead end",
      "question": "Unknown",
      "warp": "Warp",
      "pit": "Pit",
      "arrowN": "Flow N",
      "arrowE": "Flow E",
      "arrowS": "Flow S",
      "arrowW": "Flow W",
      "lever": "Lever",
      "key": "Key",
      "gem": "Rare find",
      "trap": "Trap",
      "dark": "Dark zone",
      "skull": "Deadly",
      "eye": "Ambush",
      "exclaim": "Alert",
      "heart": "Favourite",
      "camp": "Camp",
      "scroll": "Quest",
      "flag": "Goal",
      "dotRed": "Red mark",
      "dotBlue": "Blue mark",
      "dotGreen": "Green mark",
      "dotGold": "Gold mark",
      "n1": "1",
      "n2": "2",
      "n3": "3",
      "n4": "4",
      "n5": "5",
      "n6": "6",
      "n7": "7",
      "n8": "8",
      "n9": "9",
      "lA": "A",
      "lB": "B",
      "lC": "C",
      "lD": "D",
      "lE": "E",
      "lF": "F"
    },
    "group": {
      "recent": "Recent",
      "travel": "Travel",
      "loot": "Loot & gathering",
      "danger": "Danger",
      "notes": "Notes",
      "marks": "Numbers & marks"
    },
    "edgeTitle": "Doors & passages",
    "edge": {
      "2": "Door",
      "5": "Locked door",
      "6": "Secret passage",
      "3": "One-way"
    },
    "edgeHint": "Tap an edge to place. Tap again to remove; one-way flips direction first.",
    "paintTitle": "Floor colour",
    "paint": {
      "1": "Plain",
      "2": "Teal",
      "3": "Red",
      "4": "Moss"
    },
    "optionsHint": "Tap the tool again for more choices."
  },
  "combat": {
    "enemiesAppear": "Enemies appear!",
    "foeAppears": "A FOE attacks!",
    "bossAppears": "The guardian rises!",
    "ambush": "Ambushed!",
    "preemptive": "You catch them off guard!",
    "whatWill": "What will they do?",
    "attack": "Attack",
    "skills": "Skills",
    "items": "Items",
    "defend": "Defend",
    "escape": "Flee",
    "auto": "Auto",
    "continue": "Continue",
    "noSkills": "No skills learned.",
    "tpCost": "{tp} TP",
    "pick": {
      "enemy": "Choose a target.",
      "ally": "Choose an ally.",
      "dead": "Choose a fallen ally."
    },
    "block": {
      "tp": "Not enough TP",
      "bound": "Bound",
      "weapon": "Wrong weapon",
      "stance": "Needs stance"
    },
    "queued": {
      "attack": "Attack",
      "skill": "Skill",
      "item": "Item",
      "defend": "Defend",
      "escape": "Flee"
    },
    "act": {
      "attack": "{actor} attacks.",
      "skill": "{actor} uses {skill}.",
      "item": "{actor} uses {skill}.",
      "defend": "{actor} defends.",
      "escape": "{actor} looks for a way out.",
      "link": "{actor} follows up!",
      "counter": "{actor} counters!",
      "chase": "{actor} gives chase!"
    },
    "skip": {
      "poison": "{actor} reels from poison.",
      "blind": "{actor} gropes blindly.",
      "sleep": "{actor} is asleep.",
      "paralyze": "{actor} can't move!",
      "panic": "{actor} panics!",
      "curse": "{actor} is cursed.",
      "stun": "{actor} is stunned.",
      "petrify": "{actor} is stone.",
      "death": "{actor} is gone.",
      "head": "{actor}'s head is bound.",
      "arm": "{actor}'s arms are bound.",
      "leg": "{actor}'s legs are bound.",
      "noTp": "{actor} lacks the TP.",
      "bound": "{actor} is bound and can't act.",
      "nothing": "{actor} hesitates."
    },
    "damage": "{target} takes {amount}.",
    "crit": "Critical!",
    "weak": "Weak!",
    "resist": "Resisted.",
    "nullify": "{target} is unharmed.",
    "miss": "Missed {target}.",
    "heal": "{target} recovers {amount} HP.",
    "tp": "{target} recovers {amount} TP.",
    "statusOn": "{target}: {status}!",
    "statusOff": "{target} is free of {status}.",
    "resisted": "{target} resists {status}.",
    "buffUp": "{target} grows stronger.",
    "buffDown": "{target} is weakened.",
    "state": {
      "provoke": "{target} draws attention.",
      "guard": "{target} braces.",
      "cover": "{target} stands guard.",
      "wall": "A ward surrounds {target}.",
      "link": "{target} readies a follow-up.",
      "stance": "{target} shifts stance.",
      "counter": "{target} waits to counter.",
      "regen": "{target} is wrapped in healing light.",
      "defend": "{target} defends."
    },
    "cover": "{by} shields {target}!",
    "endure": "{target} endures!",
    "defeated": "{target} is defeated.",
    "fallen": "{target} falls!",
    "revive": "{target} rises again.",
    "escaped": "The party escapes!",
    "escapeFailed": "Couldn't escape!",
    "victory": "Victory",
    "defeat": "The party has fallen...",
    "fled": "Escaped.",
    "expGained": "Gained {exp} EXP.",
    "levelUp": "{name} reached level {level}!",
    "popMiss": "Miss",
    "popNull": "Null",
    "popResist": "Resist",
    "eliteAppears": "A dangerous enemy appears!"
  },
  "gameover": {
    "title": "Annihilated",
    "body": "The lanterns gutter out. But the Hollow has a long memory, and so do you.",
    "retry": "Retry Battle",
    "loadQuick": "Load Quick Save",
    "retreat": "Crawl Back to Town",
    "retreatHint": "Lose a quarter of your gold. The party wakes at the inn.",
    "noRetry": "No battle to retry."
  },
  "ending": {
    "title": "The Halo Falls Silent",
    "body": "{guild} returns from the bottom of the Hollow. The lanterns of Hallowmere turn away from the pit for the first time in three hundred years.",
    "days": "Days",
    "steps": "Steps",
    "battles": "Battles",
    "wipes": "Wipes",
    "time": "Play time",
    "continue": "Return to Town"
  },
  "field": {
    "skills": "Skills",
    "items": "Items",
    "caster": "{name} · {tp} TP"
  },
  "element": {
    "cut": "cut",
    "stab": "stab",
    "bash": "bash",
    "fire": "fire",
    "ice": "ice",
    "volt": "volt",
    "pure": "almighty"
  },
  "quests": {
    "title": "Request Board",
    "tabs": {
      "board": "Requests",
      "bestiary": "Bestiary"
    },
    "section": {
      "ready": "Ready to report",
      "active": "In progress",
      "available": "Posted",
      "done": "Completed ({count})"
    },
    "accept": "Accept",
    "turnIn": "Report",
    "from": "From {name}",
    "reward": "Reward: {reward}",
    "rewardGold": "{gold} g",
    "rewardExp": "{exp} EXP each",
    "rewardItem": "{item} ×{count}",
    "progress": {
      "hunt": "Defeated {count}/{target}",
      "deliver": "Carrying {count}/{target}",
      "survey": "Mapped {count}%/{target}%",
      "flag": "Not yet found",
      "flagDone": "Found"
    },
    "none": "No requests are posted right now. Go deeper and check back.",
    "accepted": "Request accepted: {title}",
    "completed": "Request complete: {title}",
    "reserved": "Kept for requests: {items}",
    "reportInTown": "Report to the guild in town."
  },
  "bestiary": {
    "empty": "Defeat monsters to record them here.",
    "notYet": "Defeat a {name} to record it in the Bestiary.",
    "kills": "Defeated {count}",
    "unknown": "???",
    "drops": "Drops",
    "rare": "Conditional",
    "when": {
      "element": "Finish it with {element}.",
      "status": "Defeat it while it suffers {status}.",
      "withinTurn": "Defeat it by turn {turn}."
    },
    "weak": "Weak to {elements}",
    "resists": "Resists {elements}",
    "level": "Lv {level}",
    "seen": "{count}/{total} recorded",
    "elite": "Elite"
  },
  "skillfx": {
    "weapon": "weapon",
    "power": "Power ({element})",
    "heal": "Heal",
    "revive": "Revive with HP",
    "restoreTp": "Restore TP",
    "turns": "{turns} turns",
    "cure": "Cures",
    "provoke": "Draw attacks",
    "cover": "Cover chance",
    "guard": "Damage cut",
    "wall": "Blocks",
    "link": "Follow-up",
    "stance": "Stance",
    "counter": "Counter",
    "escape": "Escape",
    "regen": "Regen",
    "ailments": "ailments",
    "binds": "binds",
    "resist": "Resist {status}",
    "chase": "Chase",
    "regenTp": "TP per turn",
    "gather": "Extra gathers",
    "endure": "Endure",
    "regenHp": "HP per turn",
    "afterBattleHeal": "Heal after battle",
    "encounter": "Fewer encounters",
    "preemptive": "First strike",
    "ambushGuard": "Ambush guard",
    "expBonus": "EXP bonus",
    "dropBonus": "Drop bonus",
    "mod": {
      "patk": "Attack",
      "matk": "Magic",
      "pdef": "Defense",
      "mdef": "Resistance",
      "agi": "Speed",
      "acc": "Accuracy",
      "eva": "Evasion",
      "crit": "Critical",
      "heal": "Healing",
      "tpCost": "TP cost",
      "res": "{element} resist",
      "dmg": "{element} damage"
    }
  },
  "part": {
    "head": "head",
    "arm": "arms",
    "leg": "legs"
  }
}
`,"../content/triggers.json":`[
  { "on": "newGame", "scene": "intro" },
  { "on": "enterFloor", "floor": 1, "scene": "arrive_s1", "ifNotFlags": ["seen_s1"] },
  { "on": "enterFloor", "floor": 2, "scene": "arrive_f2", "ifNotFlags": ["reached_f2"] },
  { "on": "enterFloor", "floor": 6, "scene": "arrive_s2", "ifNotFlags": ["seen_s2"] },
  { "on": "enterFloor", "floor": 11, "scene": "arrive_s3", "ifNotFlags": ["seen_s3"] },
  { "on": "enterFloor", "floor": 16, "scene": "arrive_s4", "ifNotFlags": ["seen_s4"] },
  { "on": "enterFloor", "floor": 21, "scene": "arrive_s5", "ifNotFlags": ["seen_s5"] },
  { "on": "enterFloor", "floor": 26, "scene": "arrive_s6", "ifNotFlags": ["seen_s6"] },
  { "on": "enterTown", "scene": "report_s5", "ifFlags": ["s5_clear"], "ifNotFlags": ["report_s5"] },
  { "on": "enterTown", "scene": "report_s4", "ifFlags": ["s4_clear"], "ifNotFlags": ["report_s4"] },
  { "on": "enterTown", "scene": "report_s3", "ifFlags": ["s3_clear"], "ifNotFlags": ["report_s3"] },
  { "on": "enterTown", "scene": "report_s2", "ifFlags": ["s2_clear"], "ifNotFlags": ["report_s2"] },
  { "on": "enterTown", "scene": "report_s1", "ifFlags": ["s1_clear"], "ifNotFlags": ["report_s1"] },
  { "on": "enterTown", "scene": "report_f2", "ifFlags": ["reached_f2"], "ifNotFlags": ["report_f2"] },
  { "on": "enterTown", "scene": "first_return", "ifFlags": ["entered_labyrinth"], "ifNotFlags": ["first_return"] }
]
`})).map(([e,t])=>[e.replace(`../content/`,``),t])));(function(e){re=e})(ag.text),function(){let e=()=>{ig(),requestAnimationFrame(ig),setTimeout(ig,300)};window.addEventListener(`scroll`,ig,{passive:!0}),window.addEventListener(`resize`,e),window.addEventListener(`orientationchange`,e),window.addEventListener(`pageshow`,e),document.addEventListener(`focusout`,e),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&e()}),window.visualViewport?.addEventListener(`resize`,e),window.visualViewport?.addEventListener(`scroll`,e),document.addEventListener(`touchstart`,ig,{passive:!0,capture:!0})}();var og=new r(ag,document.getElementById(`app`)),sg=new URLSearchParams(location.search).get(`preset`);og.start(sg&&t.includes(sg)?function(e,t){if(t===`deep`||t===`veteran`||t===`haul`){let{game:n}=sl(e,{seed:3,targetFloor:7});return dl(n),t!==`deep`&&function(e){Object.assign(e.state,{mode:`town`,dungeon:null,combat:null,scene:null});for(let t of[`q_rat_cull`,`q_first_survey`,`q_cinder_heart`,`q_bilge`])e.dispatch({type:`acceptQuest`,questId:t}),dl(e)}(n),t===`haul`&&function(e,t){let n=Object.values(e.content.items).filter(t=>t.unlock&&!ls(e.state,t)).slice(0,t);for(let t of n)for(let[n,r]of Object.entries(t.unlock)){let t=r-(e.state.soldMaterials[n]??0);t>0&&(e.state.inventory[n]=(e.state.inventory[n]??0)+t)}}(n,3),n}let n=ul(e);return t===`town`||(t===`scene`?n.startScene(`intro`):(n.dispatch({type:`enterLabyrinth`,floor:1}),dl(n),t===`vista`&&function(e){let t=e.content.floors[1],n={x:0,y:0,dir:0,score:-1};for(let e=0;e<t.height;e++)for(let r=0;r<t.width;r++)if(t.cells[Q(t,r,e)]===`none`)for(let i of[0,1,2,3]){let a=pl(t,r,e,i);a>n.score&&(n={x:r,y:e,dir:i,score:a})}e.state.dungeon={...e.state.dungeon,x:n.x,y:n.y,dir:n.dir,foes:[]};for(let n=0;n<t.height;n++)for(let r=0;r<t.width;r++)t.cells[Q(t,r,n)]!==`void`&&ia(e.state.maps[1],t,r,n,{autoFloor:!0,autoWalls:!0});let r={chest:`chest`,mine:`mine`,take:`take`,chop:`chop`,upstairs:`up`,downstairs:`down`,pole:`pole`,event:`event`,spring:`spring`};t.cells.forEach((t,n)=>{let i=r[t];i&&(e.state.maps[1].icons[n]=i)})}(n),t===`combat`&&n.beginCombat(e.floorDefs[1].encounters[0].enemies,{kind:`random`}))),n}(ag,sg):null),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),Object.assign(window,{app:og});