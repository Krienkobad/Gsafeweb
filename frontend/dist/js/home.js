/* Slider trang chủ */
(()=>{
if(window.__gsafeHomeCleanup)window.__gsafeHomeCleanup();
const timers=[],listeners=[];
const every=(fn,ms)=>timers.push(setInterval(fn,ms));
const listen=(target,event,fn)=>{target.addEventListener(event,fn);listeners.push([target,event,fn])};
window.__gsafeHomeCleanup=()=>{
 timers.forEach(clearInterval);
 listeners.forEach(([target,event,fn])=>target.removeEventListener(event,fn));
};
/* Slider helpers */
function dots(el,n,go){el.innerHTML=Array.from({length:n},(_,i)=>`<button aria-label="${i+1}"></button>`).join('');[...el.children].forEach((b,i)=>b.onclick=()=>go(i));return i=>[...el.children].forEach((b,j)=>b.classList.toggle('on',i===j));}

/* Hero */
(()=>{const h=document.getElementById('hero'),t=h.querySelector('.track'),n=t.children.length;let i=0;
 const mark=dots(h.querySelector('.dots'),n,k=>{i=k;show()});
 function show(){t.style.transform=`translateX(-${i*100}%)`;mark(i)}
 h.querySelector('.prev').onclick=()=>{i=(i-1+n)%n;show()};h.querySelector('.next').onclick=()=>{i=(i+1)%n;show()};
 show();every(()=>{i=(i+1)%n;show()},5000);})();

/* Dịch vụ */
(()=>{const items=[
 ['THU THẬP TÍN HIỆU CẢNH BÁO','Từ tủ trung tâm báo cháy tại các điểm như cây xăng, chung cư, chợ, tòa nhà, TTTM','<circle cx="12" cy="12" r="2"/><path d="M8 8a5.6 5.6 0 0 0 0 8M16 8a5.6 5.6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>'],
 ['BÁO ĐỘNG ĐA KÊNH','Gọi điện thoại, gửi tin nhắn cảnh báo đến chủ tòa nhà và các đơn vị PCCC','<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM10 20a2 2 0 0 0 4 0M3.5 7.5A9 9 0 0 1 6 4M20.5 7.5A9 9 0 0 0 18 4"/>'],
 ['TRUYỀN TIN GPRS/SMS','Gửi cảnh báo đến trung tâm quản lý thông qua đường truyền ổn định','<path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/>'],
 ['HỖ TRỢ LỰC LƯỢNG PCCC','Trong công tác phòng ngừa và điều hành tác chiến khi xảy ra cháy nổ','<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>']];
 const s=document.getElementById('svc'),strip=s.querySelector('.strip');
 strip.innerHTML=items.map(x=>`<div class="slide"><div class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${x[2]}</svg></div><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join('');
 let i=0;const n=items.length;
 function show(){const w=strip.children[0].offsetWidth;const vw=s.offsetWidth;strip.style.transform=`translateX(${vw/2-w/2-i*w}px)`;[...strip.children].forEach((c,j)=>c.style.opacity=j===i?1:.75)}
 s.querySelector('.prev').onclick=()=>{i=(i-1+n)%n;show()};s.querySelector('.next').onclick=()=>{i=(i+1)%n;show()};
 listen(window,'resize',show);show();every(()=>{i=(i+1)%n;show()},4500);})();

/* Đối tác */
(()=>{const ptStrip=document.getElementById('ptStrip');const n=ptStrip.children.length/2;let i=0;const mark=dots(document.getElementById('ptDots'),n,k=>{i=k;show()});
 function show(){const c=ptStrip.children[0];const step=ptStrip.children[1].offsetLeft-c.offsetLeft;ptStrip.style.transform=`translateX(-${i*step}px)`;mark(i)}
 listen(window,'resize',show);show();every(()=>{i=(i+1)%n;show()},3500);})();

/* Prototype: chặn điều hướng các liên kết */
document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
})();
