/* Planeja Med 2027 · scripts da LP e do obrigado (sem dependências)
   Configuração da campanha: assets/js/config.js */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  var CFG = window.PM_CONFIG || {};
  var KEY = 'pm27:';
  function store(k, v) { try { sessionStorage.setItem(KEY + k, v); } catch (e) {} }
  function read(k) { try { return sessionStorage.getItem(KEY + k) || ''; } catch (e) { return ''; } }
  function drop(k) { try { sessionStorage.removeItem(KEY + k); } catch (e) {} }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---------- Medição: Meta Pixel e GA4 (só carregam se configurados) ---------- */
  if (CFG.pixelId) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', CFG.pixelId);
    window.fbq('track', 'PageView');
  }
  if (CFG.ga4Id) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.ga4Id);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CFG.ga4Id);
  }
  function track(name, params, id) {
    if (window.fbq) window.fbq('track', name, params || {}, id ? { eventID: id } : undefined);
    if (window.gtag) window.gtag('event', name === 'Lead' ? 'generate_lead' : name, params || {});
  }

  /* ---------- Data e horário da aula ---------- */
  var hora = (CFG.horario || '').trim();
  $all('[data-hora]').forEach(function (el) {
    if (hora) el.textContent = el.getAttribute('data-hora').replace('{h}', hora);
    else el.remove();
  });
  $all('[data-sem-hora]').forEach(function (el) { if (hora) el.remove(); });

  /* ---------- Contador até a aula ---------- */
  var alvo = new Date(CFG.inicioISO || ((CFG.data || '2026-12-20') + 'T00:00:00-03:00'));
  var contadores = $all('[data-contador]');
  function tick() {
    var ms = alvo - new Date();
    contadores.forEach(function (el) {
      if (ms <= 0) { el.textContent = CFG.inicioISO ? 'A aula já começou' : 'É hoje'; return; }
      var d = Math.floor(ms / 864e5);
      var h = Math.floor(ms / 36e5) % 24;
      var m = Math.floor(ms / 6e4) % 60;
      if (CFG.inicioISO) {
        el.textContent = 'Começa em ' + (d ? d + 'd ' : '') + h + 'h ' + String(m).padStart(2, '0') + 'min';
      } else {
        var dias = Math.ceil(ms / 864e5);
        el.textContent = dias === 1 ? 'Falta 1 dia' : 'Faltam ' + dias + ' dias';
      }
    });
  }
  if (contadores.length) { tick(); setInterval(tick, 30000); }

  /* ---------- Links do WhatsApp da equipe ---------- */
  $all('[data-wa-equipe]').forEach(function (el) {
    if (!CFG.whatsappEquipe) { el.remove(); return; }
    el.href = 'https://wa.me/' + CFG.whatsappEquipe;
  });

  /* ---------- Reveal ao rolar ---------- */
  var items = $all('[data-reveal]');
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

  /* ---------- Barra fixa inferior ----------
     Aparece depois da primeira dobra (onde está o formulário) e some
     de novo se o formulário voltar para a tela. */
  var bar = document.querySelector('.bottom-nav');
  var form0 = document.getElementById('form-inscricao');
  if (bar && form0 && 'IntersectionObserver' in window) {
    var barIo = new IntersectionObserver(function (entries) {
      var e = entries[0];
      var passou = !e.isIntersecting && e.boundingClientRect.top < 0;
      bar.classList.toggle('is-on', passou);
    }, { threshold: 0 });
    barIo.observe(form0);
  }

  /* ---------- Botões que levam ao formulário ----------
     Rola até o form e já deixa o cursor no primeiro campo. */
  $all('a[href="#form-inscricao"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var alvoForm = document.getElementById('form-inscricao');
      if (!alvoForm) return;
      setTimeout(function () {
        var campo = alvoForm.elements.nome;
        if (campo && !campo.value) campo.focus({ preventScroll: true });
      }, 650);
    });
  });

  /* ---------- Página de obrigado ---------- */
  var nomeEl = document.querySelector('[data-nome-lead]');
  if (nomeEl) {
    var primeiro = read('nome').trim().split(/\s+/)[0];
    if (primeiro) nomeEl.textContent = ', ' + primeiro;
  }
  $all('.js-grupo').forEach(function (el) {
    var href = CFG.grupoWhatsapp || (CFG.whatsappEquipe ? 'https://wa.me/' + CFG.whatsappEquipe : '');
    if (href) el.href = href; else el.setAttribute('aria-disabled', 'true');
  });
  var agenda = document.querySelector('.js-agenda');
  if (agenda) {
    var dia = (CFG.data || '2026-12-20').replace(/-/g, '');
    var datas = dia + '/' + dia.slice(0, 6) + String(+dia.slice(6) + 1).padStart(2, '0');
    if (CFG.inicioISO) {
      var ini = new Date(CFG.inicioISO);
      var fim = new Date(ini.getTime() + (CFG.duracaoHoras || 2) * 36e5);
      var z = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
      datas = z(ini) + '/' + z(fim);
    }
    var det = 'Aula online, ao vivo e gratuita com Guilherme Oliveira, Rogério Magalhães e Dr. Domingos Mantelli. O link chega pelo grupo de WhatsApp' +
      (CFG.grupoWhatsapp ? ': ' + CFG.grupoWhatsapp : '.');
    agenda.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Planeja Med 2027 · Aula ao vivo') +
      '&dates=' + datas + '&details=' + encodeURIComponent(det);
  }
  var convite = document.querySelector('.js-convite');
  if (convite) {
    var url = location.href.replace(/obrigado\.html.*$/, '');
    convite.href = 'https://wa.me/?text=' + encodeURIComponent(
      'Me inscrevi numa aula gratuita e ao vivo sobre o plano de 2027 da clínica: meta, preço e prioridades. ' +
      'É no domingo, 20/12' + (hora ? ', às ' + hora : '') + '. Vale a pena a gente assistir junto: ' + url);
  }
  var leadId = read('lead');
  if (leadId) { track('Lead', { content_name: 'Planeja Med 2027' }, leadId); drop('lead'); }

  /* ---------- Formulário ---------- */
  var form = document.getElementById('form-inscricao');
  if (!form) return;

  var zap = form.elements.whatsapp;
  var status = form.querySelector('.form__status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.textContent;
  var enviando = false;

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
    especialidade: function (v) { return !!v || 'Escolha a sua especialidade.'; }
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
    input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', function () {
      if (input.closest('.field').classList.contains('is-invalid')) check(input);
    });
  });

  // "Outra" abre um campo de texto para a especialidade
  var esp = form.elements.especialidade;
  var outra = form.querySelector('.field--outra');
  esp.addEventListener('change', function () {
    var on = esp.value === 'Outra';
    outra.hidden = !on;
    if (on) outra.querySelector('input').focus();
  });

  function id() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  // Campos + UTMs + origem
  function payload(eventId) {
    var data = {};
    Object.keys(rules).forEach(function (n) { data[n] = form.elements[n].value.trim(); });
    var qual = form.elements.especialidade_outra.value.trim();
    if (data.especialidade === 'Outra' && qual) data.especialidade = qual;
    data.whatsapp_digitos = '55' + data.whatsapp.replace(/\D/g, '');
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^(utm_|fbclid|gclid)/.test(k)) data[k] = v;
    });
    var fbp = document.cookie.match(/(?:^|; )_fbp=([^;]+)/);
    var fbc = document.cookie.match(/(?:^|; )_fbc=([^;]+)/);
    if (fbp) data.fbp = fbp[1];
    if (fbc) data.fbc = fbc[1];
    data.event_id = eventId;
    data.pagina = location.href.split('?')[0];
    data.enviado_em = new Date().toISOString();
    return data;
  }

  function seguir(nome, eventId) {
    store('nome', nome);
    store('lead', eventId);
    var utm = location.search.replace(/^\?/, '');
    location.href = (CFG.obrigado || 'obrigado.html') + (utm ? '?' + utm : '');
  }

  function falhou() {
    enviando = false;
    button.disabled = false;
    button.textContent = label;
    status.textContent = 'Não foi possível enviar agora. Confira sua conexão e tente de novo.';
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (enviando) return;
    status.textContent = '';

    var first = null;
    Object.keys(rules).forEach(function (n) {
      if (!check(form.elements[n]) && !first) first = form.elements[n];
    });
    if (first) { first.focus(); return; }

    var eventId = id();
    var nome = form.elements.nome.value.trim();

    // Honeypot: robô preencheu o campo invisível. Finge sucesso e não envia.
    if (form.elements.site.value) { seguir(nome, ''); return; }

    enviando = true;
    button.disabled = true;
    button.textContent = 'Enviando…';

    if (!CFG.webhook) {
      if (window.console) console.warn('[Planeja Med] webhook vazio em config.js: a inscrição NÃO foi guardada.');
      seguir(nome, eventId);
      return;
    }

    /* Formulário codificado: é uma requisição "simples" (sem preflight de CORS)
       e o webhook do Make já separa cada campo. */
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var limite = setTimeout(function () { if (ctrl) ctrl.abort(); }, 10000);
    fetch(CFG.webhook, {
      method: 'POST',
      body: new URLSearchParams(payload(eventId)),
      keepalive: true,
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(limite);
      if (!r.ok) throw new Error(r.status);
      seguir(nome, eventId);
    }).catch(function () { clearTimeout(limite); falhou(); });
  });
})();
