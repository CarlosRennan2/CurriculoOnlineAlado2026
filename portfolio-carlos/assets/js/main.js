/* ============================================================
   MAIN.JS — Comportamentos compartilhados por todas as páginas
   1. Alternador de tema claro/escuro (persiste entre páginas via localStorage)
   2. Menu hamburguer (mobile)
   3. Marcação do link ativo no menu, conforme a página atual
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ──────────────────────────────────────
     1. TEMA CLARO / ESCURO
     Usa localStorage para que o tema escolhido
     se mantenha ao navegar entre as páginas.
  ────────────────────────────────────── */
  const themeBtn = document.getElementById('theme-toggle');
  const body     = document.body;

  // Recupera tema salvo (padrão: escuro)
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.add('light');
    themeBtn.textContent = '☀️ Claro';
  } else {
    themeBtn.textContent = '🌙 Escuro';
  }

  themeBtn.addEventListener('click', function () {
    const isLight = body.classList.toggle('light');
    themeBtn.textContent = isLight ? '☀️ Claro' : '🌙 Escuro';
    // Salva a preferência para as próximas páginas/visitas
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });


  /* ──────────────────────────────────────
     2. MENU HAMBURGUER (MOBILE)
  ────────────────────────────────────── */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks   = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    // Fecha o menu ao clicar em um link (útil em single-page,
    // mas inofensivo aqui já que cada link leva a outra página)
    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }


  /* ──────────────────────────────────────
     3. LINK ATIVO NO MENU
     Compara o nome do arquivo atual (ex: formacao.html)
     com o atributo href de cada link para destacar
     a página em que o usuário está.
  ────────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link').forEach(function (link) {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });


  /* ──────────────────────────────────────
     4. ANIMAÇÃO DAS BARRAS DE HABILIDADE
     (só executa se existirem na página, ex: formacao.html)
  ────────────────────────────────────── */
  const skillBars = document.querySelectorAll('.skill-fill');
  if (skillBars.length > 0) {
    // Pequeno delay para garantir que a transição CSS seja percebida
    setTimeout(function () {
      skillBars.forEach(function (bar) {
        bar.style.width = bar.dataset.level + '%';
      });
    }, 200);
  }

});
