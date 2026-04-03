const GA_MEASUREMENT_ID = 'G-PF1N9GT32Y';

// ─── TRACK FORM SUBMISSIONS ───────────────────
function trackFormSubmit(formName) {
  if (typeof gtag === 'undefined') return;
  gtag('event', 'form_submit', {
    event_category: 'Lead',
    event_label: formName,
  });
}

// ─── TRACK CTA BUTTON CLICKS ─────────────────
function trackCTAClick(label) {
  if (typeof gtag === 'undefined') return;
  gtag('event', 'cta_click', {
    event_category: 'Engagement',
    event_label: label,
  });
}

// ─── TRACK PHONE LINK CLICKS ─────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
      if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
          event_category: 'Lead',
          event_label: link.href,
        });
      }
    });
  });
});

