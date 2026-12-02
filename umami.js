/**
 * Umami - envio direto para a API (sem carregar script.js remoto,
 * que o Manifest V3 bloqueia em páginas da extensão).
 */
const UMAMI_URL = 'https://stats.andrebatista.dev.br/api/send';
const UMAMI_WEBSITE_ID = 'bbdc4168-da6a-439b-8ca3-5a06e5c6dbf7';
const UMAMI_HOSTNAME = 'chromequalis.andrebatista.dev.br';

function umamiSend(name, data) {
  const payload = {
    website: UMAMI_WEBSITE_ID,
    hostname: UMAMI_HOSTNAME,
    url: '/popup.html',
    title: 'ChromeQualis ' + chrome.runtime.getManifest().version,
    language: navigator.language,
    screen: screen.width + 'x' + screen.height,
    referrer: ''
  };
  if (name) payload.name = name;   // sem name = pageview
  if (data) payload.data = data;

  fetch(UMAMI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'event', payload: payload }),
    keepalive: true
  }).catch(() => { /* falha silenciosa: analytics nunca deve quebrar a extensão */ });
}

// Pageview a cada abertura do popup
umamiSend();