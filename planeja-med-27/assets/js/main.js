/* Planeja Med 2027 · scripts da LP (sem dependências) */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---------- Reveal ao rolar ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Formulário ---------- */
  var form = document.getElementById('form-inscricao');
  if (!form) return;

  var zap = form.querySelector('[name="whatsapp"]');
  var status = form.querySelector('.form__status');
  var button = form.querySelector('button[type="submit"]');

  // Máscara (00) 00000-0000
  zap.addEventListener('input', function () {
    var d = zap.value.replace(/\D/g, '').slice(0, 11);
    var out = d;
    if (d.length > 2) out = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length > 7) out = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    zap.value = out;
  });

  var rules = {
    nome: function (v) { return v.trim().length >= 2 || 'Digite seu nome.'; },
    whatsapp: function (v) { return v.replace(/\D/g, '').length >= 10 || 'Digite um WhatsApp com DDD.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Digite um e-mail válido.'; },
    especialidade: function (v) { return v.trim().length >= 2 || 'Conte qual é a sua especialidade.'; }
  };

  function check(input) {
    var field = input.closest('.field');
    var ok = rules[input.name](input.value);
    field.classList.toggle('is-invalid', ok !== true);
    input.setAttribute('aria-invalid', ok === true ? 'false' : 'true');
    field.querySelector('.field__error').textContent = ok === true ? '' : ok;
    return ok === true;
  }

  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { if (input.value) check(input); });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('is-invalid')) check(input);
    });
  });

  // Repassa UTMs da URL junto com a inscrição
  function payload() {
    var data = {};
    Object.keys(rules).forEach(function (n) { data[n] = form.elements[n].value.trim(); });
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^(utm_|fbclid|gclid)/.test(k)) data[k] = v;
    });
    data.pagina = location.href.split('?')[0];
    return data;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    status.textContent = '';

    var first = null;
    Object.keys(rules).forEach(function (n) {
      if (!check(form.elements[n]) && !first) first = form.elements[n];
    });
    if (first) { first.focus(); return; }

    var next = form.getAttribute('action') || 'obrigado.html';
    var endpoint = form.getAttribute('data-endpoint');

    if (!endpoint) { location.href = next; return; }

    button.disabled = true;
    button.textContent = 'Enviando…';
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload())
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      location.href = next;
    }).catch(function () {
      button.disabled = false;
      button.textContent = 'Quero minha vaga gratuita';
      status.textContent = 'Não foi possível enviar agora. Confira sua conexão e tente de novo.';
    });
  });
})();
