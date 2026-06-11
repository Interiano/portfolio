// scroll progress bar
const bar = document.getElementById('progress');
// circuit traces etched by scroll, in stages
const wires = document.querySelectorAll('.bg-net .wire');
const STAGES = 4;
wires.forEach(w=>{
  const len = w.getTotalLength();
  w.style.strokeDasharray = len;
  w.style.strokeDashoffset = len;
});
const stageDone = new Array(STAGES).fill(false);
function setStageLit(stage, lit){
  document.querySelectorAll(`.bg-net [data-stage="${stage}"].pads, .bg-net [data-stage="${stage}"].pulses`)
    .forEach(el=>el.classList.toggle('lit', lit));
}
const aboutEl = document.getElementById('about');
function onScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  bar.style.width = (p*100) + '%';

  // fade page from white to navy as About scrolls in
  document.body.classList.toggle('dark', scrollY > aboutEl.offsetTop - innerHeight*0.62);

  // stages etch from the very top, finishing slightly early so the last
  // nodes light up before the reader hits the bottom
  const p2 = Math.min(1, p / 0.85);
  for(let s=0; s<STAGES; s++){
    const start = s/STAGES, end = (s+1)/STAGES;
    const local = Math.min(1, Math.max(0, (p2 - start) / (end - start)));
    wires.forEach(w=>{
      if(+w.dataset.stage !== s) return;
      const len = w.getTotalLength();
      w.style.strokeDashoffset = len * (1 - local);
    });
    const done = local >= 0.98;
    if(done !== stageDone[s]){ stageDone[s] = done; setStageLit(s, done); }
  }
}
addEventListener('scroll', onScroll, {passive:true});
onScroll();

// reveal on scroll
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', ()=>{
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded','false');
}));
