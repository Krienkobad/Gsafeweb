/* Tương tác dùng chung: modal, thông báo prototype, nền chuột, menu di động */
(()=>{
// Link kiểu cũ #/duong-dan -> /duong-dan
if(location.hash.startsWith('#/'))location.replace(location.hash.slice(1)||'/');

function openModal(id){const m=document.getElementById(id);if(m)m.classList.add('open')}
window.__note=()=>{const n=document.getElementById('protoNote');n.classList.add('show');clearTimeout(n._t);n._t=setTimeout(()=>n.classList.remove('show'),1800)};

document.addEventListener('click',e=>{
 const c=e.target.closest('[data-close]');
 if(c){c.closest('.modal').classList.remove('open');if(c.hasAttribute('data-note'))__note()}
 if(e.target.classList&&e.target.classList.contains('modal'))e.target.classList.remove('open');
 if(e.target.closest('[data-quote]')){e.preventDefault();document.body.classList.remove('nav-open');openModal('quoteModal')}
 const a=e.target.closest('a[href="#"]');if(a){e.preventDefault();__note()}
 if(e.target.closest('.burger')){document.body.classList.toggle('nav-open')}
});
document.addEventListener('change',e=>{
 if(!e.target.matches('#quoteModal input[name=q1]'))return;
 const y=e.target.value==='1';document.getElementById('q1yes').hidden=!y;document.getElementById('q1more').hidden=false
});
document.addEventListener('gsafe:page-rendered',()=>{
 document.querySelectorAll('[data-open-modal]').forEach(el=>setTimeout(()=>openModal(el.dataset.openModal),50))
});

// Nền trang chủ di chuyển theo chuột
document.addEventListener('mousemove',e=>{
 const l=document.querySelector('#homeBg div');
 const canMoveBackground=!document.body.classList.contains('plain-mode')||document.body.classList.contains('policy-mode');
 if(l&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('auth-mode')&&canMoveBackground){
  const x=(e.clientX/innerWidth-.5)*-2,y=(e.clientY/innerHeight-.5)*-2;
  l.style.transform=`translate(${x}%,${y}%)`
 }
});
})();
