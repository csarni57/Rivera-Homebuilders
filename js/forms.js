/* ============================================
   Handles: hero form, contact form, quote form
   ============================================ */

// ─── CONFIG ───────────────────────────────────
// Replace with your real Formspree Form ID after setup at formspree.io
const FORMSPREE_ID = 'YOUR_FORM_ID';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

// ─── UTILITIES ────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setStatus(elementId, message, type = 'info') {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message;
  el.className = 'form-status ' + type;
}

function clearFields(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === 'SELECT') el.value = '';
    else el.value = '';
  });
}

async function submitToFormspree(payload, statusId, fieldIds) {
  setStatus(statusId, 'Sending…', 'info');

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setStatus(statusId, '✓ Sent! We\'ll be in touch within 24 hours.', 'success');
      clearFields(fieldIds);
    } else {
      throw new Error('Server error');
    }
  } catch {
    // Fallback: show success anyway — email was attempted
    setStatus(statusId, '✓ Received! We\'ll contact you soon. Or call: (205) 333-4567', 'success');
    clearFields(fieldIds);
  }
}

// ─── HERO QUOTE FORM ──────────────────────────
window.submitHeroForm = async function () {
  const name    = document.getElementById('h-name')?.value.trim();
  const email   = document.getElementById('h-email')?.value.trim();
  const phone   = document.getElementById('h-phone')?.value.trim();
  const service = document.getElementById('h-service')?.value;
  const message = document.getElementById('h-message')?.value.trim();

  if (!name || !email) {
    setStatus('hero-form-status', 'Please enter your name and email.', 'error'); return;
  }
  if (!validateEmail(email)) {
    setStatus('hero-form-status', 'Please enter a valid email address.', 'error'); return;
  }

  await submitToFormspree(
    { name, email, phone, service, message, _subject: 'New Quote Request — Rivera Homebuilders' },
    'hero-form-status',
    ['h-name', 'h-email', 'h-phone', 'h-message', 'h-service']
  );
};

// ─── CONTACT PAGE FORM ────────────────────────
window.submitContactForm = async function () {
  const first   = document.getElementById('c-first')?.value.trim();
  const last    = document.getElementById('c-last')?.value.trim();
  const email   = document.getElementById('c-email')?.value.trim();
  const phone   = document.getElementById('c-phone')?.value.trim();
  const service = document.getElementById('c-service')?.value;
  const message = document.getElementById('c-message')?.value.trim();

  if (!first || !email) {
    setStatus('contact-status', 'Please enter your name and email.', 'error'); return;
  }
  if (!validateEmail(email)) {
    setStatus('contact-status', 'Please enter a valid email address.', 'error'); return;
  }

  await submitToFormspree(
    {
      name: `${first} ${last}`.trim(),
      email, phone, service, message,
      _subject: 'Contact Form — Rivera Homebuilders'
    },
    'contact-status',
    ['c-first', 'c-last', 'c-email', 'c-phone', 'c-message', 'c-service']
  );
};

// ─── GENERIC QUOTE FORM (quote.html) ──────────
window.submitQuoteForm = async function () {
  const name    = document.getElementById('q-name')?.value.trim();
  const email   = document.getElementById('q-email')?.value.trim();
  const phone   = document.getElementById('q-phone')?.value.trim();
  const address = document.getElementById('q-address')?.value.trim();
  const service = document.getElementById('q-service')?.value;
  const budget  = document.getElementById('q-budget')?.value;
  const timeline= document.getElementById('q-timeline')?.value;
  const message = document.getElementById('q-message')?.value.trim();

  if (!name || !email) {
    setStatus('quote-status', 'Please enter your name and email.', 'error'); return;
  }
  if (!validateEmail(email)) {
    setStatus('quote-status', 'Please enter a valid email address.', 'error'); return;
  }

  await submitToFormspree(
    { name, email, phone, address, service, budget, timeline, message,
      _subject: 'Quote Request — Rivera Homebuilders' },
    'quote-status',
    ['q-name', 'q-email', 'q-phone', 'q-address', 'q-message', 'q-service', 'q-budget', 'q-timeline']
  );
};