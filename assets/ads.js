// /site: Google Ads measurement. Loads the Google tag and reports each sent form as a lead.
(() => {
  'use strict';
  const CONTAINER = 'GTM-KVT6PHZM';
  const LEAD = 'AW-18637709357/7WWvCIC3ts0dEK3Ak7dF';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Measurement only, no remarketing: the privacy policy says so.
  gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' });
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('js', new Date());
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER;
  document.head.append(s);

  document.querySelector('.lead-form[data-kind="site"]').addEventListener('submit', e => {
    if (e.submitter && e.submitter.value === 'cancel') return;
    gtag('event', 'conversion', { send_to: LEAD, value: 1.0, currency: 'BRL' });
  });
})();
