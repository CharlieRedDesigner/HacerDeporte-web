document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("bannerCookies");
  const btnAceptar = document.getElementById("btnAceptarCookies");
  const btnRechazar = document.getElementById("btnRechazarCookies");

  const KEY = "cookiesConsentimiento";
  const GA_ID = "G-KVZQ0XGQPF";

  // Asegura dataLayer/gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ dataLayer.push(arguments); };

  function initGA() {
    if (!GA_ID || window.__ga4_inited) return;
    gtag('js', new Date());
    gtag('config', GA_ID, { transport_type: 'beacon' });
    window.__ga4_inited = true;
  }

  function applyConsent(status) {
    if (status === 'aceptado') {
      gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      initGA();
    } else {
      gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  // Si ya eligieron antes
  const stored = localStorage.getItem(KEY);
  if (stored) {
    applyConsent(stored);
    if (banner) banner.style.display = "none";
  }

  if (btnAceptar) btnAceptar.addEventListener("click", () => {
    localStorage.setItem(KEY, "aceptado");
    applyConsent("aceptado");
    if (banner) banner.style.display = "none";
  });

  if (btnRechazar) btnRechazar.addEventListener("click", () => {
    localStorage.setItem(KEY, "rechazado");
    applyConsent("rechazado");
    if (banner) banner.style.display = "none";
  });

  // Opcional: reabrir preferencias
  window.reiniciarConsentimiento = function() {
    localStorage.removeItem(KEY);
    if (banner) banner.style.display = "block";
  };
});
