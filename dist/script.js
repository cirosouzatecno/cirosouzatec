const menu=document.getElementById('menu'),nav=document.getElementById('navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('tipo').value=a.dataset.service;}));const form=document.getElementById('briefing'),result=document.getElementById('result');let briefing='';form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);briefing=['BRIEFING — CIROSOUZAT','','Nome: '+f.get('nome'),'E-mail: '+f.get('email'),'Tipo de projeto: '+f.get('tipo'),'','Descrição:',f.get('descricao')].join('\n');result.hidden=false;document.getElementById('copy-status').textContent='';result.scrollIntoView({behavior:'smooth',block:'nearest'});});form.addEventListener('input',()=>{result.hidden=true;});document.getElementById('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([briefing],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='briefing-cirosouzat.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(briefing);document.getElementById('copy-status').textContent='Texto copiado.';}catch{document.getElementById('copy-status').textContent='Não foi possível copiar. Use a opção de baixar.';}});

const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const slides = [...carousel.querySelectorAll('.carousel-slide')];
  const controls = carousel.querySelector('.carousel-controls');
  const rotation = carousel.querySelector('[data-rotation]');
  const count = carousel.querySelector('.carousel-count');
  const announcement = carousel.querySelector('.carousel-announcement');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let playing = !reducedMotion.matches;
  let hovering = false;
  let timer;

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (!playing || hovering || document.hidden) return;

    timer = window.setTimeout(() => showSlide(index + 1), 5500);
  }

  function setPlaying(enabled) {
    playing = enabled;
    rotation.textContent = playing ? 'Pausar' : 'Reproduzir';
    scheduleRotation();
  }

  function showSlide(position, manual = false) {
    slides[index].hidden = true;
    index = (position + slides.length) % slides.length;
    const current = slides[index];
    current.hidden = false;
    count.textContent = (index + 1) + ' / ' + slides.length;

    const next = slides[(index + 1) % slides.length];
    next.querySelector('img').loading = 'eager';

    if (manual) {
      announcement.textContent = count.textContent + ' · ' + current.querySelector('figcaption').textContent;
    }

    scheduleRotation();
  }

  carousel.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showSlide(index + Number(button.dataset.step), true));
  });

  rotation.addEventListener('click', () => setPlaying(!playing));
  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    scheduleRotation();
  });
  carousel.addEventListener('pointerleave', () => {
    hovering = false;
    scheduleRotation();
  });
  carousel.addEventListener('focusin', event => {
    if (!carousel.contains(event.relatedTarget) && event.target.matches(':focus-visible')) {
      setPlaying(false);
    }
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setPlaying(false);
  });

  controls.hidden = false;
  setPlaying(playing);
  showSlide(0);
}
