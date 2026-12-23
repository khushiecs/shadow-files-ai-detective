/**
 * Stylized noir SVG suspect portraits and forensic evidence close-up illustrations.
 * Gives every suspect a unique, moody cinematic portrait with zero broken assets.
 */

export function renderSuspectPortrait(suspect, { size = 120, className = '' } = {}) {
  const s = suspect.avatarStyle || {};
  const skin = s.skin || '#d8b498';
  const hair = s.hair || '#26201c';
  const suit = s.suit || '#161f2f';
  const accent = s.accent || '#d4a84f';
  const isFemale = s.gender === 'f';
  const idSafe = suspect.id.replace(/[^a-z0-9]/gi, '');

  const hairBack = isFemale
    ? s.bun
      ? `<circle cx="60" cy="24" r="14" fill="${hair}" /><path d="M35 58 C34 26 86 26 85 58 L82 68 L38 68 Z" fill="${hair}" />`
      : `<path d="M32 76 C30 22 90 22 88 76 L84 96 L36 96 Z" fill="${hair}" />`
    : `<path d="M37 52 C36 25 84 25 83 52 C80 42 74 37 60 37 C46 37 40 42 37 52 Z" fill="${hair}" />`;

  const glassesSvg = s.glasses
    ? `<g stroke="${accent}" stroke-width="1.8" fill="rgba(180,210,240,0.08)">
        <rect x="44" y="50" width="13" height="8" rx="3"/>
        <rect x="63" y="50" width="13" height="8" rx="3"/>
        <line x1="57" y1="54" x2="63" y2="54"/>
        <line x1="41" y1="53" x2="44" y2="53"/>
        <line x1="76" y1="53" x2="79" y2="53"/>
      </g>`
    : '';

  const facialHair = s.beard
    ? `<path d="M44 65 Q60 80 76 65 L75 72 Q60 84 45 72 Z" fill="${hair}" opacity="0.88"/>
       <path d="M51 64 Q60 68 69 64 Q65 69 60 67 Q55 69 51 64 Z" fill="${hair}"/>`
    : s.mustache
      ? `<path d="M50 64 Q60 60 70 64 Q65 67 60 65 Q55 67 50 64 Z" fill="${hair}"/>`
      : '';

  const lips = isFemale
    ? `<path d="M54 67 Q60 70 66 67 Q60 72 54 67 Z" fill="#8f4549" opacity="0.9"/>`
    : `<path d="M54 68 Q60 70 66 68" stroke="#7d5347" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

  return `
    <svg class="noir-portrait ${className}" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${suspect.name}">
      <defs>
        <radialGradient id="bg-${idSafe}" cx="65%" cy="32%" r="75%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/>
          <stop offset="55%" stop-color="#141c2c"/>
          <stop offset="100%" stop-color="#070a10"/>
        </radialGradient>
        <linearGradient id="rim-${idSafe}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#000" stop-opacity="0.45"/>
          <stop offset="68%" stop-color="#fff" stop-opacity="0.0"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0.32"/>
        </linearGradient>
        <clipPath id="clip-${idSafe}">
          <rect width="120" height="120" rx="10"/>
        </clipPath>
      </defs>
      <g clip-path="url(#clip-${idSafe})">
        <rect width="120" height="120" fill="url(#bg-${idSafe})"/>
        <!-- Subtle noir blind shadow lines -->
        <g opacity="0.12" stroke="#000" stroke-width="4">
          <line x1="0" y1="18" x2="120" y2="10"/>
          <line x1="0" y1="36" x2="120" y2="28"/>
          <line x1="0" y1="54" x2="120" y2="46"/>
        </g>
        <!-- Shoulders & Suit -->
        <path d="M12 124 C16 94 34 86 50 84 L60 100 L70 84 C86 86 104 94 108 124 Z" fill="${suit}"/>
        <path d="M49 84 L60 109 L71 84 L66 84 L60 98 L54 84 Z" fill="#e6e9ef" opacity="0.88"/>
        <path d="M58 93 L62 93 L64 118 L56 118 Z" fill="${accent}" opacity="0.82"/>
        <!-- Lapels -->
        <path d="M46 84 L60 112 L42 106 L36 89 Z" fill="#0d111a" opacity="0.55"/>
        <path d="M74 84 L60 112 L78 106 L84 89 Z" fill="#0d111a" opacity="0.55"/>
        <!-- Neck -->
        <rect x="52" y="72" width="16" height="18" rx="6" fill="${skin}"/>
        <path d="M52 72 Q60 80 68 72 L68 79 Q60 84 52 79 Z" fill="#000" opacity="0.22"/>
        ${hairBack}
        <!-- Face -->
        <path d="M40 52 C40 34 80 34 80 52 C80 68 71 78 60 79 C49 78 40 68 40 52 Z" fill="${skin}"/>
        <!-- Ears -->
        <ellipse cx="40" cy="56" rx="3" ry="5" fill="${skin}"/>
        <ellipse cx="80" cy="56" rx="3" ry="5" fill="${skin}"/>
        <!-- Eyes & Brows -->
        <path d="M46 49 Q51 47 55 49" stroke="${hair}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
        <path d="M65 49 Q69 47 74 49" stroke="${hair}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
        <ellipse cx="50.5" cy="54" rx="2.3" ry="1.8" fill="#181b22"/>
        <ellipse cx="69.5" cy="54" rx="2.3" ry="1.8" fill="#181b22"/>
        <circle cx="51.2" cy="53.4" r="0.7" fill="#fff" opacity="0.8"/>
        <circle cx="70.2" cy="53.4" r="0.7" fill="#fff" opacity="0.8"/>
        <!-- Nose shadow -->
        <path d="M60 52 L58 61 L61 62" stroke="#000" stroke-opacity="0.25" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        ${facialHair}
        ${lips}
        ${glassesSvg}
        <!-- Dramatic noir half-shadow overlay -->
        <path d="M0 0 L57 0 L52 120 L0 120 Z" fill="#05070c" opacity="0.24"/>
        <rect width="120" height="120" fill="url(#rim-${idSafe})"/>
        <rect x="0.75" y="0.75" width="118.5" height="118.5" rx="9.5" fill="none" stroke="${accent}" stroke-opacity="0.32" stroke-width="1.5"/>
      </g>
    </svg>
  `;
}

export function renderEvidenceIllustration(clueOrHotspot, { uvActive = false, zoomed = false } = {}) {
  const type = clueOrHotspot.category || clueOrHotspot.type || 'physical';
  const glyph = clueOrHotspot.icon || '◆';
  const hue = uvActive ? '#8d6bff' : type === 'Document' || type === 'document' ? '#d4a84f' : type === 'Digital' || type === 'digital' ? '#4fa3d4' : type === 'Forensic' || type === 'forensic' ? '#3fa37c' : '#c98842';
  const scale = zoomed ? 1.24 : 1;

  return `
    <div class="evidence-art ${uvActive ? 'uv-mode' : ''}" style="--ev-accent:${hue}; --ev-scale:${scale}">
      <div class="evidence-art-grid"></div>
      <div class="evidence-art-glow"></div>
      <div class="evidence-art-reticle">
        <span></span><span></span><span></span><span></span>
      </div>
      <div class="evidence-art-symbol">${glyph}</div>
      <div class="evidence-art-stamp">${uvActive ? 'UV SCAN ACTIVE' : type.toUpperCase()}</div>
      ${uvActive ? `<div class="uv-reveal-ring"><span>LATENT TRACE DETECTED</span></div>` : ''}
    </div>
  `;
}
