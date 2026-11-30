/* Makav — medição (Google Analytics 4) com consentimento (LGPD)
 * Para ativar: troque o valor de GA_ID abaixo pelo ID da propriedade GA4 (ex.: 'G-AB12CD34EF').
 * Enquanto GA_ID estiver vazio, nada é carregado, nenhum cookie é gravado e o aviso não aparece.
 */
(function () {
  var GA_ID = 'G-0GWEZR1ETG';
  var KEY = 'makav-consent';

  function store(v) { try { if (v === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (e) {} }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var loaded = false;

  function loadGA() {
    if (!GA_ID || loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
  }

  // Cliques que importam: WhatsApp, e-mail, Instagram, YouTube
  function track(name, params) { if (loaded) gtag('event', name, params); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var p = { link_url: h, page_path: location.pathname, link_text: (a.textContent || '').trim().slice(0, 80) };
    if (h.indexOf('wa.me/') > -1) { track('whatsapp_click', p); track('generate_lead', { method: 'whatsapp', page_path: location.pathname }); }
    else if (h.indexOf('mailto:') === 0) { track('email_click', p); track('generate_lead', { method: 'email', page_path: location.pathname }); }
    else if (h.indexOf('instagram.com') > -1) track('instagram_click', p);
    else if (h.indexOf('youtube.com') > -1) track('youtube_click', p);
  });

  function banner() {
    if (document.getElementById('cookie-aviso')) return;
    var d = document.createElement('div');
    d.id = 'cookie-aviso';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;background:#111;color:#F2F2F0;border:1px solid #333;border-radius:20px;padding:18px 20px;font:300 14px/1.5 Poppins,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px';
    d.innerHTML = '<p style="margin:0;flex:1 1 260px">Usamos cookies de medição (Google Analytics) para entender como o site é usado. Você escolhe. <a href="/privacidade" style="color:#F2F2F0">Política de privacidade</a></p>' +
      '<div style="display:flex;gap:8px"><button type="button" data-c="nao" style="font:inherit;min-height:44px;padding:8px 16px;border-radius:999px;border:1px solid #555;background:transparent;color:#F2F2F0;cursor:pointer">Recusar</button>' +
      '<button type="button" data-c="sim" style="font:inherit;min-height:44px;padding:8px 18px;border-radius:999px;border:0;background:#F2F2F0;color:#000;cursor:pointer;font-weight:400">Aceitar</button></div>';
    d.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      store(c);
      d.remove();
      if (c === 'sim') loadGA();
    });
    document.body.appendChild(d);
  }

  // Usado pelo botão "Rever minha escolha" na página de privacidade
  window.makavConsentReset = function () { store(null); if (GA_ID) banner(); };
  window.makavAnalyticsAtivo = !!GA_ID;

  if (!GA_ID) return;
  var c = stored();
  if (c === 'sim') loadGA();
  else if (c !== 'nao') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
