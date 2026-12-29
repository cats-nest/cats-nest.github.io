const D=window.NEST_DATA;
const $=s=>document.querySelector(s);
const toast=(m)=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400)};

// 貓頭像（SVG，依成員配色）
const catSVG=m=>`<svg viewBox="0 0 120 120" role="img" aria-label="${m.name}的頭像"><path d="M24 52 30 18l30 16zM96 52 90 18 60 34z" fill="${m.ear}"/><path d="M31 30l-3 14 14-8zM89 30l3 14-14-8z" fill="#EBD0C6" opacity=".8"/><ellipse cx="60" cy="68" rx="38" ry="34" fill="${m.fur}"/><ellipse cx="47" cy="66" rx="3.4" ry="4.6" fill="#51463E"/><ellipse cx="73" cy="66" rx="3.4" ry="4.6" fill="#51463E"/><path d="M56 76q4 4 8 0" stroke="#51463E" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="76" rx="6" ry="4" fill="#E9B8A8" opacity=".55"/><ellipse cx="82" cy="76" rx="6" ry="4" fill="#E9B8A8" opacity=".55"/><path d="M20 70h14M20 76l13-2M100 70H86M100 76l-13-2" stroke="#51463E" stroke-width="1.2" opacity=".4"/></svg>`;
const logo=`<svg viewBox="0 0 40 40"><path d="M5 20 20 7l15 13v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="#E8DDCC" stroke="#B49A80" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 31v-8l3 2h8l3-2v8z" fill="#B49A80"/><path d="M13 23v-4l3 2zM27 23v-4l-3 2z" fill="#B49A80"/><circle cx="17.5" cy="27" r=".9" fill="#F8F5EF"/><circle cx="22.5" cy="27" r=".9" fill="#F8F5EF"/></svg>`;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=logo);
document.querySelectorAll('a.discord').forEach(a=>a.href=D.discordUrl);

// 四頁導覽由相對路徑連接
$('.burger').onclick=()=>{const n=$('nav'),o=n.classList.toggle('open');$('.burger').setAttribute('aria-expanded',o)};

// 佈告欄
$('#notes').innerHTML=D.announcements.map((a,i)=>`<div class="note${i===0?' open':''}"><button aria-expanded="${i===0}"><time>${a.date}</time><span class="t">${a.title}</span><i class="chev"></i></button><div class="body">${a.body}</div></div>`).join('');
$('#notes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.parentElement,o=!n.classList.contains('open');n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});

// 今日的偶遇
const pool=D.members.filter(m=>m.featured); // 目前只固定顯示雞老大；其他成員之後把 featured 打開即可加入隨機
let cur=-1;
function meet(first){let i;do{i=Math.floor(Math.random()*pool.length)}while(i===cur&&pool.length>1);cur=i;const m=pool[i];
 const c=$('#cat');
  c.innerHTML=`<div class="fade">${m.result?`<div class="rimg"><img src="${m.result}" alt="${m.breed}的結果插圖"></div>`:'<div class="rimg empty"></div>'}<div class="idrow"><div class="avatar"><img src="${m.img||D.defaultAvatar}" alt="${m.name}的頭像"></div><div class="who"><h3>${m.name}</h3><div class="breed">${m.breed||''}</div></div></div>${m.charm?`<div class="charm">「${m.charm}」</div>`:''}<p class="bio">${m.bio}</p></div>`;}
meet();
$('#again').onclick=()=>meet();
$('#know').onclick=()=>{const m=pool[cur];if(m)location.href='members.html#'+encodeURIComponent(m.id)};
$('#cat').onclick=e=>{if(e.target.closest('.avatar,h3'))$('#know').click()};
$('#cat').style.cursor='pointer';

// 活動
$('#eventlist').innerHTML=D.events.map((v,i)=>`<button class="card ev" data-i="${i}"><div class="evimg"><img src="${v.img}" alt="${v.alt}"></div><div class="evtx"><div class="d">${v.date}　${v.time}</div><h3>${v.title}</h3><p>${v.desc}</p></div><span class="go">查看活動資訊 →</span></button>`).join('');
const dlg=$('#dlg');
$('#eventlist').addEventListener('click',e=>{const b=e.target.closest('.ev');if(!b)return;const v=D.events[b.dataset.i];
 dlg.querySelector('.content').innerHTML=`<img src="${v.img}" alt="${v.alt}"><div class="in"><div class="d">${v.date}　${v.time}</div><h3>${v.title}</h3><p>${v.detail}</p><div class="btns" style="justify-content:flex-start"><a class="btn pri" href="${D.discordUrl}" target="_blank" rel="noopener">前往 Discord 活動公告</a><button class="btn" id="close">關閉</button></div></div>`;
 dlg.showModal();dlg.querySelector('#close').onclick=()=>dlg.close()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

// 回憶
$('#mems').innerHTML=D.memories.map(m=>`<article class="card m"><div class="ph"><img src="${m.img}" alt="${m.alt}"></div><div class="tx"><time>${m.date}</time><h3>${m.title}</h3><p>${m.desc}</p></div></article>`).join('');

// 飄浮微粒
(function(){const c=$('#motes'),x=c.getContext('2d');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 let w,h,ps=[];const fit=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;ps=Array.from({length:w<720?18:34},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.2+.8,s:Math.random()*.25+.08,p:Math.random()*6}))};
 fit();addEventListener('resize',fit);
 (function f(t){x.clearRect(0,0,w,h);ps.forEach(p=>{p.y-=p.s;p.x+=Math.sin(t/1800+p.p)*.25;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=`rgba(255,238,200,${.35+.3*Math.sin(t/900+p.p)})`;x.fill()});requestAnimationFrame(f)})(0)})();

// 橫幅輪播
(function(){const S=(D.heroSlides||[]).slice(0,5);if(!S.length)return;
 const box=$('#slides'),dots=$('#dots');let i=0,timer;
 box.innerHTML=S.map((s,k)=>`<img src="${s.src}" alt="${s.alt}" class="${k?'':'on'}">`).join('');
 dots.innerHTML=S.map((s,k)=>`<button role="tab" aria-label="第 ${k+1} 張" class="${k?'':'on'}"></button>`).join('');
 const imgs=box.children,ds=dots.children;
 function go(n){i=(n+S.length)%S.length;[...imgs].forEach((e,k)=>e.classList.toggle('on',k===i));[...ds].forEach((e,k)=>e.classList.toggle('on',k===i));}
 const play=()=>{stop();if(S.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(i+1),5000)};
 const stop=()=>clearInterval(timer);
 $('#prev').onclick=()=>{go(i-1);play()};$('#next').onclick=()=>{go(i+1);play()};
 dots.onclick=e=>{const k=[...ds].indexOf(e.target);if(k>-1){go(k);play()}};
 if(S.length<2)document.querySelectorAll('.car-btn,.dots').forEach(e=>e.style.display='none');
 const f=$('.frame');f.addEventListener('mouseenter',stop);f.addEventListener('mouseleave',play);
 let x0=null;f.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;stop()},{passive:true});
 f.addEventListener('touchend',e=>{if(x0!==null){const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));x0=null}play()});
 play();})();
