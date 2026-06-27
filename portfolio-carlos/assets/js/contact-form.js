/* ============================================================
   CONTACT-FORM.JS — Validação e simulação de envio
   Usado apenas em contato.html
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const form       = document.getElementById('contact-form');
  const modal      = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');

  if (!form) return; // segurança: só executa se o form existir nesta página

  // Valida formato de e-mail com expressão regular básica
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(inputId, errorId) {
    document.getElementById(inputId).classList.add('error');
    document.getElementById(errorId).classList.add('visible');
  }

  function clearError(inputId, errorId) {
    document.getElementById(inputId).classList.remove('error');
    document.getElementById(errorId).classList.remove('visible');
  }

  // Remove erro enquanto o usuário digita
  ['nome', 'email', 'mensagem'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () {
      clearError(id, 'erro-' + id);
    });
  });

  // Intercepta o submit do formulário
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // evita recarregar a página

    const nome     = document.getElementById('nome').value.trim();
    const email    = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    let valido     = true;

    // Valida NOME
    if (nome === '') {
      showError('nome', 'erro-nome');
      valido = false;
    } else {
      clearError('nome', 'erro-nome');
    }

    // Valida E-MAIL (presença + formato)
    if (email === '' || !isValidEmail(email)) {
      showError('email', 'erro-email');
      valido = false;
    } else {
      clearError('email', 'erro-email');
    }

    // Valida MENSAGEM
    if (mensagem === '') {
      showError('mensagem', 'erro-mensagem');
      valido = false;
    } else {
      clearError('mensagem', 'erro-mensagem');
    }

    // Se tudo válido: limpa o form e exibe modal de confirmação
    if (valido) {
      form.reset();
      modal.classList.add('open');
    }
  });

  // Fecha o modal ao clicar em "Fechar"
  modalClose.addEventListener('click', function () {
    modal.classList.remove('open');
  });

  // Fecha o modal ao clicar fora da caixa
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      modal.classList.remove('open');
    }
  });

});
