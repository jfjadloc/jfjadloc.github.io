document.getElementById('yr').textContent = new Date().getFullYear();

// reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// count-up numbers
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => n.toLocaleString('en-US');
const counter = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suffix = el.dataset.suffix || '';
    counter.unobserve(el);
    if(reduce){ el.textContent = fmt(end)+suffix; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = now=>{
      const p = Math.min((now-t0)/dur,1), eased = 1-Math.pow(1-p,3);
      el.textContent = fmt(Math.round(end*eased)) + (p===1?suffix:'');
      if(p<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>counter.observe(el));

// site screenshots: show the fallback title if a live thumbnail can't load
document.querySelectorAll('.shot img').forEach(img=>{
  img.addEventListener('error',()=>{ img.parentElement.classList.add('no-img'); img.remove(); });
});
