// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile (abre/fecha)
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('mainNav');
  menuBtn?.addEventListener('click', () => nav.classList.toggle('active'));

  // Rolagem suave para todas as âncoras internas
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
        window.scrollTo({ top, behavior: 'smooth' });
        // fechar menu mobile (se aberto)
        nav.classList.remove('active');
      }
    });
  });

  // Formulário: feedback simples (demo)
  const form = document.querySelector('#contato form');
  if (form) {
    let feedback = document.getElementById('formFeedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.id = 'formFeedback';
      form.parentNode.insertBefore(feedback, form.nextSibling);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = form.querySelector('[name="nome"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const mensagem = form.querySelector('[name="mensagem"]').value.trim();

      if (!nome || !email || !mensagem) {
        feedback.style.background = '#ffefc5';
        feedback.style.color = '#7a5200';
        feedback.textContent = 'Por favor preencha Nome, E-mail e Mensagem.';
        return;
      }

      // simula envio
      feedback.style.background = '#d1efd9';
      feedback.style.color = '#116622';
      feedback.textContent = 'Mensagem enviada! Obrigado, responderemos em breve.';
      form.reset();
    });
  }

  // Animação "aparecer ao rolar" com IntersectionObserver
  const opts = { threshold: 0.12 };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, opts);

  // observe seções e cards
  document.querySelectorAll('section, .card').forEach(el => io.observe(el));

  // atualizar ano no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
});
