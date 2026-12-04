'use strict';

// Populate only with the two approved HTTPS destinations.
const checkoutConfig = Object.freeze({ essencial: 'https://pay.cakto.com.br/5i7ryu2_1411582', completo: 'https://pay.cakto.com.br/p2ng8uw_1411594' });
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content'];

function checkoutUrl(raw) {
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

const checkoutDestinations = {
  essencial: checkoutUrl(checkoutConfig.essencial),
  completo: checkoutUrl(checkoutConfig.completo),
};

if (!checkoutDestinations.essencial || !checkoutDestinations.completo ||
    checkoutDestinations.essencial.href !== checkoutDestinations.completo.href) {
  const campaign = new URLSearchParams(window.location.search);
  for (const button of document.querySelectorAll('[data-checkout]')) {
    const url = checkoutDestinations[button.dataset.checkout];
    if (!url) continue;
    for (const key of campaignKeys) {
      const value = campaign.get(key);
      if (value && value.length <= 200 && !url.searchParams.has(key)) url.searchParams.set(key, value);
    }
    const link = document.createElement('a');
    link.href = url.href;
    link.className = button.className;
    link.textContent = button.textContent;
    button.replaceWith(link);
  }
}
