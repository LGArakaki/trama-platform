/**
 * TRAMA PLATFORM — v0.1.3
 * Script principal (Vanilla JS, sem dependências externas)
 */
(function () {
  'use strict';

  /* 1. Registro do Service Worker (PWA) */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {
        // Silencioso quando aberto via file://
      });
    });
  }

  /* 2. Menu Mobile Responsivo e Acessível */
  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.getElementById('menu-principal');

  function closeMenu() {
    if (!navToggle || !siteNav) return;
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* 3. Destaque Automático da Página Atual no Menu */
  var currentPath = window.location.pathname;
  var currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  document.querySelectorAll('.nav-link').forEach(function (link) {
    var href = link.getAttribute('href') || '';
    var linkFile = href.replace('./', '');
    if (linkFile === currentFile) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* 4. Animação Discreta de Entrada (Melhoria Progressiva + Segurança contra falha) */
  try {
    var revealElements = document.querySelectorAll('.reveal');
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      revealElements.length > 0 &&
      !prefersReducedMotion &&
      'IntersectionObserver' in window
    ) {
      document.documentElement.classList.add('js-reveal-enabled');

      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  } catch (err) {
    document.documentElement.classList.remove('js-reveal-enabled');
  }

  /* 5. Validação Local do Formulário de Contato (sem envio ou armazenamento) */
  var contactForm = document.getElementById('contato-form');
  if (contactForm) {
    var feedbackBox = document.getElementById('form-feedback');

    var setError = function (fieldId, message) {
      var input = document.getElementById(fieldId);
      var errorEl = document.getElementById(fieldId + '-error');
      if (input) {
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
      }
      if (errorEl) {
        errorEl.textContent = message || '';
      }
    };

    var isValidEmail = function (email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nome = (document.getElementById('nome').value || '').trim();
      var empresa = (document.getElementById('empresa').value || '').trim();
      var email = (document.getElementById('email').value || '').trim();
      var necessidade = (document.getElementById('necessidade').value || '').trim();

      var hasError = false;

      if (nome.length < 2) {
        setError('nome', 'Informe seu nome (mínimo 2 caracteres).');
        hasError = true;
      } else {
        setError('nome', '');
      }

      if (empresa.length < 2) {
        setError('empresa', 'Informe o nome da empresa ou negócio (mínimo 2 caracteres).');
        hasError = true;
      } else {
        setError('empresa', '');
      }

      if (!isValidEmail(email)) {
        setError('email', 'Informe um e-mail válido (exemplo: nome@empresa.com).');
        hasError = true;
      } else {
        setError('email', '');
      }

      if (necessidade.length < 15) {
        setError('necessidade', 'Descreva sua necessidade com pelo menos 15 caracteres.');
        hasError = true;
      } else {
        setError('necessidade', '');
      }

      if (!feedbackBox) return;

      feedbackBox.className = 'form-feedback is-visible';

      if (hasError) {
        feedbackBox.classList.add('form-feedback-error');
        feedbackBox.textContent =
          'Corrija os campos destacados. Nenhum dado foi enviado ou armazenado.';
        var firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      feedbackBox.classList.add('form-feedback-notice');
      feedbackBox.textContent =
        'Campos validados localmente com sucesso. Nenhuma mensagem foi enviada, recebida ou armazenada, pois esta versão (0.1.3) não possui integração com servidor.';
    });
  }
})();
