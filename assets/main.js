(()=>{const $=(s,c=document)=>[...c.querySelectorAll(s)],H=$('.hdr')[0],bar=document.getElementById('bar');
addEventListener('load',()=>setTimeout(()=>document.getElementById('pre').classList.add('done'),350));
addEventListener('scroll',()=>{H.classList.toggle('sc',scrollY>10);bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
const m=$('.menu')[0];$('.burger')[0].onclick=()=>m.classList.toggle('open');
$('.menu>li').forEach(l=>{const a=l.querySelector('a');if(l.querySelector('.dd'))a.addEventListener('click',e=>{if(innerWidth<=900){e.preventDefault();l.classList.toggle('open')}})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);const c=e.target.querySelector('[data-n]');if(c)cnt(c)}}),{threshold:.15});
$('.rv').forEach((e,i)=>{e.style.setProperty('--d',(i%4)*.12+'s');io.observe(e)});
function cnt(el){const n=+el.dataset.n,s=el.dataset.s||'',t=1600,t0=performance.now();(function f(t1){const p=Math.min((t1-t0)/t,1);el.textContent=Math.floor(n*(1-Math.pow(1-p,3))).toLocaleString()+s;if(p<1)requestAnimationFrame(f)})(t0)}
const sl=$('.sl'),dt=$('.dots button');if(sl.length){let k=0;const go=i=>{k=i;sl.forEach((s,j)=>s.classList.toggle('on',j==i));dt.forEach((d,j)=>d.classList.toggle('on',j==i))};dt.forEach((d,i)=>d.onclick=()=>go(i));setInterval(()=>go((k+1)%sl.length),5500)}
$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h&&h.endsWith('.html')&&!a.target)a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=h,280)})});
const WA=document.body.dataset.wa;
$('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);let t=f.dataset.wa+'\n';d.forEach((v,k)=>t+=k+': '+v+'\n');window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank')}));
$('.chips button').forEach(b=>b.onclick=()=>{$('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const i=document.getElementById('amt');if(i)i.value=b.dataset.a});
})();
