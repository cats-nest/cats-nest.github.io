const D=window.NEST_DATA,$=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400)};
const logo=`<svg viewBox="0 0 40 40"><path d="M5 20 20 7l15 13v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="#E8DDCC" stroke="#B49A80" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 31v-8l3 2h8l3-2v8z" fill="#B49A80"/><path d="M13 23v-4l3 2zM27 23v-4l-3 2z" fill="#B49A80"/><circle cx="17.5" cy="27" r=".9" fill="#F8F5EF"/><circle cx="22.5" cy="27" r=".9" fill="#F8F5EF"/></svg>`;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=logo);
document.querySelectorAll('a.discord').forEach(a=>a.href=D.discordUrl);
$('.burger').onclick=()=>{const o=$('nav').classList.toggle('open');$('.burger').setAttribute('aria-expanded',o)};

$('#rules-list').innerHTML=D.rules.map((r,i)=>`<div class="card rule${i===0?' open':''}"><button aria-expanded="${i===0}"><span class="n">${String(i+1).padStart(2,'0')}</span><span class="t">${r.t}</span><i class="chev"></i></button><div class="d">${r.d}</div></div>`).join('');
const set=(el,o)=>{el.classList.toggle('open',o);el.querySelector('button').setAttribute('aria-expanded',o)};
$('#rules-list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=b.parentElement;set(r,!r.classList.contains('open'))});
$('#openAll').onclick=()=>document.querySelectorAll('.rule').forEach(r=>set(r,true));
$('#closeAll').onclick=()=>document.querySelectorAll('.rule').forEach(r=>set(r,false));

// 次導覽高亮
const links=[...document.querySelectorAll('.subnav a')],secs=links.map(a=>$(a.getAttribute('href')));
function spy(){const y=scrollY+170;let k=0;secs.forEach((s,i)=>{if(s.offsetTop<=y)k=i});links.forEach((a,i)=>a.classList.toggle('on',i===k))}
addEventListener('scroll',spy,{passive:true});spy();
