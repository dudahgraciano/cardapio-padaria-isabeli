// ===========================
// MENU MOBILE TOGGLE
// ===========================

const menuToggle = document.getElementById('menuToggle');
const menu = document.querySelector('.menu');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('aberto');
  const aberto = menu.classList.contains('aberto');
  menuToggle.setAttribute('aria-expanded', aberto);
});

// Fecha menu ao clicar em link
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
  });
});

// ===========================
// LINK ATIVO COM SCROLL
// ===========================

const sections = document.querySelectorAll('section[id]');
const menuLinks = document.querySelectorAll('.menu a');

function atualizarLinkAtivo() {
  let posAtual = window.scrollY + 120;

  sections.forEach(section => {
    if (posAtual >= section.offsetTop) {
      const id = section.getAttribute('id');
      menuLinks.forEach(link => {
        link.classList.remove('ativo');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('ativo');
        }
      });
    }
  });
}

window.addEventListener('scroll', atualizarLinkAtivo, { passive: true });
atualizarLinkAtivo();

// ===========================
// ANIMAÇÃO ITENS AO SCROLL
// ===========================

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.item, .sabor-card, .categoria-header').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  observer.observe(el);
});

// ===========================
// BOTÃO "VER CARDÁPIO"
// ===========================

document.querySelector('.btn-primary')?.addEventListener('click', function(e) {
  // Comportamento padrão de âncora já cuida do scroll
  // Sem alert — experiência limpa
});