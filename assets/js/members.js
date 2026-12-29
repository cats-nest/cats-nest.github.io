const D=window.NEST_DATA,$=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400)};
const logo=`<svg viewBox="0 0 40 40"><path d="M5 20 20 7l15 13v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="#E8DDCC" stroke="#B49A80" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 31v-8l3 2h8l3-2v8z" fill="#B49A80"/><path d="M13 23v-4l3 2zM27 23v-4l-3 2z" fill="#B49A80"/><circle cx="17.5" cy="27" r=".9" fill="#F8F5EF"/><circle cx="22.5" cy="27" r=".9" fill="#F8F5EF"/></svg>`;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=logo);
document.querySelectorAll('a.discord').forEach(a=>a.href=D.discordUrl);
$('.burger').onclick=()=>{const o=$('nav').classList.toggle('open');$('.burger').setAttribute('aria-expanded',o)};

const ICON={
 threads:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.2 8.6C16.5 6.1 14.6 4.8 12 4.8 8.5 4.8 6.5 7.6 6.5 12s2 7.2 5.5 7.2c2.8 0 4.6-1.5 4.6-3.6 0-2.1-2-3.2-4.3-3.2-1.8 0-3.1.9-3.1 2.2 0 1.1.9 1.9 2.3 1.9 2.3 0 3.7-1.6 3.7-4.7 0-.9-.1-1.8-.4-2.6"/></svg>',
 plurk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5h-5.5L8.5 20.5v-4H6A2.5 2.5 0 0 1 3.5 14V6A2.5 2.5 0 0 1 6 3.5z"/><path d="M10 13.5V7.8h2.3a1.9 1.9 0 0 1 0 3.8H10"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.25 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z"/></svg>'};
const SOC=[['threads','Threads'],['plurk','噗浪'],['x','X (Twitter)']];
const M=D.members,no=i=>'No.'+String(i+1).padStart(3,'0');
$('#total').textContent=M.length;
let sort='no';
const SORTS=[['no','依編號'],['stamp','印章最多'],['card','已上傳名片']];
$('#chips').innerHTML=SORTS.map(([k,n])=>`<button class="chip${k===sort?' on':''}" data-b="${k}">${n}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;sort=b.dataset.b;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));render()};
$('#q').oninput=render;

function render(){
 const q=$('#q').value.trim();
 let list=M.map((m,i)=>({m,i})).filter(({m})=>!q||(m.name+m.bio+m.charm).includes(q));
 if(sort==='stamp')list.sort((a,b)=>b.m.stamps.length-a.m.stamps.length);
 if(sort==='card')list=list.filter(({m})=>m.card);
 $('#grid').innerHTML=list.length?list.map(({m,i})=>`<button class="card pc" data-id="${m.id}"><div class="ph"><img src="${m.img||D.defaultAvatar}" alt="${m.name}的頭像"><span class="no">${no(i)}</span></div><div class="tx"><h3>${m.name}</h3><div class="br">${m.charm}</div><p>${m.bio}</p><div class="st">已蒐集 ${m.stamps.length} / ${D.stamps.length} 枚印章</div></div></button>`).join(''):'<div class="empty">找不到符合的貓貓，換個關鍵字試試？</div>';
}
render();
$('#grid').onclick=e=>{const c=e.target.closest('.pc');if(c)openCat(c.dataset.id)};

const dlg=$('#dlg');
function openCat(id){
 const i=M.findIndex(m=>m.id===id),m=M[i];if(!m)return;
 const stamps=D.stamps.map(s=>{const on=m.stamps.includes(s.id);return `<div class="sp${on?'':' off'}" title="${s.name}"><div class="c">${s.label}</div><small>${on?s.name:'尚未蒐集'}</small></div>`}).join('');
 const soc=SOC.map(([k,n])=>m.social&&m.social[k]?`<a class="soc" href="${m.social[k]}" target="_blank" rel="noopener" aria-label="${m.name}的 ${n}" title="${n}">${ICON[k]}</a>`:`<span class="soc off" title="${n}：尚未提供" aria-label="${n}：尚未提供">${ICON[k]}</span>`).join('');
 const card=m.card?`<div class="bcard"><img src="${m.card}" alt="${m.name}的名片"></div>`:`<div class="bcard ph0"><div><b>尚未上傳名片</b><span>建議尺寸 1400 × 788（16:9）</span></div></div>`;
 dlg.innerHTML=`<div class="dv"><button class="x" aria-label="關閉">✕</button>
 <div class="lc"><div class="no">${no(i)}</div>
  <div class="cardwrap">${card}</div>
  <div class="info"><p class="bio">${m.bio}</p><div class="socs" aria-label="社群連結"><span class="lab">社群</span>${soc}</div></div>
 </div>
 <div class="rc"><div class="pass"><div class="t"><b>貓窩護照</b><span>No. CN-${String(i+1).padStart(4,'0')}</span></div><dl><dt>暱稱</dt><dd>${m.name}</dd><dt>入窩日期</dt><dd>${m.join}</dd><dt>印章</dt><dd>${m.stamps.length} / ${D.stamps.length}</dd></dl><div class="stamps">${stamps}</div></div>
 <div class="nav2"><button class="btn" data-go="${(i-1+M.length)%M.length}">← 上一隻</button><button class="btn" data-go="${(i+1)%M.length}">下一隻 →</button></div></div>
 </div>`;
 if(!dlg.open)dlg.showModal();
 history.replaceState(null,'','#'+id);
 dlg.scrollTop=0;
}
dlg.addEventListener('click',e=>{
 if(e.target===dlg||e.target.closest('.x'))dlg.close();
 const g=e.target.closest('[data-go]');if(g)openCat(M[g.dataset.go].id);
});
dlg.addEventListener('close',()=>history.replaceState(null,'',location.href.split('#')[0]));
if(location.hash.length>1)openCat(location.hash.slice(1));
