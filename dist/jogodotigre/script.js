// A navegação fica disponível sem JavaScript e recolhe em telas pequenas.
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navegacao');
const compact = window.matchMedia('(max-width: 44rem)');

function setMenu(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  navigation.hidden = compact.matches && !expanded;
}

menu.hidden = false;
setMenu(false);
compact.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(navigation.hidden));
navigation.addEventListener('click', (event) => {
  if (compact.matches && event.target.closest('a')) {
    menu.focus({ preventScroll: true });
    setMenu(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Ativa o botão final quando a URL oficial for inserida no HTML.
const finalDownload = document.querySelector('[data-final-download]');
if (finalDownload.getAttribute('href') !== '#download') {
  finalDownload.hidden = false;
  document.querySelector('[data-store-placeholder]').hidden = true;
}

// O conteúdo já vem visível no HTML, inclusive sem suporte a animações.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .steps li, .gallery figure, .symbols li')
    .forEach((element) => observer.observe(element));
}
