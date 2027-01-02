(() => {
  'use strict';

  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     WebView-Safe Utilities (No alert/confirm, safe clipboard fallback)
  ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const elToast = $('#toast');
    if (!elToast) return;
    elToast.textContent = msg;
    elToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove('is-visible'), 2300);
  }

  function safeVibrate(ms = 12) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {
      /* Ignore WebView restrictions */
    }
  }

  async function copyText(text, label = 'Copied') {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    safeVibrate(10);
    showToast(ok ? `${label}: ${text.length > 26 ? 'ready' : text}` : 'Copy unavailable');
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ------------------------------------------------------------------------
     Authentic Social Platform & Official Email Brand Logos
  ------------------------------------------------------------------------ */
  function createBrandLogo(id, uid = 'card') {
    const wrap = document.createElement('span');
    if (id === 'email') {
      wrap.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<rect x="1.5" y="4" width="21" height="16" rx="3.5" fill="#EA4335"/>' +
        '<path fill="#FFFFFF" d="M4.2 6.8L12 12.6L19.8 6.8V17.2H17.1V10.6L12 14.3L6.9 10.6V17.2H4.2Z"/>' +
        '</svg>';
    } else if (id === 'telegram') {
      wrap.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="11" fill="#26A5E4"/>' +
        '<path fill="#FFFFFF" d="M17.34 7.12L15.32 16.65c-.15.67-.55.84-1.12.52l-3.09-2.28-1.49 1.44c-.16.16-.3.3-.62.3l.22-3.15 5.73-5.18c.25-.22-.05-.34-.39-.12L7.48 12.64 4.43 11.69c-.66-.21-.67-.66.14-.98l11.9-4.59c.55-.2 1.03.13.87 1z"/>' +
        '</svg>';
    } else if (id === 'github') {
      wrap.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.57 1.45.21 2.51.11 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.95 0 1.41-.01 2.54-.01 2.89 0 .28.19.61.72.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z"/>' +
        '</svg>';
    } else {
      const gradId = `ig-grad-${uid}-${id}`;
      wrap.innerHTML =
        `<svg viewBox="0 0 24 24" aria-hidden="true">` +
        `<defs><radialGradient id="${gradId}" cx="30%" cy="107%" r="150%">` +
        `<stop offset="0%" stop-color="#fdf497"/>` +
        `<stop offset="5%" stop-color="#fdf497"/>` +
        `<stop offset="45%" stop-color="#fd5949"/>` +
        `<stop offset="60%" stop-color="#d6249f"/>` +
        `<stop offset="90%" stop-color="#285AEB"/>` +
        `</radialGradient></defs>` +
        `<rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#${gradId})"/>` +
        `<rect x="5.4" y="5.4" width="13.2" height="13.2" rx="3.9" fill="none" stroke="#FFFFFF" stroke-width="1.75"/>` +
        `<circle cx="12" cy="12" r="3.15" fill="none" stroke="#FFFFFF" stroke-width="1.75"/>` +
        `<circle cx="15.85" cy="8.15" r="0.95" fill="#FFFFFF"/>` +
        `</svg>`;
    }
    return wrap.firstElementChild;
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Portfolio From config.js
  ------------------------------------------------------------------------ */
  function hydrateIdentity() {
    $('#header-name').textContent = cfg.identity.shortName || 'DARSHAN';
    $('#hero-title').textContent = cfg.identity.name;
    $('#hero-title').dataset.scramble = cfg.identity.name;
    $('#hero-role').textContent = cfg.identity.roleLine;
    $('#current-focus').textContent = cfg.identity.focusLine;
    $('#secret-note').textContent = cfg.identity.secretNote;
    $('#availability-line').textContent = cfg.identity.availability;
    $('#beyond-text').textContent = cfg.beyondCoding;
    $('#footer-year').textContent = String(new Date().getFullYear());

    const aboutWrap = $('#about-paragraphs');
    aboutWrap.textContent = '';
    cfg.identity.aboutParagraphs.forEach((para) => {
      aboutWrap.appendChild(el('p', '', para));
    });

    const manifesto = $('#hero-manifesto');
    manifesto.textContent = '';
    cfg.identity.manifestoParts.forEach((part) => {
      if (part.type === 'redacted') {
        const btn = el('span', 'redacted', part.value);
        btn.setAttribute('role', 'button');
        btn.setAttribute('tabindex', '0');
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', `Reveal hidden text: ${part.hint || 'Tap to decrypt'}`);
        const toggleReveal = () => {
          const revealed = btn.classList.toggle('is-revealed');
          btn.setAttribute('aria-pressed', String(revealed));
          safeVibrate(8);
          updateRedactionStatus();
        };
        btn.addEventListener('click', toggleReveal);
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleReveal();
          }
        });
        manifesto.appendChild(btn);
      } else {
        manifesto.appendChild(document.createTextNode(part.value));
      }
    });

    // Hero chips: direct clickable links to open Email / Telegram / GitHub / Instagram apps
    const chipStrip = $('#hero-handle-strip');
    chipStrip.textContent = '';
    cfg.socials.forEach((s) => {
      const chip = el('a', 'handle-chip mono');
      chip.href = s.url;
      if (!s.url.startsWith('mailto:')) {
        chip.target = '_blank';
        chip.rel = 'noopener noreferrer';
      }
      chip.id = `hero-chip-${s.id}`;
      chip.setAttribute('aria-label', `Open ${s.label} ${s.handle}`);
      const logoHolder = el('span', 'chip-logo');
      logoHolder.appendChild(createBrandLogo(s.id, 'hero'));
      chip.append(logoHolder, el('span', '', s.shortLabel || s.handle));
      chipStrip.appendChild(chip);
    });
  }

  function updateRedactionStatus() {
    const all = $$('.redacted');
    const open = all.filter((n) => n.classList.contains('is-revealed')).length;
    const status = $('#redaction-status');
    const btn = $('#reveal-all-btn');
    if (open === all.length && all.length > 0) {
      status.textContent = 'All redacted strips decrypted';
      btn.textContent = 'Re-redact';
    } else {
      status.textContent = `${open}/${all.length} strips decrypted — tap to reveal`;
      btn.textContent = 'Decrypt all';
    }
  }

  function hydrateSkills() {
    const ledger = $('#skills-ledger');
    ledger.textContent = '';
    cfg.skillGroups.forEach((item, idx) => {
      const row = el('article', idx === 0 ? 'track-row is-open' : 'track-row');
      row.setAttribute('role', 'listitem');
      row.id = `skill-row-${item.code}`;

      const headBtn = el('button', 'track-head-btn');
      headBtn.type = 'button';
      headBtn.setAttribute('aria-expanded', String(idx === 0));
      headBtn.setAttribute('aria-controls', `skill-body-${item.code}`);

      const code = el('div', 'track-code mono', item.code);
      const title = el('h3', 'track-title', item.domain);
      const countPill = el('span', 'track-count-pill mono', `${item.topics.length}`);
      const chev = el('span', 'track-chevron mono', '⌄');
      chev.setAttribute('aria-hidden', 'true');
      headBtn.append(code, title, countPill, chev);

      const bodyGrid = el('div', 'track-body-grid');
      bodyGrid.id = `skill-body-${item.code}`;
      const bodyInner = el('div', 'track-body-inner');
      bodyInner.appendChild(el('p', 'track-summary', item.summary));

      const topics = el('div', 'topic-list');
      item.topics.forEach((t) => topics.appendChild(el('span', 'topic-tag mono', t)));
      bodyInner.appendChild(topics);
      bodyGrid.appendChild(bodyInner);

      const status = el('div', 'track-status track-status-desktop mono', item.status);

      headBtn.addEventListener('click', () => {
        if (window.innerWidth >= 768) return;
        const open = row.classList.toggle('is-open');
        headBtn.setAttribute('aria-expanded', String(open));
        safeVibrate(8);
      });

      row.append(headBtn, bodyGrid, status);
      ledger.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     2. Projects Grid + Interactive Case-Study Bottom Sheet
  ------------------------------------------------------------------------ */
  let currentFilter = 'ALL';
  const PROJECT_ARTWORKS = {
    'PRJ-01':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<rect x="34" y="16" width="292" height="78" rx="8" fill="#151816" stroke="rgba(235,232,224,0.22)"/>' +
      '<rect x="46" y="25" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="46" y="38" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="46" y="51" width="8" height="6" rx="1.5" fill="#E89E3C" fill-opacity="0.85"/>' +
      '<rect x="46" y="64" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="46" y="77" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="306" y="25" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="306" y="38" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="306" y="51" width="8" height="6" rx="1.5" fill="#E89E3C" fill-opacity="0.85"/>' +
      '<rect x="306" y="64" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="306" y="77" width="8" height="6" rx="1.5" fill="rgba(235,232,224,0.22)"/>' +
      '<rect x="70" y="24" width="220" height="62" rx="4" fill="#0D0F0E" stroke="#E89E3C" stroke-opacity="0.55"/>' +
      '<path d="M84 38V31H91M276 38V31H269M84 72V79H91M276 72V79H269" stroke="#E89E3C" stroke-width="1.6"/>' +
      '<circle cx="180" cy="55" r="18" fill="#151816" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<path d="M175 47L189 55L175 63V47Z" fill="#E89E3C"/>' +
      '<rect x="96" y="42" width="44" height="4" rx="2" fill="rgba(235,232,224,0.35)"/>' +
      '<rect x="96" y="52" width="28" height="4" rx="2" fill="#E89E3C" fill-opacity="0.65"/>' +
      '<rect x="220" y="42" width="44" height="4" rx="2" fill="rgba(235,232,224,0.35)"/>' +
      '<rect x="220" y="52" width="32" height="4" rx="2" fill="rgba(235,232,224,0.2)"/>' +
      '</svg>',
    'PRJ-02':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<rect x="26" y="14" width="308" height="82" rx="8" fill="#151816" stroke="rgba(235,232,224,0.22)"/>' +
      '<path d="M40 34H320M40 55H320M40 76H320" stroke="rgba(235,232,224,0.08)" stroke-dasharray="3 4"/>' +
      '<path d="M44 74L84 66L122 58L160 63L198 44L236 49L274 32L314 27" stroke="#E89E3C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="64" y1="61" x2="64" y2="83" stroke="rgba(235,232,224,0.45)" stroke-width="1.5"/>' +
      '<rect x="59" y="66" width="10" height="11" rx="1.5" fill="#EBE8E0" fill-opacity="0.7"/>' +
      '<line x1="94" y1="56" x2="94" y2="79" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<rect x="89" y="61" width="10" height="12" rx="1.5" fill="#E89E3C"/>' +
      '<line x1="124" y1="48" x2="124" y2="70" stroke="rgba(235,232,224,0.45)" stroke-width="1.5"/>' +
      '<rect x="119" y="54" width="10" height="10" rx="1.5" fill="#1C201D" stroke="rgba(235,232,224,0.65)"/>' +
      '<line x1="154" y1="50" x2="154" y2="76" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<rect x="149" y="56" width="10" height="13" rx="1.5" fill="#E89E3C"/>' +
      '<line x1="184" y1="36" x2="184" y2="62" stroke="#3DDC84" stroke-width="1.5"/>' +
      '<rect x="179" y="42" width="10" height="14" rx="1.5" fill="#3DDC84"/>' +
      '<line x1="214" y1="38" x2="214" y2="60" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<rect x="209" y="43" width="10" height="10" rx="1.5" fill="#1C201D" stroke="#E89E3C"/>' +
      '<line x1="244" y1="30" x2="244" y2="54" stroke="#3DDC84" stroke-width="1.5"/>' +
      '<rect x="239" y="36" width="10" height="12" rx="1.5" fill="#3DDC84"/>' +
      '<line x1="274" y1="22" x2="274" y2="48" stroke="#3DDC84" stroke-width="1.5"/>' +
      '<rect x="269" y="27" width="10" height="14" rx="1.5" fill="#3DDC84"/>' +
      '<line x1="304" y1="20" x2="304" y2="40" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<rect x="299" y="24" width="10" height="9" rx="1.5" fill="#E89E3C"/>' +
      '<circle cx="314" cy="27" r="3.5" fill="#3DDC84"/>' +
      '<circle cx="314" cy="27" r="7" stroke="#3DDC84" stroke-opacity="0.35"/>' +
      '</svg>',
    'PRJ-03':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<rect x="18" y="20" width="90" height="70" rx="6" fill="#151816" stroke="rgba(235,232,224,0.22)"/>' +
      '<path d="M18 39H108" stroke="rgba(235,232,224,0.16)"/>' +
      '<rect x="28" y="27" width="38" height="5" rx="2" fill="#E89E3C"/>' +
      '<rect x="28" y="49" width="58" height="4" rx="2" fill="rgba(235,232,224,0.28)"/>' +
      '<rect x="28" y="61" width="46" height="4" rx="2" fill="rgba(235,232,224,0.18)"/>' +
      '<rect x="28" y="73" width="52" height="4" rx="2" fill="rgba(235,232,224,0.18)"/>' +
      '<rect x="135" y="28" width="90" height="54" rx="6" fill="#151816" stroke="#E89E3C" stroke-opacity="0.72"/>' +
      '<path d="M135 46H225" stroke="#E89E3C" stroke-opacity="0.3"/>' +
      '<rect x="145" y="35" width="34" height="5" rx="2" fill="#EBE8E0"/>' +
      '<rect x="145" y="55" width="60" height="4" rx="2" fill="rgba(235,232,224,0.3)"/>' +
      '<rect x="145" y="67" width="40" height="4" rx="2" fill="#E89E3C" fill-opacity="0.65"/>' +
      '<rect x="252" y="20" width="90" height="70" rx="6" fill="#151816" stroke="rgba(235,232,224,0.22)"/>' +
      '<path d="M252 39H342" stroke="rgba(235,232,224,0.16)"/>' +
      '<rect x="262" y="27" width="40" height="5" rx="2" fill="#EBE8E0" fill-opacity="0.75"/>' +
      '<rect x="262" y="49" width="54" height="4" rx="2" fill="rgba(235,232,224,0.25)"/>' +
      '<rect x="262" y="61" width="62" height="4" rx="2" fill="rgba(235,232,224,0.18)"/>' +
      '<rect x="262" y="73" width="36" height="4" rx="2" fill="rgba(235,232,224,0.18)"/>' +
      '<path d="M108 55H135M225 55H252" stroke="#E89E3C" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<circle cx="108" cy="55" r="3" fill="#E89E3C"/><circle cx="252" cy="55" r="3" fill="#E89E3C"/>' +
      '</svg>',
    'PRJ-04':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<circle cx="62" cy="55" r="22" fill="#151816" stroke="rgba(235,232,224,0.24)"/>' +
      '<circle cx="62" cy="55" r="6" fill="#EBE8E0"/>' +
      '<circle cx="180" cy="55" r="28" fill="#151816" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<circle cx="180" cy="55" r="9" fill="#E89E3C"/>' +
      '<circle cx="298" cy="55" r="22" fill="#151816" stroke="rgba(235,232,224,0.24)"/>' +
      '<circle cx="298" cy="55" r="6" fill="#EBE8E0"/>' +
      '<path d="M84 55H152M208 55H276" stroke="#E89E3C" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<rect x="100" y="25" width="44" height="16" rx="5" fill="#1C201D" stroke="rgba(235,232,224,0.22)"/>' +
      '<rect x="108" y="31" width="26" height="3.5" rx="1.5" fill="#EBE8E0" fill-opacity="0.65"/>' +
      '<rect x="216" y="69" width="44" height="16" rx="5" fill="#1C201D" stroke="#E89E3C" stroke-opacity="0.7"/>' +
      '<rect x="224" y="75" width="28" height="3.5" rx="1.5" fill="#E89E3C"/>' +
      '<circle cx="180" cy="55" r="40" stroke="#E89E3C" stroke-opacity="0.14"/>' +
      '</svg>',
    'PRJ-05':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<path d="M26 84C90 84 115 24 185 24C255 24 275 82 334 70" stroke="rgba(235,232,224,0.28)" stroke-width="2" stroke-dasharray="6 6"/>' +
      '<path d="M26 84C90 84 115 24 185 24C208 24 226 36 242 50" stroke="#E89E3C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g transform="translate(242,50) rotate(36)">' +
      '<rect x="-16" y="-9" width="32" height="18" rx="4" fill="#1C201D" stroke="#E89E3C" stroke-width="1.5"/>' +
      '<path d="M12 0L4 -4V4L12 0Z" fill="#E89E3C"/>' +
      '<rect x="-12" y="-12" width="8" height="3" rx="1" fill="#EBE8E0"/>' +
      '<rect x="-12" y="9" width="8" height="3" rx="1" fill="#EBE8E0"/>' +
      '<rect x="5" y="-12" width="8" height="3" rx="1" fill="#EBE8E0" transform="rotate(-18 9 -10.5)"/>' +
      '<rect x="5" y="9" width="8" height="3" rx="1" fill="#EBE8E0" transform="rotate(-18 9 10.5)"/>' +
      '</g>' +
      '<circle cx="26" cy="84" r="3.5" fill="#3DDC84"/>' +
      '<circle cx="334" cy="70" r="3.5" stroke="#EBE8E0" stroke-opacity="0.45" stroke-width="1.5"/>' +
      '</svg>',
    'PRJ-06':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<rect x="44" y="20" width="46" height="70" rx="8" fill="#151816" stroke="rgba(235,232,224,0.28)"/>' +
      '<rect x="54" y="32" width="26" height="4" rx="2" fill="#EBE8E0" fill-opacity="0.6"/>' +
      '<rect x="54" y="42" width="20" height="4" rx="2" fill="#E89E3C"/>' +
      '<rect x="61" y="79" width="12" height="2.5" rx="1.2" fill="rgba(235,232,224,0.35)"/>' +
      '<path d="M96 55H246" stroke="#E89E3C" stroke-width="1.6" stroke-dasharray="5 5"/>' +
      '<rect x="148" y="40" width="60" height="30" rx="6" fill="#1C201D" stroke="#E89E3C" stroke-opacity="0.7"/>' +
      '<path d="M164 55L172 49V61L164 55ZM192 55L184 49V61L192 55Z" fill="#E89E3C" fill-opacity="0.9"/>' +
      '<circle cx="288" cy="55" r="24" fill="#26A5E4"/>' +
      '<path d="M299.5 45.2L295.4 64.6C295.1 66 294.3 66.3 293.1 65.7L286.8 61L283.8 64C283.5 64.3 283.2 64.6 282.5 64.6L283 58.2L294.6 47.6C295.1 47.1 294.5 46.9 293.8 47.4L279.4 56.4L273.2 54.5C271.9 54.1 271.9 53.2 273.5 52.5L297.7 43.2C298.8 42.8 299.8 43.5 299.5 45.2Z" fill="#FFFFFF"/>' +
      '</svg>',
    'PRJ-07':
      '<svg viewBox="0 0 360 110" fill="none" aria-hidden="true">' +
      '<rect x="132" y="13" width="96" height="84" rx="8" fill="#151816" stroke="rgba(235,232,224,0.2)"/>' +
      '<rect x="144" y="24" width="22" height="22" rx="2" stroke="#EBE8E0" stroke-width="2.2"/>' +
      '<rect x="150" y="30" width="10" height="10" fill="#EBE8E0"/>' +
      '<rect x="194" y="24" width="22" height="22" rx="2" stroke="#EBE8E0" stroke-width="2.2"/>' +
      '<rect x="200" y="30" width="10" height="10" fill="#EBE8E0"/>' +
      '<rect x="144" y="64" width="22" height="22" rx="2" stroke="#EBE8E0" stroke-width="2.2"/>' +
      '<rect x="150" y="70" width="10" height="10" fill="#EBE8E0"/>' +
      '<rect x="176" y="30" width="8" height="8" fill="rgba(235,232,224,0.45)"/>' +
      '<rect x="176" y="48" width="8" height="8" fill="#E89E3C"/>' +
      '<rect x="194" y="56" width="8" height="8" fill="rgba(235,232,224,0.45)"/>' +
      '<rect x="208" y="68" width="8" height="8" fill="#EBE8E0"/>' +
      '<rect x="186" y="76" width="12" height="8" fill="rgba(235,232,224,0.4)"/>' +
      '<path d="M120 55H240" stroke="#E89E3C" stroke-width="1.8"/>' +
      '<path d="M124 22V12H134M236 22V12H226M124 88V98H134M236 88V98H226" stroke="#E89E3C" stroke-opacity="0.7" stroke-width="1.5"/>' +
      '</svg>',
  };

  let activeCaseProject = null;
  let activeCaseIndex = 0;

  function openCaseStudy(proj) {
    const idx = cfg.projects.findIndex((p) => p.id === proj.id);
    activeCaseIndex = idx >= 0 ? idx : 0;
    activeCaseProject = cfg.projects[activeCaseIndex];

    const sheet = $('#case-sheet');
    const backdrop = $('#case-backdrop');
    sheet.style.transform = '';
    backdrop.style.background = '';
    sheet.classList.remove('is-dragging', 'is-snapping');

    $('#case-meta').textContent = `${activeCaseProject.id} · ${activeCaseProject.categoryLabel} · ${activeCaseProject.status}`;
    $('#case-title').textContent = activeCaseProject.title;
    $('#case-summary').textContent = activeCaseProject.summary;
    $('#case-problem').textContent = activeCaseProject.problem;
    $('#case-how').textContent = activeCaseProject.howItWorks;

    const cover = $('#case-cover');
    cover.innerHTML = PROJECT_ARTWORKS[activeCaseProject.id] || '';

    const tagBox = $('#case-tags');
    tagBox.textContent = '';
    activeCaseProject.tags.forEach((t) => tagBox.appendChild(el('span', 'topic-tag mono', t)));

    const learnList = $('#case-learnings');
    learnList.textContent = '';
    (activeCaseProject.learnings || []).forEach((l) => learnList.appendChild(el('li', '', l)));

    const openLink = $('#case-open-link');
    openLink.href = activeCaseProject.url;
    openLink.textContent = activeCaseProject.ctaLabel || `Open on ${activeCaseProject.cta} ↗`;

    const fullLink = $('#case-full-link');
    if (fullLink && activeCaseProject.slug) {
      fullLink.href = `/projects/${activeCaseProject.slug}`;
    }

    const countEl = $('#case-count');
    if (countEl) {
      countEl.textContent = `${String(activeCaseIndex + 1).padStart(2, '0')} / ${String(cfg.projects.length).padStart(2, '0')}`;
    }

    const bodyEl = $('#case-body');
    if (bodyEl) bodyEl.scrollTop = 0;

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    safeVibrate(10);
  }

  function stepCaseStudy(delta) {
    if (!cfg.projects.length) return;
    const nextIdx = (activeCaseIndex + delta + cfg.projects.length) % cfg.projects.length;
    openCaseStudy(cfg.projects[nextIdx]);
  }

  function closeCaseStudy() {
    const sheet = $('#case-sheet');
    const backdrop = $('#case-backdrop');
    sheet.classList.remove('is-dragging', 'is-snapping');
    sheet.style.transform = '';
    backdrop.style.background = '';
    backdrop.hidden = true;
    document.body.style.overflow = '';
    activeCaseProject = null;
  }

  function setupCaseSwipe() {
    const sheet = $('#case-sheet');
    const backdrop = $('#case-backdrop');
    const body = $('#case-body');
    const grabber = $('#sheet-grabber-zone');
    const head = $('.case-head', sheet);
    if (!sheet || !backdrop) return;

    let dragging = false;
    let startY = 0;
    let startTime = 0;
    let currentY = 0;

    function canStartDrag(target) {
      if (window.innerWidth >= 680) return false;
      if (grabber && grabber.contains(target)) return true;
      if (head && head.contains(target) && !target.closest('button')) return true;
      if (body && body.contains(target) && body.scrollTop <= 0) return true;
      return false;
    }

    sheet.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1 || backdrop.hidden) return;
      if (!canStartDrag(e.target)) return;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      currentY = 0;
      dragging = true;
    }, { passive: true });

    sheet.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      const dy = e.touches[0].clientY - startY;
      if (dy <= 0) {
        if (body && body.contains(e.target)) {
          dragging = false;
          sheet.classList.remove('is-dragging');
          sheet.style.transform = '';
          backdrop.style.background = '';
        }
        return;
      }
      currentY = dy;
      sheet.classList.remove('is-snapping');
      sheet.classList.add('is-dragging');
      backdrop.classList.add('is-dragging');
      sheet.style.transform = `translateY(${dy}px)`;
      const fade = Math.max(0.15, 0.76 * (1 - dy / 380));
      backdrop.style.background = `rgba(8, 10, 9, ${fade.toFixed(2)})`;
    }, { passive: true });

    function finishDrag() {
      if (!dragging) return;
      dragging = false;
      backdrop.classList.remove('is-dragging');
      sheet.classList.remove('is-dragging');
      const elapsed = Math.max(1, Date.now() - startTime);
      const velocity = currentY / elapsed;
      if (currentY > 96 || (currentY > 45 && velocity > 0.55)) {
        sheet.classList.add('is-snapping');
        sheet.style.transform = 'translateY(105%)';
        backdrop.style.background = 'rgba(8, 10, 9, 0)';
        setTimeout(closeCaseStudy, 220);
      } else {
        sheet.classList.add('is-snapping');
        sheet.style.transform = '';
        backdrop.style.background = '';
        setTimeout(() => sheet.classList.remove('is-snapping'), 290);
      }
      currentY = 0;
    }

    sheet.addEventListener('touchend', finishDrag, { passive: true });
    sheet.addEventListener('touchcancel', finishDrag, { passive: true });
  }

  function hydrateProjects() {
    const grid = $('#projects-grid');
    grid.textContent = '';
    const filtered = cfg.projects.filter((item) => {
      if (currentFilter === 'ALL') return true;
      return item.category.toUpperCase() === currentFilter;
    });

    filtered.forEach((item, idx) => {
      const card = el('article', 'archive-card archive-card--interactive');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.id = `project-card-${item.id.toLowerCase()}`;
      card.setAttribute('aria-label', `Open case study for ${item.title}`);
      card.style.setProperty('--rd', `${idx * 55}ms`);

      const cover = el('div', 'project-cover');
      cover.innerHTML = PROJECT_ARTWORKS[item.id] || '';

      const body = el('div');
      const top = el('div', 'archive-top mono');
      top.appendChild(el('span', '', `${item.id} · ${item.categoryLabel}`));
      top.appendChild(el('span', 'archive-status', item.status));

      body.appendChild(cover);
      body.appendChild(top);
      body.appendChild(el('h3', 'archive-title', item.title));
      body.appendChild(el('p', 'archive-summary', item.summary));

      const foot = el('div', 'archive-foot');
      const tags = el('div', 'topic-list');
      item.tags.slice(0, 3).forEach((tg) => tags.appendChild(el('span', 'topic-tag mono', tg)));

      const hint = el('span', 'archive-cta mono', 'Case Study ›');
      foot.append(tags, hint);
      card.append(body, foot);

      const trigger = () => openCaseStudy(item);
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });

      grid.appendChild(card);
    });
  }

  function hydrateExploration() {
    const aiList = $('#ai-infra-list');
    aiList.textContent = '';
    cfg.aiInfraExploration.forEach((line) => aiList.appendChild(el('li', '', line)));

    const learnList = $('#learning-list');
    learnList.textContent = '';
    cfg.currentlyLearning.forEach((line) => learnList.appendChild(el('li', '', line)));

    const vGrid = $('#ventures-grid');
    vGrid.textContent = '';
    cfg.ventures.forEach((v) => {
      const card = el('article', 'venture-card');
      const top = el('div', 'venture-top mono');
      top.append(el('span', '', v.code), el('span', 'venture-stage', v.stage));

      const name = el('h3', 'venture-name', v.name);
      const desc = el('p', 'venture-desc', v.description);

      const tags = el('div', 'topic-list');
      v.focus.forEach((f) => tags.appendChild(el('span', 'topic-tag mono', f)));

      card.append(top, name, desc, tags);
      vGrid.appendChild(card);
    });
  }

  function hydrateSocials() {
    const grid = $('#social-grid');
    grid.textContent = '';
    cfg.socials.forEach((s) => {
      const card = el('article', 'social-card');

      const head = el('div', 'social-head');
      const brand = el('div', 'social-brand');
      const iconWrap = el('div', 'social-icon social-icon--brand');
      iconWrap.appendChild(createBrandLogo(s.id, 'card'));

      const textWrap = el('div');
      textWrap.appendChild(el('div', 'social-platform mono', s.label));
      const handleEl = el(
        'div',
        s.id === 'email' ? 'social-handle social-handle--email' : 'social-handle',
        s.handle
      );
      textWrap.appendChild(handleEl);
      brand.append(iconWrap, textWrap);

      const tag = el('span', 'social-tag mono', s.tag);
      head.append(brand, tag);

      const note = el('p', 'social-note', s.note);

      const actions = el('div', 'social-actions');
      const openBtn = el(
        'a',
        'social-btn social-btn--open mono',
        s.id === 'email' ? 'SEND MAIL ↗' : 'OPEN ↗'
      );
      openBtn.href = s.url;
      if (!s.url.startsWith('mailto:')) {
        openBtn.target = '_blank';
        openBtn.rel = 'noopener noreferrer';
      }
      openBtn.id = `open-${s.id}`;

      const copyBtn = el('button', 'social-btn social-btn--copy mono', 'COPY');
      copyBtn.type = 'button';
      copyBtn.id = `copy-${s.id}`;
      copyBtn.addEventListener('click', () => copyText(s.handle, s.label));

      actions.append(openBtn, copyBtn);
      card.append(head, note, actions);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     3. Kinetic Scramble Decode on Hero Name
  ------------------------------------------------------------------------ */
  function runScramble(node) {
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = node.dataset.scramble || node.textContent;
    if (reduced) {
      node.textContent = target;
      return;
    }

    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#%&';
    let frame = 0;
    const maxFrames = 20;
    const timer = setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / maxFrames) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (target[i] === ' ') out += ' ';
        else if (i < resolvedCount) out += target[i];
        else out += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      node.textContent = out;
      if (frame >= maxFrames) {
        node.textContent = target;
        clearInterval(timer);
      }
    }, 34);
  }

  /* ------------------------------------------------------------------------
     5. Theme Toggle & Inspector HUD
  ------------------------------------------------------------------------ */
  function applyTheme(mode, notify = false) {
    document.documentElement.dataset.theme = mode;
    const isPaper = mode === 'paper';
    $('#theme-label').textContent = isPaper ? 'OPS' : 'PAPER';
    const meta = $('#theme-color-meta');
    if (meta) meta.content = isPaper ? '#EFECE4' : '#0D0F0E';
    try {
      localStorage.setItem('darshan-theme', mode);
    } catch {
      /* ignore WebView storage blocks */
    }
    if (notify) {
      safeVibrate(10);
      showToast(isPaper ? 'Paper Dossier Mode' : 'Night Ops Mode');
    }
  }

  function toggleTheme(originEl) {
    const current = document.documentElement.dataset.theme || 'ops';
    const next = current === 'ops' ? 'paper' : 'ops';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduced) {
      applyTheme(next, true);
      return;
    }

    const trigger = originEl && originEl.getBoundingClientRect ? originEl : $('#theme-toggle');
    const rect = trigger ? trigger.getBoundingClientRect() : null;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth * 0.85;
    const y = rect ? rect.top + rect.height / 2 : 30;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--tx', `${Math.round(x)}px`);
    root.style.setProperty('--ty', `${Math.round(y)}px`);
    root.style.setProperty('--tr', `${Math.ceil(maxRadius)}px`);

    document.startViewTransition(() => {
      applyTheme(next, true);
    });
  }

  function updateHudMetrics() {
    const ua = navigator.userAgent || '';
    const isWebView = /; wv\)|\bWebView\b/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    let envLabel = 'DESKTOP';
    if (isAndroid && isWebView) envLabel = 'ANDROID WV';
    else if (isAndroid) envLabel = 'ANDROID';
    else if (/iPhone|iPad|iPod/i.test(ua)) envLabel = 'IOS';

    $('#hud-env').textContent = envLabel;
    $('#hud-vp').textContent = `${window.innerWidth} × ${window.innerHeight}`;
    $('#hud-touch').textContent = 'ontouchstart' in window || navigator.maxTouchPoints > 0 ? 'TOUCH' : 'POINTER';
    $('#hud-dpr').textContent = `${(window.devicePixelRatio || 1).toFixed(1)}×`;
  }

  function toggleInspector() {
    const active = document.body.classList.toggle('is-inspecting');
    $('#inspect-toggle').setAttribute('aria-pressed', String(active));
    $('#frame-status').textContent = active ? 'INSPECTING' : 'ACTIVE';
    updateHudMetrics();
    safeVibrate(10);
    showToast(active ? 'HUD Inspector ON' : 'HUD Inspector OFF');
  }

  /* ------------------------------------------------------------------------
     6. Clock, Scroll Rail & Dock Scroll Spy
  ------------------------------------------------------------------------ */
  function updateClock() {
    const elClock = $('#ist-clock');
    if (!elClock) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      elClock.textContent = `${formatted} IST`;
    } catch {
      elClock.textContent = 'IST';
    }
  }

  function updateScrollRail() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    $('#scroll-rail-fill').style.width = `${pct.toFixed(1)}%`;
  }

  function positionDockIndicator(activeItem) {
    const indicator = $('#dock-indicator');
    const dock = $('#dock');
    const target = activeItem || $('.dock-item.is-active');
    if (!indicator || !dock || !target) return;
    const dockRect = dock.getBoundingClientRect();
    const itemRect = target.getBoundingClientRect();
    const x = itemRect.left - dockRect.left - 6;
    indicator.style.width = `${itemRect.width}px`;
    indicator.style.transform = `translateX(${x}px)`;
  }

  function setupScrollSpy() {
    const dockItems = $$('.dock-item');
    const sections = dockItems
      .map((item) => document.getElementById(item.dataset.section))
      .filter(Boolean);

    dockItems.forEach((item) => {
      item.addEventListener('click', () => {
        dockItems.forEach((d) => d.classList.toggle('is-active', d === item));
        positionDockIndicator(item);
        safeVibrate(8);
      });
    });

    requestAnimationFrame(() => positionDockIndicator());

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        dockItems.forEach((d) => {
          const active = d.dataset.section === visible.target.id;
          d.classList.toggle('is-active', active);
          if (active) positionDockIndicator(d);
        });
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => io.observe(s));
  }

  let revealObserver = null;
  function setupScrollReveals(root = document) {
    const targets = $$(
      '.track-row, .archive-card, .intel-card, .venture-card, .beyond-bar, .social-card, .workbench, .terminal-chassis, .flagship-card, .note-card',
      root
    );
    if (!targets.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((elItem) => elItem.classList.add('is-in'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
      );
    }

    targets.forEach((node, i) => {
      if (node.classList.contains('is-in')) return;
      if (!node.style.getPropertyValue('--rd')) {
        node.style.setProperty('--rd', `${Math.min(i % 4, 3) * 55}ms`);
      }
      node.classList.add('reveal');
      revealObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------------
     7. Pocket Crypto Workbench (Codec · Entropy · Caesar)
  ------------------------------------------------------------------------ */
  let activeCodec = 'base64';
  let activeDir = 'encode';

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    const bin = atob(b64.replace(/\s+/g, ''));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function utf8ToHex(str) {
    return Array.from(new TextEncoder().encode(str))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join(' ');
  }

  function hexToUtf8(hex) {
    const clean = hex.replace(/[^0-9a-fA-F]/g, '');
    if (clean.length % 2 !== 0) throw new Error('Hex length must be even');
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < clean.length; i += 2) {
      bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
    }
    return new TextDecoder().decode(bytes);
  }

  function rot13(str) {
    return str.replace(/[a-zA-Z]/g, (c) => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
    });
  }

  function updateCodec() {
    const input = $('#codec-input').value;
    const output = $('#codec-output');
    if (!input) {
      output.textContent = '—';
      return;
    }
    try {
      let res = '';
      if (activeCodec === 'base64') {
        res = activeDir === 'encode' ? utf8ToBase64(input) : base64ToUtf8(input);
      } else if (activeCodec === 'hex') {
        res = activeDir === 'encode' ? utf8ToHex(input) : hexToUtf8(input);
      } else {
        res = rot13(input);
      }
      output.textContent = res;
    } catch {
      output.textContent = '[INVALID INPUT FOR DECODE]';
    }
  }

  function formatCrackTime(bits) {
    const guesses = Math.pow(2, Math.max(0, bits - 1));
    const sec = guesses / 1e10;
    if (sec < 1) return '< 1 sec';
    if (sec < 60) return `${Math.round(sec)} sec`;
    if (sec < 3600) return `${Math.round(sec / 60)} min`;
    if (sec < 86400) return `${Math.round(sec / 3600)} hrs`;
    if (sec < 31557600) return `${Math.round(sec / 86400)} days`;
    const yrs = sec / 31557600;
    if (yrs < 1e3) return `${Math.round(yrs)} yrs`;
    if (yrs < 1e6) return `${(yrs / 1e3).toFixed(1)}k yrs`;
    if (yrs < 1e9) return `${(yrs / 1e6).toFixed(1)}M yrs`;
    return 'centuries+';
  }

  function updateEntropy() {
    const val = $('#entropy-input').value || '';
    const hasLower = /[a-z]/.test(val);
    const hasUpper = /[A-Z]/.test(val);
    const hasDigit = /[0-9]/.test(val);
    const hasSym = /[^a-zA-Z0-9]/.test(val);

    let pool = 0;
    if (hasLower) pool += 26;
    if (hasUpper) pool += 26;
    if (hasDigit) pool += 10;
    if (hasSym) pool += 33;

    const bits = val.length && pool ? val.length * Math.log2(pool) : 0;
    $('#stat-len').textContent = String(val.length);
    $('#stat-pool').textContent = String(pool);
    $('#stat-crack').textContent = val.length ? formatCrackTime(bits) : '—';
    $('#entropy-bits').textContent = `${bits.toFixed(1)} bits`;

    $('#cc-lower').classList.toggle('is-on', hasLower);
    $('#cc-upper').classList.toggle('is-on', hasUpper);
    $('#cc-digit').classList.toggle('is-on', hasDigit);
    $('#cc-sym').classList.toggle('is-on', hasSym);

    const fill = $('#entropy-bar-fill');
    const verdict = $('#entropy-verdict');
    fill.style.width = `${Math.min(100, bits)}%`;

    if (bits === 0) {
      verdict.textContent = 'EMPTY';
      fill.style.background = 'var(--ink-muted)';
    } else if (bits < 36) {
      verdict.textContent = 'WEAK';
      fill.style.background = 'var(--danger)';
    } else if (bits < 60) {
      verdict.textContent = 'MODERATE';
      fill.style.background = 'var(--accent)';
    } else if (bits < 80) {
      verdict.textContent = 'STRONG';
      fill.style.background = 'var(--live)';
    } else {
      verdict.textContent = 'FORTRESS';
      fill.style.background = 'var(--live)';
    }
  }

  function generatePassphrase() {
    const charset = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?';
    const arr = new Uint32Array(16);
    if (window.crypto && crypto.getRandomValues) {
      crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 1e6);
    }
    let out = '';
    for (let i = 0; i < arr.length; i++) out += charset[arr[i] % charset.length];
    $('#entropy-input').value = out;
    updateEntropy();
    safeVibrate(10);
    showToast('Generated 16-char token');
  }

  function updateCaesar() {
    const text = $('#caesar-input').value || '';
    const shift = Number($('#caesar-slider').value) || 0;
    $('#caesar-shift-val').textContent = `+${String(shift).padStart(2, '0')}`;

    const shifted = text.replace(/[a-zA-Z]/g, (c) => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
    });
    $('#caesar-output').textContent = shifted || '—';

    const strip = $('#alphabet-strip');
    strip.textContent = '';
    for (let i = 0; i < 26; i++) {
      const pair = el('div', 'alpha-pair');
      pair.appendChild(el('span', 'alpha-src', String.fromCharCode(65 + i)));
      pair.appendChild(el('span', 'alpha-dst', String.fromCharCode(65 + ((i + shift) % 26))));
      strip.appendChild(pair);
    }
  }

  /* ------------------------------------------------------------------------
     8. Embedded Interactive Security Shell (100% XSS-Safe)
  ------------------------------------------------------------------------ */
  const termLog = $('#term-log');
  const termInput = $('#term-input');
  const cmdHistory = [];
  let histIdx = -1;

  function appendTerm(text, cls = '') {
    const p = el('p', cls ? `term-line ${cls}` : 'term-line', text);
    termLog.appendChild(p);
    termLog.scrollTop = termLog.scrollHeight;
  }

  function bootTerminal() {
    termLog.textContent = '';
    appendTerm(`${cfg.identity.name} // SIGNAL SHELL v1.1`, 'term-line--ok');
    appendTerm(`Email: ${cfg.identity.email}`, 'term-line--muted');
    appendTerm('Type "help" or tap a quick command chip below.', 'term-line--muted');
    appendTerm('------------------------------------------------', 'term-line--muted');
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    cmdHistory.push(trimmed);
    histIdx = cmdHistory.length;
    appendTerm(`guest@darshan-more:~$ ${trimmed}`, 'term-line--cmd');

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    switch (cmd) {
      case 'help':
        appendTerm('Available commands:');
        appendTerm('  whoami       — profile summary');
        appendTerm('  email        — official university email');
        appendTerm('  education    — university & degree');
        appendTerm('  projects     — all 7 featured projects');
        appendTerm('  skills       — 6 technical skill domains');
        appendTerm('  ai           — AI & self-hosted infra exploration');
        appendTerm('  ventures     — Genisite & UniLoop');
        appendTerm('  learning     — currently learning log');
        appendTerm('  socials      — email + social handles');
        appendTerm('  nmap         — simulated portfolio scan');
        appendTerm('  theme        — toggle Night Ops / Paper mode');
        appendTerm('  clear        — reset terminal screen');
        break;

      case 'whoami':
        appendTerm(`${cfg.identity.name} (@${cfg.identity.callsign})`, 'term-line--ok');
        appendTerm(cfg.identity.roleLine);
        appendTerm(cfg.identity.educationShort);
        appendTerm(`Email: ${cfg.identity.email}`, 'term-line--muted');
        break;

      case 'email':
      case 'contact':
        appendTerm(`Official Email: ${cfg.identity.email}`, 'term-line--ok');
        appendTerm('Copied to clipboard? Tap "Copy" under Let\'s Connect or run command palette.');
        break;

      case 'education':
        appendTerm('Vijaybhoomi University', 'term-line--ok');
        appendTerm('Degree: B.Tech Computer Science (2nd Year)');
        appendTerm(`Focus:  ${cfg.identity.focusLine}`);
        break;

      case 'projects':
      case 'archive':
        cfg.projects.forEach((p) => {
          appendTerm(`${p.id}  [${p.status}]  ${p.title}`);
          appendTerm(`        ${p.tags.join(', ')}`, 'term-line--muted');
        });
        break;

      case 'skills':
        cfg.skillGroups.forEach((s) => {
          appendTerm(`[${s.code}] ${s.domain}`, 'term-line--ok');
          appendTerm(`     ${s.topics.join(', ')}`);
        });
        break;

      case 'ai':
        appendTerm('AI & Infrastructure Exploration:', 'term-line--ok');
        cfg.aiInfraExploration.forEach((line) => appendTerm(`  › ${line}`));
        break;

      case 'ventures':
        cfg.ventures.forEach((v) => {
          appendTerm(`${v.name} [${v.stage}]`, 'term-line--ok');
          appendTerm(`  ${v.description}`);
        });
        break;

      case 'learning':
        appendTerm('Currently Learning:', 'term-line--ok');
        cfg.currentlyLearning.forEach((line) => appendTerm(`  › ${line}`));
        break;

      case 'socials':
        cfg.socials.forEach((s) => {
          appendTerm(`  ${s.label.padEnd(14)} ${s.handle}`);
        });
        break;

      case 'nmap':
        appendTerm('Running safe local dossier preview...', 'term-line--muted');
        appendTerm('PORT     STATE   SERVICE', 'term-line--muted');
        appendTerm('80/tcp   open    portfolio-index', 'term-line--ok');
        appendTerm('443/tcp  open    signal-links', 'term-line--ok');
        appendTerm('1337/tcp open    crypto-workbench', 'term-line--ok');
        appendTerm('11434    lab     ollama-local-ai', 'term-line--ok');
        appendTerm('Note: simulated display only — zero network scan executed.', 'term-line--muted');
        break;

      case 'cat':
        if (arg === 'secret.txt') appendTerm(cfg.identity.secretNote, 'term-line--ok');
        else if (arg === 'about.txt') cfg.identity.aboutParagraphs.forEach((p) => appendTerm(p));
        else if (arg === 'socials.json') cfg.socials.forEach((s) => appendTerm(`"${s.id}": "${s.handle}"`));
        else appendTerm('Usage: cat about.txt | cat secret.txt | cat socials.json', 'term-line--muted');
        break;

      case 'theme':
        toggleTheme();
        appendTerm(`Switched display theme to ${document.documentElement.dataset.theme.toUpperCase()}.`, 'term-line--ok');
        break;

      case 'hud':
        toggleInspector();
        appendTerm('Viewport inspector toggled.', 'term-line--ok');
        break;

      case 'resume':
      case 'cv':
        openResume();
        appendTerm('Opened ATS Resume / Print View.', 'term-line--ok');
        break;

      case 'ping':
        appendTerm(`PONG from Darshan More (${cfg.identity.email})`, 'term-line--ok');
        break;

      case 'sudo':
        appendTerm('Nice try. Ethical hackers ask for permission first.', 'term-line--err');
        break;

      case 'echo':
        appendTerm(arg);
        break;

      case 'clear':
        bootTerminal();
        break;

      default:
        appendTerm(`Unknown command: "${cmd}". Type "help" to see options.`, 'term-line--err');
    }
  }

  /* ------------------------------------------------------------------------
     9. Command Palette & PWA Install Support
  ------------------------------------------------------------------------ */
  let deferredInstallPrompt = null;

  function buildPaletteCommands() {
    const cmds = [
      { label: 'Jump to Index', tag: 'NAV', action: () => (location.hash = '#index') },
      { label: 'About & Technical Skills', tag: 'NAV', action: () => (location.hash = '#about') },
      { label: 'Featured Projects (6)', tag: 'NAV', action: () => (location.hash = '#projects') },
      { label: 'AI, Infra & Ventures', tag: 'NAV', action: () => (location.hash = '#explore') },
      { label: 'Open Crypto Workbench', tag: 'NAV', action: () => (location.hash = '#lab') },
      { label: 'Open Command Shell', tag: 'NAV', action: () => { location.hash = '#shell'; setTimeout(() => termInput.focus(), 260); } },
      { label: 'Preview / Print ATS CV', tag: 'CV', action: openResume },
      { label: 'Quick Inquiry Composer', tag: 'MAIL', action: () => (location.hash = '#inquiry-composer') },
      { label: 'Send Email to Darshan', tag: 'MAIL', action: () => { window.location.href = `mailto:${cfg.identity.email}`; } },
      { label: `Copy Email (${cfg.identity.email})`, tag: 'COPY', action: () => copyText(cfg.identity.email, 'Email') },
      { label: 'Copy Telegram @zyreb', tag: 'COPY', action: () => copyText('@zyreb', 'Telegram') },
      { label: 'Copy GitHub @gitxdarshan', tag: 'COPY', action: () => copyText('@gitxdarshan', 'GitHub') },
      { label: 'Toggle Night Ops / Paper Theme', tag: 'THEME', action: toggleTheme },
      { label: 'Toggle Viewport Inspector HUD', tag: 'HUD', action: toggleInspector },
    ];
    if (deferredInstallPrompt) {
      cmds.unshift({
        label: 'Install App to Home Screen (PWA)',
        tag: 'APP',
        action: async () => {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
        },
      });
    }
    return cmds;
  }

  function renderPalette(query = '') {
    const list = $('#palette-list');
    list.textContent = '';
    const q = query.trim().toLowerCase();
    const hits = buildPaletteCommands().filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );
    if (hits.length === 0) {
      list.appendChild(el('li', 'palette-item-btn mono', 'No matching command'));
      return;
    }
    hits.forEach((cmd) => {
      const li = el('li');
      const btn = el('button', 'palette-item-btn');
      btn.type = 'button';
      btn.appendChild(el('span', '', cmd.label));
      btn.appendChild(el('span', 'palette-tag mono', cmd.tag));
      btn.addEventListener('click', () => {
        closePalette();
        cmd.action();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function openPalette() {
    const backdrop = $('#palette-backdrop');
    backdrop.hidden = false;
    $('#palette-search').value = '';
    renderPalette('');
    setTimeout(() => $('#palette-search').focus(), 40);
  }

  function closePalette() {
    $('#palette-backdrop').hidden = true;
  }

  function setupPWA() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
          /* Ignore restricted WebView contexts */
        });
      });
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      showToast('App ready to install via CMD menu');
    });
  }

  /* ------------------------------------------------------------------------
     9B. Desktop Cursor Spotlight, ATS Printable CV & Quick Inquiry Composer
  ------------------------------------------------------------------------ */
  function setupCursorSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest('.archive-card, .venture-card, .social-card, .intel-card, .track-row');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  function hydrateResume() {
    const paper = $('#resume-paper');
    if (!paper) return;
    paper.textContent = '';

    // Header
    const hdr = el('header', 'cv-header');
    hdr.appendChild(el('div', 'cv-name', cfg.identity.name));
    hdr.appendChild(el('p', 'cv-role', cfg.identity.roleLine));
    const contact = el('div', 'cv-contact');
    contact.append(
      el('span', '', cfg.identity.educationShort),
      el('span', '', cfg.identity.email),
      el('span', '', 'github.com/gitxdarshan'),
      el('span', '', 't.me/zyreb')
    );
    hdr.appendChild(contact);
    paper.appendChild(hdr);

    // Summary
    const secSum = el('section', 'cv-section');
    secSum.appendChild(el('h2', 'cv-sec-title', 'Summary'));
    secSum.appendChild(el('p', 'cv-skill-line', cfg.identity.shortBio));
    secSum.appendChild(el('p', 'cv-skill-line', `Focus: ${cfg.identity.focusLine}`));
    paper.appendChild(secSum);

    // Technical Skills
    const secSk = el('section', 'cv-section');
    secSk.appendChild(el('h2', 'cv-sec-title', 'Technical Skills'));
    cfg.skillGroups.forEach((sg) => {
      const p = el('p', 'cv-skill-line');
      const strong = el('strong', '', `${sg.domain}: `);
      p.append(strong, document.createTextNode(sg.topics.join(', ')));
      secSk.appendChild(p);
    });
    paper.appendChild(secSk);

    // Featured Projects
    const secPr = el('section', 'cv-section');
    secPr.appendChild(el('h2', 'cv-sec-title', 'Featured Projects'));
    cfg.projects.forEach((proj) => {
      const item = el('div', 'cv-item');
      const row = el('div', 'cv-row');
      row.append(
        el('span', '', `${proj.title}`),
        el('span', 'cv-muted', proj.tags.slice(0, 3).join(' · '))
      );
      item.append(row, el('p', 'cv-skill-line', proj.summary));
      secPr.appendChild(item);
    });
    paper.appendChild(secPr);

    // AI & Infra Exploration
    const secAi = el('section', 'cv-section');
    secAi.appendChild(el('h2', 'cv-sec-title', 'AI & Infrastructure Exploration'));
    const ul = el('ul', 'cv-ul');
    cfg.aiInfraExploration.forEach((line) => ul.appendChild(el('li', '', line)));
    secAi.appendChild(ul);
    paper.appendChild(secAi);

    // Entrepreneurial Interests
    const secVen = el('section', 'cv-section');
    secVen.appendChild(el('h2', 'cv-sec-title', 'Entrepreneurial Interests'));
    cfg.ventures.forEach((v) => {
      const p = el('p', 'cv-skill-line');
      p.append(el('strong', '', `${v.name}: `), document.createTextNode(v.description));
      secVen.appendChild(p);
    });
    paper.appendChild(secVen);
  }

  function buildPlainTextResume() {
    return [
      cfg.identity.name,
      cfg.identity.roleLine,
      `${cfg.identity.educationShort} | ${cfg.identity.email}`,
      'GitHub: https://github.com/gitxdarshan | Telegram: @zyreb',
      '',
      'SUMMARY',
      cfg.identity.shortBio,
      '',
      'TECHNICAL SKILLS',
      ...cfg.skillGroups.map((sg) => `- ${sg.domain}: ${sg.topics.join(', ')}`),
      '',
      'FEATURED PROJECTS',
      ...cfg.projects.map((p) => `- ${p.title} (${p.tags.join(', ')}): ${p.summary}`),
      '',
      'AI & INFRASTRUCTURE EXPLORATION',
      ...cfg.aiInfraExploration.map((x) => `- ${x}`),
      '',
      'ENTREPRENEURIAL INTERESTS',
      ...cfg.ventures.map((v) => `- ${v.name}: ${v.description}`),
    ].join('\n');
  }

  function openResume() {
    hydrateResume();
    $('#resume-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
    safeVibrate(10);
  }

  function closeResume() {
    $('#resume-backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function setupInquiryComposer() {
    let activeTopic = 'Internship';
    const nameInput = $('#inq-name');
    const msgInput = $('#inq-msg');
    const emailBtn = $('#inq-email-btn');
    const tgBtn = $('#inq-tg-btn');
    if (!emailBtn || !tgBtn) return;

    function buildDraft() {
      const sender = (nameInput.value || '').trim();
      const bodyMsg = (msgInput.value || '').trim();
      const subject = `[${activeTopic}] Connecting with Darshan${sender ? ` — ${sender}` : ''}`;
      const body = [
        'Hi Darshan,',
        '',
        bodyMsg || `I'd love to connect regarding ${activeTopic}.`,
        '',
        sender ? `Best,\n${sender}` : 'Best regards,',
      ].join('\n');
      return { subject, body };
    }

    function syncLinks() {
      const { subject, body } = buildDraft();
      emailBtn.href = `mailto:${cfg.identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      tgBtn.href = `https://t.me/zyreb?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;
    }

    $$('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        $$('[data-topic]').forEach((b) => b.classList.toggle('is-active', b === btn));
        syncLinks();
        safeVibrate(8);
      });
    });

    nameInput.addEventListener('input', syncLinks);
    msgInput.addEventListener('input', syncLinks);
    tgBtn.addEventListener('click', () => {
      const { subject, body } = buildDraft();
      copyText(`${subject}\n\n${body}`, 'Draft copied');
    });
    syncLinks();
  }

  /* ------------------------------------------------------------------------
     10. Wire Events & Boot
  ------------------------------------------------------------------------ */
  function init() {
    try {
      const saved = localStorage.getItem('darshan-theme');
      if (saved === 'paper' || saved === 'ops') applyTheme(saved, false);
    } catch {
      /* ignore */
    }

    hydrateIdentity();
    hydrateSkills();
    hydrateProjects();
    hydrateExploration();
    hydrateSocials();
    hydrateResume();
    updateRedactionStatus();
    runScramble($('#hero-title'));
    updateClock();
    setInterval(updateClock, 1000);
    updateHudMetrics();
    updateScrollRail();
    setupScrollSpy();
    setupScrollReveals();
    setupCaseSwipe();
    setupCursorSpotlight();
    setupInquiryComposer();
    updateCodec();
    updateEntropy();
    updateCaesar();
    bootTerminal();
    setupPWA();

    window.addEventListener('scroll', updateScrollRail, { passive: true });
    window.addEventListener('resize', () => {
      updateHudMetrics();
      updateScrollRail();
      positionDockIndicator();
    });

    // Resume modal events
    $('#open-resume-btn').addEventListener('click', openResume);
    $('#links-resume-btn').addEventListener('click', openResume);
    $('#resume-close-btn').addEventListener('click', closeResume);
    $('#resume-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'resume-backdrop') closeResume();
    });
    $('#resume-print-btn').addEventListener('click', () => {
      window.print();
    });
    $('#resume-copy-btn').addEventListener('click', () => {
      copyText(buildPlainTextResume(), 'ATS CV copied');
    });

    // Case study sheet events
    $('#case-close').addEventListener('click', closeCaseStudy);
    $('#case-prev-btn').addEventListener('click', () => stepCaseStudy(-1));
    $('#case-next-btn').addEventListener('click', () => stepCaseStudy(1));
    $('#case-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'case-backdrop') closeCaseStudy();
    });
    $('#case-copy-btn').addEventListener('click', () => {
      if (!activeCaseProject) return;
      const summary = `${activeCaseProject.title}\nProblem: ${activeCaseProject.problem}\nStack: ${activeCaseProject.tags.join(', ')}\nLink: ${activeCaseProject.url}`;
      copyText(summary, 'Project summary');
    });

    $('#theme-toggle').addEventListener('click', (e) => toggleTheme(e.currentTarget));
    $('#inspect-toggle').addEventListener('click', toggleInspector);
    $('#palette-open').addEventListener('click', openPalette);
    $('#palette-close').addEventListener('click', closePalette);
    $('#palette-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'palette-backdrop') closePalette();
    });
    $('#palette-search').addEventListener('input', (e) => renderPalette(e.target.value));

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if ($('#palette-backdrop').hidden) openPalette();
        else closePalette();
      } else if (e.key === 'Escape') {
        if (!$('#resume-backdrop').hidden) closeResume();
        else if (!$('#case-backdrop').hidden) closeCaseStudy();
        else if (!$('#palette-backdrop').hidden) closePalette();
      } else if (!$('#case-backdrop').hidden) {
        if (e.key === 'ArrowRight') stepCaseStudy(1);
        else if (e.key === 'ArrowLeft') stepCaseStudy(-1);
      }
    });

    $('#reveal-all-btn').addEventListener('click', () => {
      const strips = $$('.redacted');
      const allRevealed = strips.every((s) => s.classList.contains('is-revealed'));
      strips.forEach((s) => {
        s.classList.toggle('is-revealed', !allRevealed);
        s.setAttribute('aria-pressed', String(!allRevealed));
      });
      safeVibrate(10);
      updateRedactionStatus();
    });

    $('#toggle-secret-btn').addEventListener('click', () => {
      const secret = $('#secret-note');
      const isHidden = secret.hidden;
      secret.hidden = !isHidden;
      $('#toggle-secret-btn').textContent = isHidden ? 'Hide philosophy' : 'Decode philosophy';
      safeVibrate(10);
    });

    $$('.tab-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.tab;
        $$('.tab-btn').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        $$('.tab-panel').forEach((panel) => {
          const active = panel.id === `panel-${id}`;
          panel.hidden = !active;
          panel.classList.toggle('is-active', active);
        });
        safeVibrate(8);
      });
    });

    $$('[data-codec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCodec = btn.dataset.codec;
        $$('[data-codec]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateCodec();
      });
    });
    $$('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDir = btn.dataset.dir;
        $$('[data-dir]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateCodec();
      });
    });
    $('#codec-input').addEventListener('input', updateCodec);
    $('#codec-swap-btn').addEventListener('click', () => {
      const out = $('#codec-output').textContent;
      if (out && out !== '—' && !out.startsWith('[INVALID')) {
        $('#codec-input').value = out;
        activeDir = activeDir === 'encode' ? 'decode' : 'encode';
        $$('[data-dir]').forEach((b) => b.classList.toggle('is-active', b.dataset.dir === activeDir));
        updateCodec();
      }
    });
    $('#codec-copy-btn').addEventListener('click', () => copyText($('#codec-output').textContent, 'Output'));

    $('#entropy-input').addEventListener('input', updateEntropy);
    $('#entropy-gen-btn').addEventListener('click', generatePassphrase);

    $('#caesar-input').addEventListener('input', updateCaesar);
    $('#caesar-slider').addEventListener('input', updateCaesar);
    $('#caesar-copy-btn').addEventListener('click', () => copyText($('#caesar-output').textContent, 'Cipher'));

    $('#term-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = termInput.value;
      termInput.value = '';
      runCommand(val);
    });
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
        e.preventDefault();
        histIdx = Math.max(0, histIdx - 1);
        termInput.value = cmdHistory[histIdx];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        histIdx = Math.min(cmdHistory.length, histIdx + 1);
        termInput.value = cmdHistory[histIdx] || '';
      }
    });
    $('#term-clear-btn').addEventListener('click', bootTerminal);
    $$('.qcmd').forEach((chip) => {
      chip.addEventListener('click', () => {
        runCommand(chip.dataset.cmd);
        safeVibrate(8);
      });
    });

    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        $$('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        hydrateProjects();
        setupScrollReveals($('#projects-grid'));
        safeVibrate(8);
      });
    });

    $('#copy-all-socials').addEventListener('click', () => {
      const card = [
        `${cfg.identity.name}`,
        cfg.identity.roleLine,
        cfg.identity.educationShort,
        '',
        ...cfg.socials.map((s) => `${s.label}: ${s.handle}${s.url.startsWith('mailto:') ? '' : ` (${s.url})`}`),
      ].join('\n');
      copyText(card, 'Signal card copied');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
