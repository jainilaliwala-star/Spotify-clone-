// small helpers: toggle nav
function toggleNav(id, navId) {
  const btn = document.getElementById(id);
  const nav = document.getElementById(navId);
  if (!btn || !nav) return;
  btn.addEventListener('click', ()=> {
    if (nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });
}
toggleNav('nav-toggle','main-nav');
toggleNav('nav-toggle-2','main-nav-2');
toggleNav('nav-toggle-3','main-nav-3');
toggleNav('nav-toggle-4','main-nav-4');
toggleNav('nav-toggle-5','main-nav-5');

// Year update on index page
document.addEventListener('DOMContentLoaded', ()=>{
  const y = new Date().getFullYear();
  const ids = ['year','year2','year3','year4','year5'];
  ids.forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.textContent = y;
  });

  // gallery lightbox
  const imgEls = document.querySelectorAll('.gallery-item');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbClose = document.getElementById('lb-close');
  imgEls.forEach(img=>{
    img.addEventListener('click', ()=>{
      if(!lb || !lbImg) return;
      lbImg.src = img.src;
      lb.style.display = 'flex';
      lb.setAttribute('aria-hidden','false');
    });
  });
  if (lbClose) lbClose.addEventListener('click', ()=>{ lb.style.display='none'; lb.setAttribute('aria-hidden','true'); });
  if (lb) lb.addEventListener('click', (e)=>{ if (e.target===lb) { lb.style.display='none'; lb.setAttribute('aria-hidden','true'); }});
});