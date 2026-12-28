const canvas = document.getElementById('game');
const ctx = canvas ? canvas.getContext('2d') : null;

const lobbyEl = document.getElementById('lobby');
const btnMenu = document.getElementById('btn-menu');
const btnPlayCurrent = document.getElementById('btn-play-current');
const levelButtonsEl = document.getElementById('level-buttons');
const skinButtonsEl = document.getElementById('skin-buttons');

let activeLobbyView = 'home'; // 'home' | 'levels' | 'skins'

function buildAnimatedGameTitle() {
  const container = document.createElement('div');
  container.className = 'hk-logo-badge';
  container.setAttribute('aria-label', 'HELLO KITTY RUSH');

  const lines = [
    { text: 'HELLO KITTY', cls: 'hk-logo-line-top' },
    { text: 'RUSH', cls: 'hk-logo-line-bottom' }
  ];

  let charIndex = 0;
  lines.forEach((line, lineIdx) => {
    const lineEl = document.createElement('div');
    lineEl.className = `hk-logo-line ${line.cls}`;

    if (lineIdx === 1) {
      const starL = document.createElement('span');
      starL.className = 'hk-logo-star';
      starL.textContent = '★';
      lineEl.appendChild(starL);
    }

    Array.from(line.text).forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'hk-title-letter';
      span.style.setProperty('--i', charIndex++);
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      lineEl.appendChild(span);
    });

    if (lineIdx === 1) {
      const starR = document.createElement('span');
      starR.className = 'hk-logo-star';
      starR.textContent = '★';
      lineEl.appendChild(starR);
    }

    container.appendChild(lineEl);
  });

  return container;
}

function buildDetailedPeekKittySVG() {
  return `
    <svg class="hk-peek-kitty" viewBox="0 0 132 76" aria-hidden="true">
      <defs>
        <radialGradient id="hkFurGrad" cx="42%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#fff4fa"/>
          <stop offset="100%" stop-color="#f2d4e5"/>
        </radialGradient>
        <linearGradient id="hkBowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff6b9d"/>
          <stop offset="50%" stop-color="#ff2a55"/>
          <stop offset="100%" stop-color="#b81038"/>
        </linearGradient>
        <radialGradient id="hkCheekGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff85b3" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ff85b3" stop-opacity="0"/>
        </radialGradient>
        <pattern id="hkFurGrain" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.65" fill="#d9a8c4" fill-opacity="0.22"/>
          <circle cx="6" cy="5.5" r="0.55" fill="#ffffff" fill-opacity="0.65"/>
        </pattern>
      </defs>

      <!-- Orelhas -->
      <ellipse cx="38" cy="23" rx="10.5" ry="16.5" transform="rotate(-16 38 23)" fill="url(#hkFurGrad)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="38" cy="24" rx="5.5" ry="10" transform="rotate(-16 38 24)" fill="#ffc2dc" opacity="0.55"/>
      <ellipse cx="89" cy="23" rx="10.5" ry="16.5" transform="rotate(16 89 23)" fill="url(#hkFurGrad)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="89" cy="24" rx="5.5" ry="10" transform="rotate(16 89 24)" fill="#ffc2dc" opacity="0.55"/>

      <!-- Cabeça -->
      <ellipse cx="64" cy="49" rx="39" ry="24.5" fill="url(#hkFurGrad)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="64" cy="49" rx="37.5" ry="23" fill="url(#hkFurGrain)"/>
      <!-- Brilho superior de pelúcia -->
      <ellipse cx="56" cy="34" rx="18" ry="5.5" transform="rotate(-5 56 34)" fill="#ffffff" opacity="0.65"/>

      <!-- Bochechas -->
      <ellipse cx="38" cy="54" rx="8" ry="4.5" fill="url(#hkCheekGrad)"/>
      <ellipse cx="90" cy="54" rx="8" ry="4.5" fill="url(#hkCheekGrad)"/>

      <!-- Bigodes detalhados -->
      <g stroke="#3b2430" stroke-width="2" stroke-linecap="round" opacity="0.82">
        <line x1="15" y1="45" x2="29" y2="47"/>
        <line x1="14" y1="51" x2="28" y2="51.5"/>
        <line x1="17" y1="57" x2="30" y2="55.5"/>
        <line x1="113" y1="45" x2="99" y2="47"/>
        <line x1="114" y1="51" x2="100" y2="51.5"/>
        <line x1="111" y1="57" x2="98" y2="55.5"/>
      </g>

      <!-- Olhos com brilho -->
      <ellipse cx="48" cy="50" rx="4.2" ry="5.6" fill="#2b1722"/>
      <circle cx="46.6" cy="47.8" r="1.6" fill="#ffffff"/>
      <circle cx="49.3" cy="51.8" r="0.8" fill="#ffd6e8"/>

      <ellipse cx="80" cy="50" rx="4.2" ry="5.6" fill="#2b1722"/>
      <circle cx="78.6" cy="47.8" r="1.6" fill="#ffffff"/>
      <circle cx="81.3" cy="51.8" r="0.8" fill="#ffd6e8"/>

      <!-- Nariz -->
      <ellipse cx="64" cy="56.5" rx="5.5" ry="3.6" fill="#ffca28" stroke="#3b2430" stroke-width="1.8"/>
      <ellipse cx="62.5" cy="55.5" rx="1.7" ry="0.9" fill="#fff7c2"/>

      <!-- Laço texturizado -->
      <g transform="translate(98, 28) rotate(12)">
        <path d="M-2 0 C-12 -12, -26 -8, -22 3 C-19 11, -8 9, -2 2 Z" fill="url(#hkBowGrad)" stroke="#3b2430" stroke-width="2.4"/>
        <path d="M2 0 C12 -12, 26 -8, 22 3 C19 11, 8 9, 2 2 Z" fill="url(#hkBowGrad)" stroke="#3b2430" stroke-width="2.4"/>
        <path d="M-14 -3 L-9 5 M-8 -5 L-5 3 M14 -3 L9 5 M8 -5 L5 3" stroke="#ffd6e8" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
        <circle cx="0" cy="1" r="5.6" fill="#ff3b6b" stroke="#3b2430" stroke-width="2.4"/>
        <circle cx="-1.5" cy="-0.8" r="1.6" fill="#ffb8d2"/>
      </g>

      <!-- Patinhas apoiadas na borda -->
      <ellipse cx="36" cy="69" rx="11.5" ry="6.8" fill="url(#hkFurGrad)" stroke="#3b2430" stroke-width="2.9"/>
      <path d="M31 69.5 Q36 72 41 69.5" fill="none" stroke="#d9a8c4" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="92" cy="69" rx="11.5" ry="6.8" fill="url(#hkFurGrad)" stroke="#3b2430" stroke-width="2.9"/>
      <path d="M87 69.5 Q92 72 97 69.5" fill="none" stroke="#d9a8c4" stroke-width="1.4" stroke-linecap="round"/>
    </svg>
  `;
}

function buildDetailedSittingKittySVG() {
  return `
    <svg class="hk-sitting-kitty" viewBox="0 0 124 128" aria-hidden="true">
      <defs>
        <radialGradient id="hkSitFur" cx="40%" cy="25%" r="75%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#fff3fa"/>
          <stop offset="100%" stop-color="#f0cfe2"/>
        </radialGradient>
        <linearGradient id="hkDressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff85c4"/>
          <stop offset="65%" stop-color="#ff3d9a"/>
          <stop offset="100%" stop-color="#bd1968"/>
        </linearGradient>
        <linearGradient id="hkSitBow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff7aa8"/>
          <stop offset="55%" stop-color="#ff2a55"/>
          <stop offset="100%" stop-color="#a80d33"/>
        </linearGradient>
        <pattern id="hkSitGrain" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.6" fill="#d6a3c0" fill-opacity="0.22"/>
          <circle cx="5.5" cy="5" r="0.5" fill="#ffffff" fill-opacity="0.65"/>
        </pattern>
      </defs>

      <!-- Orelhas -->
      <ellipse cx="38" cy="25" rx="10" ry="16" transform="rotate(-14 38 25)" fill="url(#hkSitFur)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="38" cy="26" rx="5.2" ry="9.5" transform="rotate(-14 38 26)" fill="#ffc2dc" opacity="0.55"/>
      <ellipse cx="78" cy="25" rx="10" ry="16" transform="rotate(14 78 25)" fill="url(#hkSitFur)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="78" cy="26" rx="5.2" ry="9.5" transform="rotate(14 78 26)" fill="#ffc2dc" opacity="0.55"/>

      <!-- Cabeça -->
      <ellipse cx="58" cy="53" rx="35.5" ry="26" fill="url(#hkSitFur)" stroke="#3b2430" stroke-width="3.2"/>
      <ellipse cx="58" cy="53" rx="34" ry="24.5" fill="url(#hkSitGrain)"/>
      <ellipse cx="51" cy="39" rx="15" ry="4.8" transform="rotate(-6 51 39)" fill="#ffffff" opacity="0.65"/>

      <!-- Bochechas -->
      <ellipse cx="34" cy="58" rx="7.5" ry="4.2" fill="#ff85b3" opacity="0.45"/>
      <ellipse cx="82" cy="58" rx="7.5" ry="4.2" fill="#ff85b3" opacity="0.45"/>

      <!-- Bigodes -->
      <g stroke="#3b2430" stroke-width="1.9" stroke-linecap="round" opacity="0.82">
        <line x1="14" y1="50" x2="27" y2="51.5"/>
        <line x1="13" y1="55.5" x2="26" y2="56"/>
        <line x1="16" y1="61" x2="28" y2="60"/>
        <line x1="102" y1="50" x2="89" y2="51.5"/>
        <line x1="103" y1="55.5" x2="90" y2="56"/>
        <line x1="100" y1="61" x2="88" y2="60"/>
      </g>

      <!-- Olhos felizes detalhados -->
      <path d="M39 55 Q45 48.5 51 55" fill="none" stroke="#2b1722" stroke-width="3" stroke-linecap="round"/>
      <path d="M65 55 Q71 48.5 77 55" fill="none" stroke="#2b1722" stroke-width="3" stroke-linecap="round"/>
      <circle cx="45" cy="51.5" r="1.3" fill="#ff85b3" opacity="0.7"/>
      <circle cx="71" cy="51.5" r="1.3" fill="#ff85b3" opacity="0.7"/>

      <!-- Nariz -->
      <ellipse cx="58" cy="60.5" rx="5.5" ry="3.5" fill="#ffca28" stroke="#3b2430" stroke-width="1.8"/>
      <ellipse cx="56.5" cy="59.5" rx="1.6" ry="0.8" fill="#fff7c2"/>

      <!-- Laço texturizado -->
      <g transform="translate(92, 32) rotate(14)">
        <path d="M-2 0 C-12 -12, -25 -8, -21 3 C-18 11, -8 9, -2 2 Z" fill="url(#hkSitBow)" stroke="#3b2430" stroke-width="2.4"/>
        <path d="M2 0 C12 -12, 25 -8, 21 3 C18 11, 8 9, 2 2 Z" fill="url(#hkSitBow)" stroke="#3b2430" stroke-width="2.4"/>
        <path d="M-13 -2.5 L-8.5 4.5 M13 -2.5 L8.5 4.5" stroke="#ffd6e8" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
        <circle cx="0" cy="1" r="5.3" fill="#ff3b6b" stroke="#3b2430" stroke-width="2.4"/>
        <circle cx="-1.4" cy="-0.8" r="1.5" fill="#ffb8d2"/>
      </g>

      <!-- Vestidinho detalhado -->
      <path d="M35 82 Q58 76 81 82 L90 112 L26 112 Z" fill="url(#hkDressGrad)" stroke="#3b2430" stroke-width="3"/>
      <path d="M30 107 Q44 111 58 107 Q72 111 86 107" fill="none" stroke="#fff0f7" stroke-width="2.4" stroke-dasharray="4 4"/>
      <circle cx="58" cy="88" r="3.2" fill="#ffe14d" stroke="#3b2430" stroke-width="1.4"/>

      <!-- Patinhas -->
      <ellipse cx="34" cy="112" rx="12.5" ry="7.6" fill="url(#hkSitFur)" stroke="#3b2430" stroke-width="2.9"/>
      <path d="M28.5 112.5 Q34 115.5 39.5 112.5" fill="none" stroke="#d9a8c4" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="82" cy="112" rx="12.5" ry="7.6" fill="url(#hkSitFur)" stroke="#3b2430" stroke-width="2.9"/>
      <path d="M76.5 112.5 Q82 115.5 87.5 112.5" fill="none" stroke="#d9a8c4" stroke-width="1.4" stroke-linecap="round"/>
    </svg>
  `;
}
function buildSkinHeadSVG(skin) {
  const o = skin.outfit;
  let accessory = `
    <g transform="translate(15, 19) rotate(-14)">
      <ellipse cx="-5.5" cy="0" rx="5.2" ry="3.5" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.5"/>
      <ellipse cx="5.5" cy="0" rx="5.2" ry="3.5" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="2.8" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.5"/>
    </g>
  `;

  if (o === 'witch') {
    accessory = `
      <path d="M16 19 L48 19 L36 3 L26 14 Z" fill="${skin.dress}" stroke="${skin.stroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="21" y="14" width="22" height="3.5" rx="1.2" fill="${skin.accent}"/>
    `;
  } else if (o === 'royal') {
    accessory = `
      <path d="M23 19 L22 11 L28 15 L32 8 L36 15 L42 11 L41 19 Z" fill="${skin.accent}" stroke="${skin.stroke}" stroke-width="1.5" stroke-linejoin="round"/>
      <g transform="translate(15, 20) rotate(-14)">
        <ellipse cx="-4.5" cy="0" rx="4.2" ry="2.8" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.3"/>
        <ellipse cx="4.5" cy="0" rx="4.2" ry="2.8" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.3"/>
        <circle cx="0" cy="0" r="2.2" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.3"/>
      </g>
    `;
  } else if (o === 'sport') {
    accessory = `
      <rect x="13" y="18" width="38" height="5" rx="2.5" fill="${skin.shirt}" stroke="${skin.stroke}" stroke-width="1.5"/>
    `;
  } else if (o === 'cow') {
    accessory = `
      <path d="M23 20 Q20 11 27 10 Q28 16 29 20 Z" fill="#ffffff" stroke="${skin.stroke}" stroke-width="1.5"/>
      <path d="M41 20 Q44 11 37 10 Q36 16 35 20 Z" fill="#ffffff" stroke="${skin.stroke}" stroke-width="1.5"/>
      <g transform="translate(17, 21) rotate(-14)">
        <ellipse cx="-4.8" cy="0" rx="4.6" ry="3.2" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.4"/>
        <ellipse cx="4.8" cy="0" rx="4.6" ry="3.2" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="2.5" fill="${skin.bow}" stroke="${skin.stroke}" stroke-width="1.4"/>
      </g>
    `;
  } else if (o === 'graduate') {
    accessory = `
      <path d="M32 5 L52 13 L32 20 L12 13 Z" fill="${skin.dress}" stroke="${skin.stroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M32 13 L48 18 L48 27" fill="none" stroke="${skin.accent}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="48" cy="28" r="2.3" fill="${skin.accent}"/>
    `;
  }

  let headExtras = '';
  if (o === 'cow') {
    headExtras = `
      <ellipse cx="18" cy="26" rx="5.2" ry="4" transform="rotate(-22 18 26)" fill="#1f1b20"/>
      <ellipse cx="47" cy="32" rx="4.8" ry="5.5" transform="rotate(18 47 32)" fill="#1f1b20"/>
    `;
  } else if (o === 'spider') {
    headExtras = `
      <g stroke="rgba(65,10,26,0.65)" stroke-width="1.1" fill="none">
        <line x1="32" y1="18" x2="18" y2="39"/>
        <line x1="32" y1="18" x2="25" y2="42"/>
        <line x1="32" y1="18" x2="32" y2="43"/>
        <line x1="32" y1="18" x2="39" y2="42"/>
        <line x1="32" y1="18" x2="46" y2="39"/>
      </g>
    `;
  } else if (o === 'ghost_spider') {
    headExtras = `
      <ellipse cx="24" cy="31" rx="6.2" ry="4.3" transform="rotate(-12 24 31)" fill="none" stroke="${skin.shirt}" stroke-width="2.2"/>
      <ellipse cx="40" cy="31" rx="6.2" ry="4.3" transform="rotate(12 40 31)" fill="none" stroke="${skin.shirt}" stroke-width="2.2"/>
    `;
  }

  const eyeFill = (o === 'spider' || o === 'ghost_spider')
    ? (o === 'spider' ? '#cbd5e1' : '#ffffff')
    : skin.stroke;

  return `
    <svg class="hk-skin-head-svg" viewBox="0 0 64 48" aria-hidden="true">
      <ellipse cx="20" cy="18" rx="5.6" ry="9" transform="rotate(-16 20 18)" fill="${skin.body}" stroke="${skin.stroke}" stroke-width="2.1"/>
      <ellipse cx="44" cy="18" rx="5.6" ry="9" transform="rotate(16 44 18)" fill="${skin.body}" stroke="${skin.stroke}" stroke-width="2.1"/>
      <ellipse cx="32" cy="31" rx="19.5" ry="15" fill="${skin.body}" stroke="${skin.stroke}" stroke-width="2.2"/>
      ${headExtras}
      <g stroke="${skin.stroke}" stroke-width="1.4" stroke-linecap="round">
        <line x1="7" y1="29" x2="15" y2="30.5"/>
        <line x1="6.5" y1="33" x2="14.5" y2="33"/>
        <line x1="8.5" y1="36.8" x2="15.5" y2="35.5"/>
        <line x1="57" y1="29" x2="49" y2="30.5"/>
        <line x1="57.5" y1="33" x2="49.5" y2="33"/>
        <line x1="55.5" y1="36.8" x2="48.5" y2="35.5"/>
      </g>
      <ellipse cx="24" cy="31" rx="2.4" ry="3.2" fill="${eyeFill}" stroke="${(o === 'spider' || o === 'ghost_spider') ? skin.stroke : 'none'}" stroke-width="1.2"/>
      <ellipse cx="40" cy="31" rx="2.4" ry="3.2" fill="${eyeFill}" stroke="${(o === 'spider' || o === 'ghost_spider') ? skin.stroke : 'none'}" stroke-width="1.2"/>
      <ellipse cx="32" cy="35" rx="3.2" ry="2.1" fill="${skin.nose}"/>
      ${accessory}
    </svg>
  `;
}

function ensureLobbyDecorations() {
  if (typeof document === 'undefined') return;

  if (!document.getElementById('hk-lobby-style')) {
    const style = document.createElement('style');
    style.id = 'hk-lobby-style';
    style.textContent = `
      @keyframes hkLobbyIn {
        from { opacity: 0; transform: translate(-50%, -46%) scale(0.96); }
        to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      }
      @keyframes hkBowWiggle {
        0%, 100% { transform: rotate(-10deg) scale(1); }
        50% { transform: rotate(9deg) scale(1.07); }
      }
      @keyframes hkGlowPulse {
        0%, 100% { box-shadow: 0 24px 64px rgba(14, 3, 12, 0.82), 0 0 0 3px rgba(255, 226, 240, 0.45), 0 0 28px rgba(255, 102, 178, 0.35); }
        50% { box-shadow: 0 26px 72px rgba(14, 3, 12, 0.88), 0 0 0 3px rgba(255, 242, 248, 0.72), 0 0 40px rgba(255, 125, 194, 0.55); }
      }
      @keyframes hkLetterWaveGlow {
        0%, 100% {
          transform: translateY(0px) scale(1);
          text-shadow: 0 2px 0 #7d0d47, 0 0 8px rgba(255, 255, 255, 0.48);
        }
        50% {
          transform: translateY(-2px) scale(1.05);
          text-shadow: 0 2px 0 #7d0d47, 0 0 16px rgba(255, 245, 210, 0.95);
        }
      }
      #lobby-backdrop.hk-backdrop {
        position: fixed;
        inset: 0;
        z-index: 40;
        background:
          radial-gradient(circle at 22% 24%, rgba(255, 128, 196, 0.25), transparent 36%),
          radial-gradient(circle at 78% 72%, rgba(255, 224, 120, 0.16), transparent 40%),
          repeating-linear-gradient(
            45deg,
            rgba(255, 200, 232, 0.04) 0px,
            rgba(255, 200, 232, 0.04) 2px,
            transparent 2px,
            transparent 26px
          ),
          radial-gradient(circle at 50% 42%, rgba(255, 150, 202, 0.2), rgba(14, 4, 15, 0.84));
        backdrop-filter: blur(6px);
      }
      #lobby-backdrop.hk-backdrop.hidden {
        display: none;
      }
      .hk-legacy-hide {
        display: none !important;
      }
       #lobby {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 50;
        width: min(760px, calc(100vw - 24px));
        max-height: calc(100vh - 20px);
        overflow: visible;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 36px;
        background:
          radial-gradient(circle at 18% 22%, rgba(255, 130, 202, 0.28), transparent 38%),
          radial-gradient(circle at 84% 26%, rgba(255, 220, 105, 0.18), transparent 36%),
          radial-gradient(circle at 52% 88%, rgba(255, 105, 180, 0.2), transparent 42%),
          radial-gradient(rgba(255, 222, 240, 0.14) 1.4px, transparent 1.4px),
          repeating-linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.045) 0px,
            rgba(255, 255, 255, 0.045) 2px,
            transparent 2px,
            transparent 18px
          ),
          linear-gradient(180deg, #741e55 0%, #52133f 56%, #36092b 100%);
        background-size: auto, auto, auto, 24px 24px, auto, auto;
        border: 3px solid #ffd6ea;
        outline: 3px solid #b5246b;
        border-radius: 30px;
        animation: hkLobbyIn 0.26s ease-out, hkGlowPulse 3.4s ease-in-out infinite;
        padding: 58px 28px 36px;
        color: #fff5f9;
        box-sizing: border-box;
      }
      #lobby.hidden {
        display: none;
      }
      #lobby > :not(.hk-lobby-header):not(#hk-lobby-home):not(#hk-lobby-levels):not(#hk-lobby-skins):not(.hk-lobby-footer):not(.hk-lobby-art-layer) {
        display: none !important;
      }
      #lobby::before, #lobby::after {
        content: '🎀';
        position: absolute;
        font-size: 26px;
        opacity: 0.98;
        pointer-events: none;
        filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.45));
        animation: hkBowWiggle 2.8s ease-in-out infinite;
      }
      #lobby::before { top: 14px; left: 16px; }
      #lobby::after { content: '💖'; top: 14px; right: 16px; animation-delay: -1.4s; }
      .hk-lobby-art-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: visible;
        z-index: 1;
      }
      .hk-deco-spark {
        position: absolute;
        font-weight: 900;
        line-height: 1;
        user-select: none;
        filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
      }
      .hk-sitting-kitty {
        position: absolute;
        left: -20px;
        bottom: 6px;
        width: 114px;
        height: 118px;
        filter: drop-shadow(0 8px 14px rgba(18, 2, 16, 0.55));
        z-index: 4;
      }
      .hk-cloud-left, .hk-cloud-right {
        position: absolute;
        bottom: -14px;
        height: 54px;
        border-radius: 999px;
        background: linear-gradient(180deg, #fff7fb 0%, #f4b6d8 100%);
        border: 2.5px solid #ffd6ea;
        box-shadow: 0 6px 16px rgba(20, 3, 16, 0.45);
        z-index: 3;
      }
      .hk-cloud-left { left: 18px; width: 170px; }
      .hk-cloud-right { right: 14px; width: 220px; }
      .hk-cloud-bow {
        position: absolute;
        right: 34px;
        bottom: -4px;
        font-size: 36px;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
        z-index: 5;
      }
      .hk-lobby-header {
        position: relative;
        z-index: 3;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0;
        margin-top: 0;
        margin-bottom: 0;
        flex: 0 0 auto;
        width: auto;
      }
      .hk-logo-badge {
        position: relative;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        padding: 18px 30px 12px;
        border-radius: 34px;
        background: linear-gradient(180deg, #ff79be 0%, #e52c87 100%);
        border: 3px solid #fff0f7;
        box-shadow: 0 8px 0 #8a144d, 0 14px 28px rgba(15, 2, 12, 0.55);
      }
      .hk-logo-badge::before {
        content: none;
      }
      .hk-logo-line {
        display: flex;
        align-items: center;
        justify-content: center;
        white-space: nowrap;
        font-weight: 900;
        letter-spacing: 0.04em;
      }
      .hk-logo-line-top {
        font-size: clamp(22px, 4.8vw, 31px);
        color: #fff8fc;
      }
      .hk-logo-line-bottom {
        font-size: clamp(24px, 5.2vw, 34px);
        color: #fff4b8;
        -webkit-text-stroke: 1.2px #7d0d47;
        gap: 8px;
        margin-top: -2px;
      }
      .hk-logo-star {
        color: #ffe14d;
        font-size: 20px;
        text-shadow: 0 2px 0 #9b5200;
      }
      .hk-title-letter {
        display: inline-block;
        animation: hkLetterWaveGlow 2.4s ease-in-out infinite;
        animation-delay: calc(var(--i) * 0.06s);
      }
      .hk-peek-kitty {
        order: -1;
        width: 132px;
        height: 76px;
        margin-top: 0;
        margin-bottom: -16px;
        position: relative;
        z-index: 4;
        filter: drop-shadow(0 5px 10px rgba(18, 2, 14, 0.45));
      }
      .hk-lobby-home-stack {
        position: relative;
        z-index: 3;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        flex: 1 1 320px;
        min-width: 280px;
        width: auto;
        padding: 16px 18px 18px;
        border-radius: 26px;
        background: rgba(28, 6, 23, 0.52);
        border: 2px solid rgba(255, 198, 228, 0.58);
        box-sizing: border-box;
      }
      .hk-lobby-home-stack.hidden,
      .hk-sublobby.hidden {
        display: none;
      }
   #lobby {
  flex-direction: column;
  align-items: center;
  gap: 18px;
}
#lobby > .hk-lobby-header {
  margin-left: 0;
  margin-right: 0;
  margin-top: -118px;
}
@media (max-width: 720px) {
  #lobby {
    flex-direction: column;
    gap: 18px;
    width: min(580px, calc(100vw - 24px));
  }
  #lobby > .hk-lobby-header {
    margin-right: 0;
    margin-left: 0;
    margin-top: -96px;
  }
}
      .hk-main-btn {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: min(360px, 100%);
        min-height: 54px;
        padding: 12px 48px;
        border-radius: 999px;
        border: 2.5px solid #fff2f8;
        background: linear-gradient(180deg, #ff70b8 0%, #d9267c 100%);
        color: #fff8fb;
        font-size: 18px;
        font-weight: 800;
        white-space: nowrap;
        box-sizing: border-box;
        cursor: pointer;
        box-shadow: 0 6px 0 #7a1044, 0 10px 20px rgba(18, 2, 14, 0.45);
        transition: transform 0.14s ease, filter 0.14s ease;
      }
      .hk-main-btn::before {
        content: attr(data-icon);
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 17px;
      }
      .hk-main-btn::after {
        content: attr(data-charm);
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 17px;
      }
      .hk-main-btn.secondary {
        background: linear-gradient(180deg, #6e265a 0%, #431237 100%);
        border-color: #f3b8d8;
        box-shadow: 0 6px 0 #26071e, 0 8px 18px rgba(12, 3, 12, 0.45);
      }
      .hk-main-btn:hover {
        transform: translateY(-2px);
        filter: brightness(1.08);
      }
      .hk-sublobby {
        position: relative;
        z-index: 3;
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        min-width: 0;
        padding: 12px 14px 14px;
        border-radius: 22px;
        background: rgba(28, 6, 23, 0.58);
        border: 2px solid rgba(255, 198, 228, 0.55);
        box-sizing: border-box;
        max-height: 290px;
        overflow-y: auto;
      }
      .hk-sublobby-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: nowrap;
        gap: 10px;
        width: 100%;
        min-width: 0;
      }
      .hk-sublobby-title {
        margin: 0;
        font-size: 16px;
        font-weight: 800;
        color: #ffd6e8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hk-back-btn {
        flex: 0 0 auto;
        padding: 6px 12px;
        border-radius: 11px;
        border: 1.5px solid rgba(255, 195, 224, 0.65);
        background: rgba(255, 145, 196, 0.22);
        color: #fff5f9;
        font-size: 12.5px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }
      .hk-back-btn:hover {
        background: rgba(255, 145, 196, 0.36);
      }
      #level-buttons {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        width: 100%;
        min-width: 0;
      }
      #skin-buttons {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        width: 100%;
        min-width: 0;
      }
      #lobby .btn-level, #lobby .btn-skin {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 7px;
        width: 100%;
        min-width: 0;
        min-height: 44px;
        padding: 6px 8px;
        border-radius: 13px;
        border: 1.6px solid rgba(255, 185, 218, 0.45);
        background: rgba(58, 20, 48, 0.9);
        color: #fff5f9;
        font-weight: 700;
        font-size: 12.5px;
        line-height: 1.15;
        box-sizing: border-box;
        cursor: pointer;
        transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease;
      }
      #lobby .btn-level {
        justify-content: center;
      }
      #lobby .btn-skin span:last-child {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #lobby .btn-level:hover, #lobby .btn-skin:hover {
        transform: translateY(-2px);
        border-color: #ffd6e8;
        background: rgba(118, 36, 86, 0.96);
      }
      #lobby .btn-level.active, #lobby .btn-skin.active {
        background: linear-gradient(135deg, #ff5ca1, #d82b78);
        border-color: #fff0f7;
        box-shadow: 0 0 14px rgba(255, 102, 178, 0.5);
      }
      #lobby .hk-skin-head-svg {
        width: 46px;
        height: 36px;
        display: block;
        flex: 0 0 auto;
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35));
      }
      #lobby .skin-swatch {
        position: relative;
        width: 16px;
        height: 16px;
        border-radius: 5px;
        border: 1.5px solid;
        flex: 0 0 auto;
      }
      #lobby .skin-swatch-bow {
        position: absolute;
        top: -4px;
        right: -4px;
        width: 7px;
        height: 7px;
        border-radius: 999px;
        border: 1px solid #4a1d33;
      }
      .hk-lobby-footer {
        display: none;
      }
    `;
    document.head.appendChild(style);
  }

  if (!lobbyEl) return;

  if (lobbyEl.parentElement) {
    Array.from(lobbyEl.parentElement.children).forEach((child) => {
      if (child !== lobbyEl && child !== canvas && child.id !== 'lobby-backdrop' && child.id !== 'btn-menu') {
        if (child.contains(levelButtonsEl) || child.contains(skinButtonsEl) || child.contains(btnPlayCurrent)) {
          child.classList.add('hk-legacy-hide');
        }
      }
    });
  }

  let backdrop = document.getElementById('lobby-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'lobby-backdrop';
    backdrop.className = 'hk-backdrop';
    document.body.appendChild(backdrop);
  }
  backdrop.classList.toggle('hidden', lobbyEl.classList.contains('hidden'));

  if (lobbyEl.dataset.hkBuilt !== '1') {
    lobbyEl.dataset.hkBuilt = '1';
    lobbyEl.innerHTML = '';

    const artLayer = document.createElement('div');
    artLayer.className = 'hk-lobby-art-layer';
    artLayer.innerHTML = `
      <span class="hk-deco-spark" style="top:54px;left:56px;color:#ffe14d;font-size:18px;">★</span>
      <span class="hk-deco-spark" style="top:92px;left:34px;color:#ff8ad4;font-size:16px;">♥</span>
      <span class="hk-deco-spark" style="top:148px;left:22px;color:#ff5c77;font-size:15px;">🍎</span>
      <span class="hk-deco-spark" style="top:64px;right:56px;color:#ff8ad4;font-size:17px;">♡</span>
      <span class="hk-deco-spark" style="top:116px;right:34px;color:#ffe14d;font-size:20px;">✦</span>
      <span class="hk-deco-spark" style="top:174px;right:24px;color:#ff8ad4;font-size:15px;">♥</span>
      <span class="hk-deco-spark" style="bottom:86px;right:26px;color:#ffe14d;font-size:19px;">★</span>
      <span class="hk-deco-spark" style="bottom:68px;left:108px;color:#ff9ad1;font-size:15px;">✿</span>
      <div class="hk-cloud-left"></div>
      <div class="hk-cloud-right"></div>
      <span class="hk-cloud-bow">🎀</span>
      ${buildDetailedSittingKittySVG()}
    `;

    const header = document.createElement('div');
    header.className = 'hk-lobby-header';
    header.appendChild(buildAnimatedGameTitle());
    header.insertAdjacentHTML('beforeend', buildDetailedPeekKittySVG());

    const homeStack = document.createElement('div');
    homeStack.id = 'hk-lobby-home';
    homeStack.className = 'hk-lobby-home-stack';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'hk-main-btn';
    playBtn.dataset.icon = '▶';
    playBtn.dataset.charm = '🎀';
    playBtn.textContent = 'Jogar';
    playBtn.addEventListener('click', () => {
      if (player.hp <= 0 || deathAnim.active || gameState === 'exited') loadLevel(levelIndex, false, true);
      else closeLobbyAndPlay();
    });

    const levelsBtn = document.createElement('button');
    levelsBtn.type = 'button';
    levelsBtn.className = 'hk-main-btn secondary';
    levelsBtn.dataset.icon = '🍎';
    levelsBtn.dataset.charm = '★';
    levelsBtn.textContent = 'Fases';
    levelsBtn.addEventListener('click', () => {
      activeLobbyView = 'levels';
      refreshLobbyUI();
    });

    const skinsBtn = document.createElement('button');
    skinsBtn.type = 'button';
    skinsBtn.className = 'hk-main-btn secondary';
    skinsBtn.dataset.icon = '✦';
    skinsBtn.dataset.charm = '💖';
    skinsBtn.textContent = 'Skins';
    skinsBtn.addEventListener('click', () => {
      activeLobbyView = 'skins';
      refreshLobbyUI();
    });

    homeStack.append(playBtn, levelsBtn, skinsBtn);

    const levelsView = document.createElement('div');
    levelsView.id = 'hk-lobby-levels';
    levelsView.className = 'hk-sublobby hidden';
    levelsView.innerHTML = `
      <div class="hk-sublobby-top">
        <h3 class="hk-sublobby-title">🗺️ Lobby de Fases</h3>
        <button type="button" class="hk-back-btn" data-back="home">← Voltar</button>
      </div>
    `;
    if (levelButtonsEl) levelsView.appendChild(levelButtonsEl);

    const skinsView = document.createElement('div');
    skinsView.id = 'hk-lobby-skins';
    skinsView.className = 'hk-sublobby hidden';
    skinsView.innerHTML = `
      <div class="hk-sublobby-top">
        <h3 class="hk-sublobby-title">👗 Lobby de Skins</h3>
        <button type="button" class="hk-back-btn" data-back="home">← Voltar</button>
      </div>
    `;
    if (skinButtonsEl) skinsView.appendChild(skinButtonsEl);

    lobbyEl.append(artLayer, header, homeStack, levelsView, skinsView);

    lobbyEl.querySelectorAll('[data-back="home"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLobbyView = 'home';
        refreshLobbyUI();
      });
    });
  }

  const homeEl = document.getElementById('hk-lobby-home');
  const levelsEl = document.getElementById('hk-lobby-levels');
  const skinsEl = document.getElementById('hk-lobby-skins');
  if (homeEl) homeEl.classList.toggle('hidden', activeLobbyView !== 'home');
  if (levelsEl) levelsEl.classList.toggle('hidden', activeLobbyView !== 'levels');
  if (skinsEl) skinsEl.classList.toggle('hidden', activeLobbyView !== 'skins');
}

const keys = {};
let jumpJustPressed = false;
let timeElapsed = 0;
let lastPointerDownTime = 0;

// Projéteis, impactos e animação de disparo tematizados com a Hello Kitty
const projectiles = [];
const projectileImpacts = [];
let shootCooldown = 0;
const SHOOT_COOLDOWN = 0.26;
const shootAnim = {
  active: false,
  timer: 0,
  duration: 0.24,
  recoil: 0
};

// Animação especial quando a Hello Kitty fica parada por muito tempo (idle especial)
const idleAnim = {
  time: 0,
  triggerDelay: 4.5,
  active: false,
  timer: 0,
  duration: 2.6,
  heartTimer: 0
};

// Hitboxes dos botões da tela de Game Over (em coordenadas do canvas)
const gameOverButtons = [
  { id: 'retry', label: '↻ Jogar novamente', x: 0, y: 0, w: 230, h: 48, bg: '#ff4f91', border: '#ffd6e8' },
  { id: 'lobby', label: '⌂ Voltar ao lobby', x: 0, y: 0, w: 215, h: 48, bg: '#3b245c', border: '#d8b4fe' },
  { id: 'exit', label: '✕ Sair do jogo', x: 0, y: 0, w: 195, h: 48, bg: '#4a1525', border: '#fda4af' }
];
let hoveredGameOverAction = null;

function toggleLobbySafe() {
  if (typeof toggleLobby === 'function') toggleLobby();
}

function clearInputState() {
  jumpJustPressed = false;
  player.jumpBufferCounter = 0;
  player.coyoteCounter = 0;
  for (const k of Object.keys(keys)) {
    keys[k] = false;
  }
}

function resetCurrentLevelSafe() {
  score = 0;
  clearInputState();
  projectiles.length = 0;
  projectileImpacts.length = 0;
  shootCooldown = 0;
  shootAnim.active = false;
  shootAnim.timer = 0;
  shootAnim.recoil = 0;
  idleAnim.time = 0;
  idleAnim.active = false;
  idleAnim.timer = 0;
  idleAnim.heartTimer = 0;
  hoveredGameOverAction = null;
  deathAnim.active = false;
  deathAnim.timer = 0;
  deathAnim.alpha = 1;
  deathAnim.shownOverlay = false;
  gameState = 'playing';
  if (lobbyEl) lobbyEl.classList.add('hidden');
  ensureLobbyDecorations();
  if (canvas) canvas.style.cursor = 'default';
  if (typeof loadLevel === 'function') {
    loadLevel(levelIndex, false, true);
  }
}

function getSkinProjectileType(outfit) {
  switch (outfit) {
    case 'royal':
      return 'wand';
    case 'witch':
      return 'spell';
    case 'spider':
    case 'ghost_spider':
      return 'web';
    case 'sailor':
      return 'anchor';
    case 'sport':
      return 'sportball';
    case 'cow':
      return 'milk';
    case 'graduate':
      return 'scroll';
    case 'classic':
    default:
      return 'bow';
  }
}

function spawnProjectileImpact(proj, hitEnemy) {
  projectileImpacts.push({
    x: proj.x,
    y: proj.y,
    dir: proj.dir || 1,
    kind: proj.kind || 'bow',
    outfit: proj.outfit,
    color: proj.color,
    accent: proj.accent,
    dress: proj.dress,
    stroke: proj.stroke,
    hitEnemy: Boolean(hitEnemy),
    life: hitEnemy ? 0.36 : 0.28,
    maxLife: hitEnemy ? 0.36 : 0.28
  });
}

function triggerHelloKittyShot() {
  if (gameState !== 'playing' || deathAnim.active || shootCooldown > 0) return;
  shootCooldown = SHOOT_COOLDOWN;
  shootAnim.active = true;
  shootAnim.timer = 0;
  shootAnim.recoil = 1;

  const dir = player.facing || 1;
  const originX = player.x + player.w / 2 + dir * (player.w * 0.55);
  const originY = player.y + player.h * (player.crouching ? 0.52 : 0.48);
  const kind = getSkinProjectileType(currentSkin.outfit);

  projectiles.push({
    x: originX,
    y: originY,
    vx: dir * 560,
    dir,
    life: 1.4,
    spin: 0,
    trailTimer: 0,
    kind,
    outfit: currentSkin.outfit,
    color: currentSkin.bow,
    accent: currentSkin.accent,
    dress: currentSkin.dress,
    shirt: currentSkin.shirt,
    stroke: currentSkin.stroke
  });

  player.scaleX = 1.14;
  player.scaleY = 0.9;
  jumpEffects.push({
    x: originX,
    y: originY,
    life: 0.2,
    maxLife: 0.2,
    radius: 5,
    isDouble: false
  });
  spawnBurst(originX, originY, ['#ff85b3', '#ffe066', '#ffffff'], 7);
  playTone(920, 0.08, 'triangle', 0.055);
  setTimeout(() => playTone(1180, 0.09, 'sine', 0.045), 45);
}

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.code === 'Escape' || e.code === 'KeyM') {
    toggleLobbySafe();
    return;
  }
  if (!keys[e.code] && (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW')) {
    jumpJustPressed = true;
  }
  if (!keys[e.code] && (e.code === 'KeyF' || e.code === 'KeyJ' || e.code === 'KeyX')) {
    triggerHelloKittyShot();
  }
  if (e.code === 'KeyR' && (gameState === 'gameover' || deathAnim.active)) {
    resetCurrentLevelSafe();
  }
  keys[e.code] = true;
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

function getCanvasPointerPos(e) {
  if (!canvas) return { x: 0, y: 0 };
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / (rect.width || 1);
  const scaleY = canvas.height / (rect.height || 1);
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

function layoutGameOverButtons() {
  if (!canvas) return;
  const gap = 14;
  const totalW = gameOverButtons.reduce((sum, b) => sum + b.w, 0) + gap * (gameOverButtons.length - 1);
  let curX = (canvas.width - totalW) / 2;
  const y = canvas.height / 2 + 34;
  for (const b of gameOverButtons) {
    b.x = curX;
    b.y = y;
    curX += b.w + gap;
  }
}

function handleGameOverAction(actionId) {
  if (actionId === 'retry') {
    resetCurrentLevelSafe();
  } else if (actionId === 'lobby') {
    clearInputState();
    deathAnim.active = false;
    deathAnim.shownOverlay = false;
    openLobby();
  } else if (actionId === 'exit') {
    clearInputState();
    deathAnim.active = false;
    gameState = 'exited';
    if (lobbyEl) lobbyEl.classList.add('hidden');
    ensureLobbyDecorations();
    try { window.close(); } catch (_) {}
  }
}

if (canvas) {
  const isGameOverInteractive = () => gameState === 'gameover' || deathAnim.active;

  const findGameOverHit = (pos) => {
    layoutGameOverButtons();
    return gameOverButtons.find(
      (b) => pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h
    );
  };

  const findExitedHit = (pos) => {
    const bx = canvas.width / 2 - 115;
    const by = canvas.height / 2 + 28;
    return pos.x >= bx && pos.x <= bx + 230 && pos.y >= by && pos.y <= by + 48;
  };

  canvas.addEventListener('mousemove', (e) => {
    if (!isGameOverInteractive() && gameState !== 'exited') {
      hoveredGameOverAction = null;
      canvas.style.cursor = 'default';
      return;
    }
    const pos = getCanvasPointerPos(e);
    if (isGameOverInteractive()) {
      const hit = findGameOverHit(pos);
      hoveredGameOverAction = hit ? hit.id : null;
      canvas.style.cursor = hit ? 'pointer' : 'default';
    } else {
      const hit = findExitedHit(pos);
      hoveredGameOverAction = hit ? 'lobby' : null;
      canvas.style.cursor = hit ? 'pointer' : 'default';
    }
  });

  const processCanvasPress = (e) => {
    const pos = getCanvasPointerPos(e);
    if (isGameOverInteractive()) {
      const hit = findGameOverHit(pos);
      if (hit) {
        e.preventDefault();
        e.stopPropagation();
        handleGameOverAction(hit.id);
        return true;
      }
    } else if (gameState === 'exited') {
      if (findExitedHit(pos)) {
        e.preventDefault();
        e.stopPropagation();
        openLobby();
        return true;
      }
    } else if (gameState === 'playing' && !deathAnim.active && e.button === 0) {
      player.facing = pos.x >= player.x + player.w / 2 ? 1 : -1;
      triggerHelloKittyShot();
      return true;
    }
    return false;
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (processCanvasPress(e)) {
      lastPointerDownTime = performance.now();
    }
  });

  canvas.addEventListener('click', (e) => {
    if (performance.now() - lastPointerDownTime < 350) return;
    processCanvasPress(e);
  });
}

// Áudio procedural leve (Web Audio API)
let audioCtx = null;
function playTone(freq, duration, type = 'sine', volume = 0.08) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

// Loader opcional de PNG com fallback procedural
const sprites = { player: null, enemy: null, apple: null };
function loadSprite(key, src) {
  const img = new Image();
  img.onload = () => { sprites[key] = img; };
  img.onerror = () => { sprites[key] = null; };
  img.src = src;
}
loadSprite('player', 'assets/player.png');
loadSprite('enemy', 'assets/enemy.png');
loadSprite('apple', 'assets/apple.png');

// Skins / Roupas com modelagens distintas
const skins = [
  {
    id: 'classic',
    name: 'Clássica',
    outfit: 'classic',
    body: '#ffffff',
    stroke: '#3b2430',
    bow: '#ff2a55',
    nose: '#ffca28',
    shirt: '#ffd60a',
    dress: '#1e6bd6',
    accent: '#ffe066'
  },
  {
    id: 'sailor',
    name: 'Marinheiro',
    outfit: 'sailor',
    body: '#fff9fc',
    stroke: '#1d2d44',
    bow: '#e63946',
    nose: '#ffb703',
    shirt: '#ffffff',
    dress: '#1d4ed8',
    accent: '#93c5fd'
  },
  {
    id: 'witch',
    name: 'Bruxinha',
    outfit: 'witch',
    body: '#f9f2ff',
    stroke: '#34194d',
    bow: '#ff66c4',
    nose: '#ffd166',
    shirt: '#4c1d95',
    dress: '#2e1065',
    accent: '#facc15'
  },
  {
    id: 'royal',
    name: 'Princesa',
    outfit: 'royal',
    body: '#fff7fa',
    stroke: '#591c3b',
    bow: '#ff4f91',
    nose: '#ffbe0b',
    shirt: '#ffd1dc',
    dress: '#db2777',
    accent: '#fde047'
  },
  {
    id: 'sport',
    name: 'Esportiva',
    outfit: 'sport',
    body: '#ffffff',
    stroke: '#1f2937',
    bow: '#ff595e',
    nose: '#ffca28',
    shirt: '#0ea5e9',
    dress: '#0f172a',
    accent: '#a3e635'
  },
  {
    id: 'cow',
    name: 'Vaquinha',
    outfit: 'cow',
    body: '#ffffff',
    stroke: '#1f1b20',
    bow: '#f9a8d4',
    nose: '#facc15',
    shirt: '#ffffff',
    dress: '#7c828a',
    accent: '#ec4899'
  },
  {
    id: 'ghost_spider',
    name: 'Aranha-Fantasma',
    outfit: 'ghost_spider',
    body: '#ffffff',
    stroke: '#111827',
    bow: '#38bdf8',
    nose: '#ffffff',
    shirt: '#ec4899',
    dress: '#0f172a',
    accent: '#38bdf8'
  },
  {
    id: 'spider',
    name: 'Aranha',
    outfit: 'spider',
    body: '#e11d48',
    stroke: '#2c161c',
    bow: '#fb7185',
    nose: '#fda4af',
    shirt: '#dc2626',
    dress: '#334155',
    accent: '#cbd5e1'
  },
  {
    id: 'graduate',
    name: 'Formatura',
    outfit: 'graduate',
    body: '#ffffff',
    stroke: '#1e1b24',
    bow: '#f472b6',
    nose: '#f59e0b',
    shirt: '#ffffff',
    dress: '#27272f',
    accent: '#fbbf24'
  }
];
let currentSkin = skins[0];

function drawRoundedRect(x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawMiniBow(x, y, scale, fillColor, strokeColor = '#4a1d33', centerColor = null) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = fillColor;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-6, 0, 5.5, 3.8, -0.25, 0, Math.PI * 2);
  ctx.ellipse(6, 0, 5.5, 3.8, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (centerColor) {
    ctx.fillStyle = centerColor;
    ctx.beginPath();
    ctx.arc(-6, 0, 1.9, 0, Math.PI * 2);
    ctx.arc(6, 0, 1.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.arc(0, 0, 3.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCrown(x, y, color, strokeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-9, 3);
  ctx.lineTo(-10, -5);
  ctx.lineTo(-4, -1);
  ctx.lineTo(0, -8);
  ctx.lineTo(4, -1);
  ctx.lineTo(10, -5);
  ctx.lineTo(9, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawWitchHat(x, y, color, bandColor, strokeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.14);
  ctx.fillStyle = color;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.8;

  ctx.beginPath();
  ctx.ellipse(0, 3, 18, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-11, 2);
  ctx.quadraticCurveTo(-5, -13, 6, -21);
  ctx.quadraticCurveTo(3, -9, 10, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = bandColor;
  ctx.fillRect(-9, -2, 18, 4.5);
  ctx.restore();
}

function drawCowHorns(x, y, strokeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-9, 2);
  ctx.quadraticCurveTo(-13, -7, -6, -12);
  ctx.quadraticCurveTo(-3, -5, -3, 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(9, 2);
  ctx.quadraticCurveTo(13, -7, 6, -12);
  ctx.quadraticCurveTo(3, -5, 3, 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawGraduationCap(x, y, capColor, tasselColor, strokeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = capColor;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, -13);
  ctx.lineTo(22, -4);
  ctx.lineTo(0, 5);
  ctx.lineTo(-22, -4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  drawRoundedRect(-10, 0, 20, 6, 2);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = tasselColor;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(18, 2);
  ctx.lineTo(18, 13);
  ctx.stroke();
  ctx.fillStyle = tasselColor;
  ctx.beginPath();
  ctx.arc(18, 14, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSpiderWebOverlay(x, y, w, h, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + i * (w * 0.24), y + h);
    ctx.stroke();
  }
  for (let r = 1; r <= 2; r++) {
    const ry = y + (h * r) / 3;
    ctx.beginPath();
    ctx.arc(x, y, (w * 0.42 * r) / 2, 0.25, Math.PI - 0.25);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHeart(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.bezierCurveTo(-5, -3, -10, 1, -5, 7);
  ctx.lineTo(0, 11);
  ctx.lineTo(5, 7);
  ctx.bezierCurveTo(10, 1, 5, -3, 0, 3);
  ctx.fill();
  ctx.restore();
}

function drawStarShape(x, y, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawHelloKittyProjectile(proj) {
  ctx.save();
  ctx.translate(proj.x, proj.y);
  ctx.scale(proj.dir, 1);

  const kind = proj.kind || 'bow';

  if (kind === 'wand') {
    const glow = ctx.createRadialGradient(5, 0, 2, 5, 0, 26);
    glow.addColorStop(0, 'rgba(255, 244, 168, 0.96)');
    glow.addColorStop(0.5, 'rgba(255, 110, 180, 0.45)');
    glow.addColorStop(1, 'rgba(255, 110, 180, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(5, 0, 26, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(255, 240, 248, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -5); ctx.lineTo(-8, -3);
    ctx.moveTo(-22, 6); ctx.lineTo(-6, 3);
    ctx.stroke();

    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, 5); ctx.lineTo(2, 0);
    ctx.stroke();
    ctx.strokeStyle = '#ff99cc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, 5); ctx.lineTo(2, 0);
    ctx.stroke();

    ctx.save();
    ctx.translate(8, 0);
    ctx.rotate(proj.spin * 0.35);
    drawStarShape(0, 0, 11, 4.8, 5);
    ctx.fillStyle = proj.accent || '#fde047';
    ctx.fill();
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'spell') {
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 27);
    glow.addColorStop(0, 'rgba(240, 171, 252, 0.95)');
    glow.addColorStop(0.55, 'rgba(139, 92, 246, 0.45)');
    glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = proj.accent || '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-12, -10, -2, 0);
    ctx.stroke();

    ctx.save();
    ctx.rotate(proj.spin * 0.45);
    ctx.strokeStyle = proj.accent || '#facc15';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 5.5, 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const orbG = ctx.createRadialGradient(-3, -3, 1, 0, 0, 10);
    orbG.addColorStop(0, '#ffffff');
    orbG.addColorStop(0.45, proj.color || '#ff66c4');
    orbG.addColorStop(1, proj.dress || '#2e1065');
    ctx.fillStyle = orbG;
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    drawStarShape(12, -7, 4.5, 1.8, 4);
    ctx.fillStyle = proj.accent || '#facc15';
    ctx.fill();
  } else if (kind === 'web') {
    const isGhost = proj.outfit === 'ghost_spider';
    const webStroke = isGhost ? '#38bdf8' : '#f8fafc';
    const webGlow = isGhost ? 'rgba(56, 189, 248, 0.45)' : 'rgba(248, 250, 252, 0.38)';

    ctx.fillStyle = webGlow;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = webStroke;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-26, 0); ctx.lineTo(12, 0);
    ctx.stroke();

    ctx.save();
    ctx.translate(6, 0);
    ctx.rotate(proj.spin * 0.25);
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 3.2;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * i) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
      ctx.stroke();
    }
    ctx.strokeStyle = webStroke;
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * i) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
      ctx.stroke();
    }
    for (const r of [6, 11]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  } else if (kind === 'anchor') {
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
    glow.addColorStop(0, 'rgba(147, 197, 253, 0.85)');
    glow.addColorStop(1, 'rgba(29, 78, 216, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-22, 2); ctx.quadraticCurveTo(-10, -6, -4, 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(3, 0);
    ctx.rotate(Math.sin(proj.spin * 0.35) * 0.35);
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(0, 10);
    ctx.moveTo(-6, -5); ctx.lineTo(6, -5);
    ctx.moveTo(-9, 4); ctx.quadraticCurveTo(0, 13, 9, 4);
    ctx.stroke();

    ctx.strokeStyle = proj.accent || '#93c5fd';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(0, 10);
    ctx.moveTo(-6, -5); ctx.lineTo(6, -5);
    ctx.moveTo(-9, 4); ctx.quadraticCurveTo(0, 13, 9, 4);
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'sportball') {
    ctx.save();
    ctx.translate(2, 0);
    ctx.rotate(proj.spin * 0.6);
    ctx.fillStyle = proj.accent || '#a3e635';
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 10, -0.8, 0.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 10, Math.PI - 0.8, Math.PI + 0.8);
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'milk') {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(2, 0, 12, 8.5, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1f1b20';
    ctx.beginPath(); ctx.ellipse(-2, -2, 3.6, 2.5, -0.3, 0, Math.PI * 2); ctx.fill();
    drawHeart(7, -1, 0.58, proj.accent || '#ec4899');
  } else if (kind === 'scroll') {
    ctx.save();
    ctx.translate(2, 0);
    ctx.rotate(0.12);
    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = proj.stroke;
    ctx.lineWidth = 2;
    drawRoundedRect(-11, -6, 22, 12, 3);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = proj.accent || '#fbbf24';
    ctx.fillRect(-2, -6, 4, 12);
    ctx.restore();
  } else {
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
    glow.addColorStop(0, 'rgba(255, 224, 240, 0.92)');
    glow.addColorStop(0.5, 'rgba(255, 102, 180, 0.42)');
    glow.addColorStop(1, 'rgba(255, 102, 180, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 245, 250, 0.85)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, -4);
    ctx.quadraticCurveTo(-12, -8, -4, 0);
    ctx.moveTo(-22, 5);
    ctx.quadraticCurveTo(-11, 8, -3, 1);
    ctx.stroke();

    const pulse = 1.18 + Math.sin(proj.spin) * 0.14;
    drawMiniBow(0, 0, pulse, proj.color, proj.stroke, proj.accent);
    drawHeart(9, -6, 0.52, '#fff5f9');
  }

  ctx.restore();
}

function drawProjectileImpact(imp) {
  const t = Math.max(0, Math.min(1, 1 - imp.life / imp.maxLife));
  const alpha = 1 - t;
  const scale = imp.hitEnemy ? 1.18 : 0.95;
  const outfit = imp.outfit || 'classic';

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(imp.x, imp.y);
  ctx.scale(imp.dir * scale, scale);

  if (outfit === 'royal') {
    ctx.strokeStyle = imp.accent || '#fde047';
    ctx.lineWidth = 2.8 * (1 - t * 0.55);
    ctx.beginPath();
    ctx.arc(0, 0, 8 + t * 24, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6 + t * 1.4;
      const dist = 8 + t * 26;
      ctx.save();
      ctx.translate(Math.cos(a) * dist, Math.sin(a) * dist);
      ctx.rotate(a + t * 4);
      drawStarShape(0, 0, 6.5 * (1 - t * 0.45), 2.6 * (1 - t * 0.45), 5);
      ctx.fillStyle = i % 2 === 0 ? (imp.accent || '#fde047') : '#ff99cc';
      ctx.fill();
      ctx.restore();
    }
    drawCrown(0, -t * 14, imp.accent || '#fde047', imp.stroke || '#591c3b');
  } else if (outfit === 'witch') {
    ctx.strokeStyle = imp.accent || '#facc15';
    ctx.lineWidth = 2.4 * (1 - t * 0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 10 + t * 27, 4 + t * 12, t * 2.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = imp.color || '#ff66c4';
    ctx.beginPath();
    ctx.ellipse(0, 0, 8 + t * 22, 3.5 + t * 10, -t * 1.9, 0, Math.PI * 2);
    ctx.stroke();

    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 14 + t * 22);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, imp.color || '#ff66c4');
    g.addColorStop(1, 'rgba(46, 16, 101, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 14 + t * 22, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 2 * i) / 4 + t * 2.4;
      drawStarShape(Math.cos(a) * (10 + t * 20), Math.sin(a) * (10 + t * 20), 4.5, 1.8, 4);
      ctx.fillStyle = imp.accent || '#facc15';
      ctx.fill();
    }
  } else if (outfit === 'ghost_spider') {
    const webColor = '#38bdf8';
    ctx.strokeStyle = webColor;
    ctx.lineWidth = 2.4 * (1 - t * 0.45);
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + t * 0.25;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
      ctx.lineTo(Math.cos(a) * (12 + t * 25), Math.sin(a) * (12 + t * 25));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 9 + t * 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 1.8 * (1 - t * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 6 + t * 13, 0, Math.PI * 2);
    ctx.stroke();
  } else if (outfit === 'spider') {
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 2.8 * (1 - t * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 8 + t * 22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2 * (1 - t * 0.45);
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 3, Math.sin(a) * 3);
      ctx.lineTo(Math.cos(a) * (13 + t * 23), Math.sin(a) * (13 + t * 23));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 10 + t * 15, 0, Math.PI * 2);
    ctx.stroke();
  } else if (outfit === 'sailor') {
    ctx.strokeStyle = imp.accent || '#93c5fd';
    ctx.lineWidth = 3 * (1 - t * 0.5);
    for (let r = 0; r < 2; r++) {
      const rad = 8 + t * 23 + r * 7;
      ctx.beginPath();
      ctx.arc(0, 0, rad, -0.8, 0.8);
      ctx.stroke();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2 * (1 - t * 0.45);
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(i * 9, t * 7, 5 + t * 8, Math.PI, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#e63946';
    ctx.beginPath();
    ctx.arc(0, -t * 10, 4.2 * (1 - t * 0.4), 0, Math.PI * 2);
    ctx.fill();
  } else if (outfit === 'sport') {
    ctx.strokeStyle = imp.accent || '#a3e635';
    ctx.lineWidth = 3.2 * (1 - t * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 8 + t * 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2.2 * (1 - t * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 5 + t * 16, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6 + 0.3;
      ctx.strokeStyle = i % 2 === 0 ? (imp.accent || '#a3e635') : '#ffffff';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
      ctx.lineTo(Math.cos(a) * (16 + t * 18), Math.sin(a) * (16 + t * 18));
      ctx.stroke();
    }
  } else if (outfit === 'cow') {
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI * 0.95 + (Math.PI * 0.9 * i) / 5;
      const dist = 7 + t * 23;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = imp.stroke || '#1f1b20';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist, 5.8 * (1 - t * 0.42), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    drawHeart(0, -t * 14, 0.78 * (1 - t * 0.3), imp.accent || '#ec4899');
  } else if (outfit === 'graduate') {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6 + t * 0.6;
      const dist = 8 + t * 22;
      ctx.save();
      ctx.translate(Math.cos(a) * dist, Math.sin(a) * dist);
      ctx.rotate(a + t * 3.5);
      ctx.fillStyle = i % 2 === 0 ? (imp.accent || '#fbbf24') : '#fffbeb';
      ctx.strokeStyle = imp.stroke || '#1e1b24';
      ctx.lineWidth = 1;
      drawRoundedRect(-5.5, -2.8, 11, 5.6, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = imp.accent || '#fbbf24';
    ctx.lineWidth = 2.4 * (1 - t * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 10 + t * 19, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#ff85b3';
    ctx.lineWidth = 2.2 * (1 - t * 0.5);
    ctx.beginPath();
    ctx.arc(0, 0, 8 + t * 20, 0, Math.PI * 2);
    ctx.stroke();
    drawMiniBow(0, 0, 1.2 + t * 0.7, imp.color || '#ff2a55', imp.stroke || '#3b2430', imp.accent || '#ffe066');
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 2 * i) / 4 + t * 1.2;
      drawHeart(Math.cos(a) * (10 + t * 20), Math.sin(a) * (10 + t * 20), 0.55 * (1 - t * 0.4), '#fff5f9');
    }
  }

  ctx.restore();
}

function createBrickPattern() {
  if (!ctx) return null;
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 48;
  pCanvas.height = 24;
  const pCtx = pCanvas.getContext('2d');
  pCtx.fillStyle = '#8b1c4f';
  pCtx.fillRect(0, 0, 48, 24);

  const drawBrick = (x, y, w, h) => {
    const g = pCtx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#ff8cc0');
    g.addColorStop(0.55, '#e85898');
    g.addColorStop(1, '#b62d6d');
    pCtx.fillStyle = g;
    pCtx.fillRect(x + 1, y + 1, w - 2, h - 2);

    pCtx.fillStyle = 'rgba(255,245,250,0.52)';
    pCtx.fillRect(x + 2, y + 1.5, w - 4, 2.5);
    pCtx.fillStyle = 'rgba(55,8,30,0.28)';
    pCtx.fillRect(x + 1, y + h - 3, w - 2, 2.2);
  };
  drawBrick(0, 0, 24, 12);
  drawBrick(24, 0, 24, 12);
  drawBrick(-12, 12, 24, 12);
  drawBrick(12, 12, 24, 12);
  drawBrick(36, 12, 24, 12);

  pCtx.strokeStyle = 'rgba(58, 10, 34, 0.72)';
  pCtx.lineWidth = 1.4;
  pCtx.beginPath();
  pCtx.moveTo(0, 12); pCtx.lineTo(48, 12);
  pCtx.moveTo(24, 0); pCtx.lineTo(24, 12);
  pCtx.moveTo(12, 12); pCtx.lineTo(12, 24);
  pCtx.moveTo(36, 12); pCtx.lineTo(36, 24);
  pCtx.stroke();

  return ctx.createPattern(pCanvas, 'repeat');
}

function createGroundPattern() {
  if (!ctx) return null;
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 64;
  pCanvas.height = 64;
  const pCtx = pCanvas.getContext('2d');
  const bg = pCtx.createLinearGradient(0, 0, 0, 64);
  bg.addColorStop(0, '#cf76a3');
  bg.addColorStop(1, '#8c3d68');
  pCtx.fillStyle = bg;
  pCtx.fillRect(0, 0, 64, 64);

  const stones = [
    [10, 14, 7, 5, '#8f3f69'], [36, 22, 9, 6, '#eaa4c7'], [52, 46, 8, 5, '#783056'],
    [20, 48, 10, 6, '#e396bd'], [46, 10, 6, 4, '#8f3f69'], [8, 36, 6, 5, '#eaa4c7']
  ];
  for (const [x, y, rw, rh, col] of stones) {
    pCtx.fillStyle = col;
    pCtx.beginPath();
    pCtx.ellipse(x, y, rw, rh, 0.2, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.strokeStyle = 'rgba(255,255,255,0.16)';
    pCtx.lineWidth = 1;
    pCtx.stroke();
  }
  for (let i = 0; i < 70; i++) {
    const gx = (i * 29) % 64;
    const gy = (i * 43) % 64;
    pCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(25,6,18,0.18)';
    pCtx.fillRect(gx, gy, 2, 2);
  }
  return ctx.createPattern(pCanvas, 'repeat');
}

const brickPattern = createBrickPattern();
const groundPattern = createGroundPattern();

const stars = Array.from({ length: 72 }, (_, i) => ({
  x: (i * 97 + 31) % 960,
  y: (i * 53 + 17) % 300,
  r: 0.8 + (i % 3) * 0.9,
  phase: i * 1.15
}));

const ambientMotes = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 73 + 19) % 960,
  y: (i * 41 + 60) % 420,
  r: 1.4 + (i % 3) * 1.1,
  speedX: 8 + (i % 5) * 3.5,
  phase: i * 0.7
}));

const lavaBubbles = Array.from({ length: 20 }, (_, i) => ({
  baseX: 220 + i * 27,
  speed: 18 + (i % 4) * 7,
  phase: i * 0.75,
  radius: 3.5 + (i % 3) * 2.5
}));

// Física com Double Jump, Agachar/Rastejar (4 patas), Cordas controladas e Escadas seguras
const GRAVITY = 1550;
const FALL_MULT = 1.45;
const MAX_FALL = 900;
const STAND_H = 58;
const CROUCH_H = 34;

const player = {
  x: 120, y: 360, w: 42, h: STAND_H,
  vx: 0, vy: 0,
  maxSpeed: 340, crouchSpeed: 205, accel: 2400, decel: 2800, turnMult: 1.7,
  jumpForce: -530, doubleJumpForce: -485,
  coyoteTime: 0.12, coyoteCounter: 0,
  jumpBufferTime: 0.12, jumpBufferCounter: 0,
  jumpsLeft: 2, maxJumps: 2,
  crouching: false,
  onLadder: false,
  attachedRope: null,
  ropeCooldown: 0,
  onGround: false, wasGround: false,
  facing: 1, scaleX: 1, scaleY: 1,
  hp: 3, invulnTimer: 0,
  climbPhase: 0,
  crawlPhase: 0,
  crawlDustTimer: 0,
  ropeSwingAngle: 0,
  blinkTimer: 2.2,
  isBlinking: false,
  trailTimer: 0
};

const spawnAnim = {
  active: false,
  timer: 0,
  duration: 0.55
};

const jumpEffects = [];
const deathAnim = {
  active: false,
  timer: 0,
  duration: 1.05,
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  rot: 0,
  vRot: 0,
  alpha: 1,
  shownOverlay: false
};

const levels = [
  {
    name: 'Nível 1 — Colinas Doces',
    shortName: 'Fase 1',
    theme: 'day',
    spawn: { x: 120, y: 360 },
    goal: { x: 900, y: 380, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 960, h: 70, type: 'ground' },
      { x: 240, y: 365, w: 150, h: 24, type: 'brick' },
      { x: 470, y: 285, w: 160, h: 24, type: 'brick' },
      { x: 700, y: 350, w: 160, h: 24, type: 'brick' }
    ],
    ladders: [],
    ropes: [],
    lava: null,
    apples: [
      { x: 315, y: 325, collected: false },
      { x: 550, y: 245, collected: false },
      { x: 780, y: 310, collected: false }
    ],
    enemies: [
      { x: 520, y: 432, w: 38, h: 38, vx: 85, minX: 420, maxX: 680, alive: true, kind: 'goomba' },
      { x: 720, y: 306, w: 38, h: 44, vx: 65, minX: 705, maxX: 822, alive: true, kind: 'koopa' },
      { x: 390, y: 210, w: 40, h: 40, baseY: 210, vx: 55, minX: 250, maxX: 620, alive: true, kind: 'jelly', phase: 0.4 }
    ]
  },
  {
    name: 'Nível 2 — Pontes Móveis',
    shortName: 'Fase 2',
    theme: 'sunset',
    spawn: { x: 80, y: 360 },
    goal: { x: 905, y: 215, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 960, h: 70, type: 'ground' },
      { x: 210, y: 370, w: 130, h: 24, type: 'moving', vx: 70, minX: 180, maxX: 370 },
      { x: 480, y: 310, w: 140, h: 24, type: 'brick' },
      { x: 760, y: 305, w: 185, h: 24, type: 'brick' }
    ],
    ladders: [],
    ropes: [],
    lava: null,
    apples: [
      { x: 275, y: 330, collected: false },
      { x: 550, y: 270, collected: false },
      { x: 820, y: 265, collected: false }
    ],
    enemies: [
      { x: 480, y: 426, w: 38, h: 44, vx: 110, minX: 320, maxX: 740, alive: true, kind: 'koopa' },
      { x: 510, y: 272, w: 38, h: 38, vx: 75, minX: 485, maxX: 582, alive: true, kind: 'crab' },
      { x: 640, y: 235, w: 40, h: 40, baseY: 235, vx: 65, minX: 480, maxX: 790, alive: true, kind: 'jelly', phase: 1.7 }
    ]
  },
  {
    name: 'Nível 3 — Final da Confeitaria',
    shortName: 'Fase 3',
    theme: 'night',
    spawn: { x: 70, y: 360 },
    goal: { x: 900, y: 160, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 960, h: 70, type: 'ground' },
      { x: 220, y: 380, w: 120, h: 24, type: 'moving', vx: 95, minX: 190, maxX: 380 },
      { x: 450, y: 315, w: 120, h: 24, type: 'moving', vx: -85, minX: 420, maxX: 610 },
      { x: 740, y: 250, w: 205, h: 24, type: 'brick' }
    ],
    ladders: [],
    ropes: [],
    lava: null,
    apples: [
      { x: 280, y: 340, collected: false },
      { x: 510, y: 275, collected: false },
      { x: 840, y: 210, collected: false }
    ],
    enemies: [
      { x: 460, y: 432, w: 38, h: 38, vx: 135, minX: 250, maxX: 820, alive: true, kind: 'goomba' },
      { x: 760, y: 210, w: 40, h: 40, vx: 80, minX: 745, maxX: 862, alive: true, kind: 'beetle' },
      { x: 390, y: 225, w: 40, h: 40, baseY: 225, vx: 85, minX: 230, maxX: 680, alive: true, kind: 'jelly', phase: 2.9 }
    ]
  },
  {
    name: 'Nível 4 — Túneis & Escadas',
    shortName: 'Fase 4',
    theme: 'sunset',
    spawn: { x: 60, y: 390 },
    goal: { x: 900, y: 140, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 960, h: 70, type: 'ground' },
      { x: 180, y: 398, w: 170, h: 22, type: 'brick' },
      { x: 350, y: 320, w: 220, h: 22, type: 'brick' },
      { x: 640, y: 230, w: 310, h: 22, type: 'brick' }
    ],
    ladders: [
      { x: 530, y: 320, w: 42, h: 150 },
      { x: 675, y: 230, w: 42, h: 240 }
    ],
    ropes: [],
    lava: null,
    apples: [
      { x: 265, y: 436, collected: false },
      { x: 551, y: 282, collected: false },
      { x: 810, y: 192, collected: false }
    ],
    enemies: [
      { x: 375, y: 280, w: 40, h: 40, vx: 80, minX: 355, maxX: 485, alive: true, kind: 'beetle' },
      { x: 740, y: 430, w: 38, h: 40, vx: 115, minX: 600, maxX: 890, alive: true, kind: 'crab' },
      { x: 590, y: 165, w: 40, h: 40, baseY: 165, vx: 70, minX: 420, maxX: 780, alive: true, kind: 'jelly', phase: 0.9 }
    ]
  },
  {
    name: 'Nível 5 — Travessia nas Cordas',
    shortName: 'Fase 5',
    theme: 'night',
    spawn: { x: 60, y: 390 },
    goal: { x: 905, y: 180, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 210, h: 70, type: 'ground' },
      { x: 760, y: 470, w: 200, h: 70, type: 'ground' },
      { x: 765, y: 270, w: 185, h: 22, type: 'brick' }
    ],
    ladders: [
      { x: 825, y: 270, w: 42, h: 200 }
    ],
    ropes: [
      { anchorX: 295, anchorY: 16, length: 275, segments: 10, initialLean: 16, maxAngle: 0.78 },
      { anchorX: 625, anchorY: 16, length: 290, segments: 11, initialLean: -16, maxAngle: 0.78 }
    ],
    lava: { x: 206, y: 488, w: 558, h: 52 },
    apples: [
      { x: 295, y: 320, collected: false },
      { x: 625, y: 335, collected: false },
      { x: 855, y: 232, collected: false }
    ],
    enemies: [
      { x: 860, y: 226, w: 38, h: 44, vx: 70, minX: 775, maxX: 905, alive: true, kind: 'koopa' },
      { x: 460, y: 255, w: 40, h: 40, baseY: 255, vx: 92, minX: 260, maxX: 690, alive: true, kind: 'jelly', phase: 2.1 }
    ]
  },
  {
    name: 'Nível 6 — Túnel Baixo (Agachar)',
    shortName: 'Fase 6',
    theme: 'day',
    spawn: { x: 60, y: 390 },
    goal: { x: 900, y: 380, w: 36, h: 90 },
    platforms: [
      { x: 0, y: 470, w: 960, h: 70, type: 'ground' },
      { x: 240, y: 350, w: 430, h: 76, type: 'brick', solid: true }
    ],
    ladders: [],
    ropes: [],
    lava: null,
    apples: [
      { x: 165, y: 420, collected: false },
      { x: 455, y: 448, collected: false },
      { x: 785, y: 420, collected: false }
    ],
    enemies: [
      { x: 740, y: 430, w: 38, h: 40, vx: 95, minX: 690, maxX: 865, alive: true, kind: 'crab' },
      { x: 430, y: 270, w: 40, h: 40, baseY: 270, vx: 75, minX: 255, maxX: 635, alive: true, kind: 'jelly', phase: 1.2 }
    ]
  }
];

let levelIndex = 0;
let platforms = [];
let ladders = [];
let ropes = [];
let lava = null;
let apples = [];
let enemies = [];
let goal = { ...levels[0].goal };
const particles = [];
let score = 0;
let shakeTime = 0;
let shakeMagnitude = 0;
let gameState = 'lobby';

function createRopeChain(cfg) {
  const segCount = cfg.segments || 10;
  const segLen = cfg.length / segCount;
  const nodes = [];
  for (let i = 0; i <= segCount; i++) {
    const t = i / segCount;
    const x = cfg.anchorX + t * (cfg.initialLean || 0);
    const y = cfg.anchorY + t * cfg.length;
    nodes.push({ x, y, oldX: x, oldY: y });
  }
  return {
    anchorX: cfg.anchorX,
    anchorY: cfg.anchorY,
    length: cfg.length,
    maxAngle: cfg.maxAngle || 0.78,
    segLen,
    nodes
  };
}

function getRopeTip(rope) {
  return rope.nodes[rope.nodes.length - 1];
}

function triggerShake(mag = 6, duration = 0.16) {
  shakeMagnitude = Math.max(shakeMagnitude, mag);
  shakeTime = Math.max(shakeTime, duration);
}

function spawnJumpEffect(x, y, isDouble = false) {
  jumpEffects.push({
    x,
    y,
    life: isDouble ? 0.36 : 0.28,
    maxLife: isDouble ? 0.36 : 0.28,
    radius: isDouble ? 8 : 5,
    isDouble
  });
  spawnBurst(
    x,
    y,
    isDouble ? ['#ffffff', '#ffd6e8', '#ffe066'] : ['#ffffff', '#e8f7ff'],
    isDouble ? 10 : 6
  );
}

function startSpawnAnimation() {
  spawnAnim.active = true;
  spawnAnim.timer = 0;
  const cx = player.x + player.w / 2;
  const bottom = player.y + player.h;
  jumpEffects.push({
    x: cx,
    y: bottom,
    life: 0.45,
    maxLife: 0.45,
    radius: 6,
    isDouble: true
  });
  spawnBurst(cx, bottom - 18, ['#ffe066', '#ff85b3', '#ffffff'], 16);
  playTone(520, 0.11, 'sine', 0.05);
  setTimeout(() => playTone(780, 0.14, 'triangle', 0.05), 85);
}

function startDeathAnimation(fromX) {
  if (deathAnim.active) return;
  const dir = player.x + player.w / 2 < fromX ? -1 : 1;
  deathAnim.active = true;
  deathAnim.timer = 0;
  deathAnim.x = player.x + player.w / 2;
  deathAnim.y = player.y + player.h / 2;
  deathAnim.vx = dir * 180;
  deathAnim.vy = -490;
  deathAnim.rot = 0;
  deathAnim.vRot = dir * 9.5;
  deathAnim.alpha = 1;
  deathAnim.shownOverlay = false;
  triggerShake(12, 0.32);
  spawnBurst(deathAnim.x, deathAnim.y, ['#ff4fd8', '#ffe066', '#ffffff'], 22);
  playTone(220, 0.16, 'sawtooth', 0.08);
  setTimeout(() => playTone(125, 0.34, 'triangle', 0.08), 110);
}

function refreshLobbyUI() {
  ensureLobbyDecorations();
  const homePlayBtn = lobbyEl ? lobbyEl.querySelector('#hk-lobby-home .hk-main-btn') : null;
  if (homePlayBtn) {
    homePlayBtn.textContent = `Jogar (${levels[levelIndex].shortName})`;
  }
  if (levelButtonsEl) {
    levelButtonsEl.querySelectorAll('button').forEach((btn, i) => {
      btn.classList.toggle('active', i === levelIndex);
    });
  }
  if (skinButtonsEl) {
    skinButtonsEl.querySelectorAll('button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.skinId === currentSkin.id);
    });
  }
}

function openLobby() {
  activeLobbyView = 'home';
  gameState = 'lobby';
  hoveredGameOverAction = null;
  if (canvas) canvas.style.cursor = 'default';
  if (lobbyEl) lobbyEl.classList.remove('hidden');
  refreshLobbyUI();
}

function closeLobbyAndPlay() {
  activeLobbyView = 'home';
  if (lobbyEl) lobbyEl.classList.add('hidden');
  ensureLobbyDecorations();
  if (gameState === 'gameover' || gameState === 'exited' || deathAnim.active) {
    deathAnim.active = false;
    deathAnim.shownOverlay = false;
    loadLevel(levelIndex, false, true);
    return;
  }
  gameState = 'playing';
  startSpawnAnimation();
}

function toggleLobby() {
  if (gameState === 'lobby') closeLobbyAndPlay();
  else openLobby();
}

function loadLevel(idx, keepHp = false, autoStart = true) {
  levelIndex = idx;
  const lvl = levels[levelIndex];
  platforms = lvl.platforms.map((p) => ({ ...p, prevX: p.x, dx: 0 }));
  ladders = lvl.ladders.map((l) => ({ ...l }));
  ropes = lvl.ropes.map((r) => createRopeChain(r));
  lava = lvl.lava ? { ...lvl.lava } : null;
  apples = lvl.apples.map((a) => ({ ...a }));
  enemies = lvl.enemies.map((e) => ({ ...e }));
  goal = { ...lvl.goal };

  player.x = lvl.spawn.x;
  player.y = lvl.spawn.y;
  player.vx = 0;
  player.vy = 0;
  player.h = STAND_H;
  player.crouching = false;
  player.onLadder = false;
  player.attachedRope = null;
  player.ropeCooldown = 0;
  player.jumpsLeft = player.maxJumps;
  player.scaleX = 1;
  player.scaleY = 1;
  player.climbPhase = 0;
  player.crawlPhase = 0;
  player.crawlDustTimer = 0;
  player.ropeSwingAngle = 0;
  deathAnim.active = false;
  deathAnim.timer = 0;
  deathAnim.alpha = 1;
  deathAnim.shownOverlay = false;
  hoveredGameOverAction = null;

  if (!keepHp) {
    player.hp = 3;
    player.invulnTimer = 0;
  }
  particles.length = 0;
  jumpEffects.length = 0;
  projectiles.length = 0;
  projectileImpacts.length = 0;
  shootCooldown = 0;
  shootAnim.active = false;
  shootAnim.timer = 0;
  shootAnim.recoil = 0;
  refreshLobbyUI();
  if (autoStart) {
    activeLobbyView = 'home';
    if (lobbyEl) lobbyEl.classList.add('hidden');
    ensureLobbyDecorations();
    gameState = 'playing';
    startSpawnAnimation();
  } else {
    spawnAnim.active = false;
    spawnAnim.timer = 0;
  }
}

function resetCurrentLevel() {
  resetCurrentLevelSafe();
}

function initLobbyControls() {
  ensureLobbyDecorations();
  if (levelButtonsEl && levelButtonsEl.childElementCount === 0) {
    const levelCharms = ['🎀', '🍎', '💖', '★', '✦', '✿'];
    levels.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-level';
      btn.textContent = `${levelCharms[idx % levelCharms.length]} ${lvl.shortName}`;
      btn.addEventListener('click', () => {
        score = 0;
        loadLevel(idx, false, true);
      });
      levelButtonsEl.appendChild(btn);
    });
  }

  if (skinButtonsEl && skinButtonsEl.childElementCount === 0) {
    skins.forEach((skin) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-skin';
      btn.dataset.skinId = skin.id;
      btn.setAttribute('aria-label', skin.name);
      btn.title = skin.name;
      btn.innerHTML = buildSkinHeadSVG(skin);
      btn.addEventListener('click', () => {
        currentSkin = skin;
        refreshLobbyUI();
      });
      skinButtonsEl.appendChild(btn);
    });
  }

  if (btnMenu && !btnMenu.dataset.bound) {
    btnMenu.dataset.bound = '1';
    btnMenu.addEventListener('click', toggleLobby);
  }

  if (btnPlayCurrent && !btnPlayCurrent.dataset.bound) {
    btnPlayCurrent.dataset.bound = '1';
    btnPlayCurrent.addEventListener('click', () => {
      if (player.hp <= 0 || deathAnim.active || gameState === 'exited') loadLevel(levelIndex, false, true);
      else closeLobbyAndPlay();
    });
  }
}

initLobbyControls();
loadLevel(0, false, false);
openLobby();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initLobbyControls();
    refreshLobbyUI();
  });
}

function spawnBurst(x, y, colors = ['#ff3b5c', '#ffe066'], count = 12) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 70 + Math.random() * 120;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      life: 0.45,
      color: colors[i % colors.length]
    });
  }
}

function updateProjectiles(dt) {
  for (let i = projectileImpacts.length - 1; i >= 0; i--) {
    projectileImpacts[i].life -= dt;
    if (projectileImpacts[i].life <= 0) {
      projectileImpacts.splice(i, 1);
    }
  }

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const proj = projectiles[i];
    proj.life -= dt;
    proj.spin += dt * 16;
    proj.x += proj.vx * dt;

    proj.trailTimer -= dt;
    if (proj.trailTimer <= 0) {
      proj.trailTimer = 0.03;
      const trailColor =
        proj.kind === 'web' ? (proj.outfit === 'ghost_spider' ? '#38bdf8' : '#f8fafc') :
        proj.kind === 'spell' ? (proj.accent || '#facc15') :
        proj.kind === 'wand' ? '#fde047' :
        proj.kind === 'anchor' ? '#93c5fd' :
        Math.random() < 0.6 ? proj.accent : '#ffffff';
      particles.push({
        x: proj.x - proj.dir * 10,
        y: proj.y + (Math.random() - 0.5) * 8,
        vx: -proj.dir * 35,
        vy: (Math.random() - 0.5) * 28,
        life: 0.22,
        color: trailColor
      });
    }

    let hitEnemy = false;
    for (const e of enemies) {
      if (!e.alive) continue;
      if (proj.x + 14 > e.x && proj.x - 14 < e.x + e.w && proj.y + 12 > e.y && proj.y - 12 < e.y + e.h) {
        e.alive = false;
        hitEnemy = true;
        score += e.kind === 'beetle' ? 3 : 2;
        triggerShake(5, 0.12);
        spawnProjectileImpact(proj, true);
        spawnBurst(e.x + e.w / 2, e.y + e.h / 2, ['#ff85b3', '#ffe066', '#ffffff'], 15);
        playTone(460, 0.12, 'triangle', 0.06);
        break;
      }
    }

    let hitPlatform = false;
    if (!hitEnemy) {
      for (const p of platforms) {
        if (proj.x + 8 > p.x && proj.x - 8 < p.x + p.w && proj.y + 8 > p.y && proj.y - 8 < p.y + p.h) {
          hitPlatform = true;
          spawnProjectileImpact(proj, false);
          spawnBurst(proj.x, proj.y, ['#ff85b3', '#ffffff'], 7);
          break;
        }
      }
    }

    const outOfBounds = proj.x < -30 || proj.x > canvas.width + 30 || proj.life <= 0;
    if (hitEnemy || hitPlatform || outOfBounds) {
      projectiles.splice(i, 1);
    }
  }
}

function damagePlayer(fromX) {
  if (player.invulnTimer > 0 || gameState !== 'playing' || deathAnim.active) return;
  player.hp -= 1;
  player.invulnTimer = 1.2;
  player.attachedRope = null;
  player.onLadder = false;
  const dir = player.x + player.w / 2 < fromX ? -1 : 1;
  player.vx = dir * 320;
  player.vy = -310;
  player.onGround = false;
  triggerShake(9, 0.22);
  spawnBurst(player.x + player.w / 2, player.y + player.h / 2, ['#ff4fd8', '#ffffff'], 16);
  playTone(170, 0.22, 'sawtooth', 0.08);
  if (player.hp <= 0) {
    startDeathAnimation(fromX);
  }
}

function hasCeilingAbove(newHeight) {
  const bottom = player.y + player.h;
  const top = bottom - newHeight;
  for (const p of platforms) {
    if (player.x < p.x + p.w && player.x + player.w > p.x && top < p.y + p.h && bottom > p.y) {
      return true;
    }
  }
  return false;
}

function collectNearbyApples() {
  const px = player.x + player.w / 2;
  const py = player.y + player.h / 2;
  const ropeTip = player.attachedRope ? getRopeTip(player.attachedRope) : null;

  for (const a of apples) {
    if (a.collected) continue;
    const distPlayer = Math.hypot(px - a.x, py - a.y);
    const distRope = ropeTip ? Math.hypot(ropeTip.x - a.x, ropeTip.y - a.y) : Infinity;
    if (distPlayer < 36 || distRope < 42) {
      a.collected = true;
      score += 1;
      spawnBurst(a.x, a.y);
      playTone(740, 0.12, 'sine', 0.07);
    }
  }
}

function updateEnemiesAndWorld(dt) {
  for (const p of platforms) {
    p.prevX = p.x;
    if (p.type === 'moving') {
      p.x += p.vx * dt;
      if (p.x <= p.minX) { p.x = p.minX; p.vx = Math.abs(p.vx); }
      else if (p.x + p.w >= p.maxX) { p.x = p.maxX - p.w; p.vx = -Math.abs(p.vx); }
    }
    p.dx = p.x - p.prevX;
  }

  for (const e of enemies) {
    if (!e.alive) continue;
    e.x += e.vx * dt;
    if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
    else if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -Math.abs(e.vx); }

    if (e.kind === 'jelly') {
      const base = e.baseY ?? e.y;
      e.y = base + Math.sin(timeElapsed * 3.1 + (e.phase || 0)) * 16;
    }

    const overlapsX = player.x < e.x + e.w && player.x + player.w > e.x;
    const overlapsY = player.y < e.y + e.h && player.y + player.h > e.y;
    if (overlapsX && overlapsY && !deathAnim.active) {
      const stomping = !player.attachedRope && player.vy > 0 && (player.y + player.h - player.vy * dt) <= e.y + 16;
      if (stomping) {
        e.alive = false;
        score += e.kind === 'beetle' ? 3 : 2;
        player.vy = -440;
        player.jumpsLeft = Math.max(1, player.jumpsLeft);
        player.scaleX = 1.25;
        player.scaleY = 0.78;
        triggerShake(6, 0.14);
        const burstColors =
          e.kind === 'koopa' ? ['#2ecc71', '#ffe066'] :
          e.kind === 'beetle' ? ['#ff5c9f', '#ffd166'] :
          e.kind === 'jelly' ? ['#b565ff', '#ff8ce6'] :
          ['#ff7b54', '#ffe066'];
        spawnBurst(e.x + e.w / 2, e.y + e.h / 2, burstColors, 14);
        playTone(340, 0.14, 'square', 0.05);
      } else {
        damagePlayer(e.x + e.w / 2);
      }
    }
  }

  collectNearbyApples();

  if (!deathAnim.active) {
    const collectedApples = apples.filter((a) => a.collected).length;
    if (collectedApples === apples.length) {
      const hitGoal = player.x < goal.x + goal.w && player.x + player.w > goal.x &&
                      player.y < goal.y + goal.h && player.y + player.h > goal.y;
      if (hitGoal) {
        score += 5;
        playTone(880, 0.25, 'triangle', 0.08);
        if (levelIndex + 1 < levels.length) loadLevel(levelIndex + 1, true, true);
        else gameState = 'victory';
      }
    }
  }
}

function updateRopes(dt, inputX) {
  const clampedDt = Math.min(dt, 0.025);
  for (const r of ropes) {
    const isHeld = player.attachedRope === r;
    const nodes = r.nodes;
    const damping = isHeld ? 0.95 : 0.98;

    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const t = i / (nodes.length - 1);
      const vx = (n.x - n.oldX) * damping;
      const vy = (n.y - n.oldY) * damping;
      n.oldX = n.x;
      n.oldY = n.y;

      const wind = Math.sin(timeElapsed * 1.6 + r.anchorX * 0.02 + t * 1.8) * (isHeld ? 10 : 18) * t;
      const playerForce = isHeld ? inputX * 215 * t : 0;

      const dxFromAnchor = n.x - r.anchorX;
      const dyFromAnchor = Math.max(24, n.y - r.anchorY);
      const angle = Math.atan2(dxFromAnchor, dyFromAnchor);
      let softReturn = 0;
      if (Math.abs(angle) > r.maxAngle) {
        const excess = angle - Math.sign(angle) * r.maxAngle;
        softReturn = -excess * (isHeld ? 1050 : 880) * t;
      }

      const accelScale = isHeld ? 8.2 : 13;
      n.x += vx + (wind + playerForce + softReturn) * clampedDt * clampedDt * accelScale;
      n.y += vy + 980 * clampedDt * clampedDt;
    }

    for (let iter = 0; iter < 7; iter++) {
      nodes[0].x = r.anchorX;
      nodes[0].y = r.anchorY;

      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const diff = (dist - r.segLen) / dist;

        if (i === 0) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else {
          a.x += dx * diff * 0.5;
          a.y += dy * diff * 0.5;
          b.x -= dx * diff * 0.5;
          b.y -= dy * diff * 0.5;
        }
      }
    }
  }
}

function updateIdleBlink(dt) {
  player.blinkTimer -= dt;
  if (player.blinkTimer <= 0) {
    if (!player.isBlinking) {
      player.isBlinking = true;
      player.blinkTimer = 0.13;
    } else {
      player.isBlinking = false;
      player.blinkTimer = 2.1 + Math.random() * 2.4;
    }
  }
}

function updateIdleSpecialAnimation(dt) {
  const isStandingStill =
    gameState === 'playing' &&
    !deathAnim.active &&
    !spawnAnim.active &&
    !shootAnim.active &&
    player.onGround &&
    !player.crouching &&
    !player.onLadder &&
    !player.attachedRope &&
    Math.abs(player.vx) <= 10;

  if (!isStandingStill) {
    idleAnim.time = 0;
    idleAnim.active = false;
    idleAnim.timer = 0;
    idleAnim.heartTimer = 0;
    return;
  }

  idleAnim.time += dt;
  if (!idleAnim.active && idleAnim.time >= idleAnim.triggerDelay) {
    idleAnim.active = true;
    idleAnim.timer = 0;
    idleAnim.heartTimer = 0;
    const o = currentSkin.outfit;
    if (o === 'witch') {
      playTone(466, 0.09, 'sawtooth', 0.025);
      setTimeout(() => playTone(698, 0.09, 'triangle', 0.025), 80);
      setTimeout(() => playTone(1046, 0.14, 'sine', 0.03), 160);
    } else if (o === 'royal') {
      playTone(784, 0.08, 'triangle', 0.03);
      setTimeout(() => playTone(987, 0.08, 'triangle', 0.03), 85);
      setTimeout(() => playTone(1174, 0.16, 'sine', 0.03), 170);
    } else if (o === 'sailor') {
      playTone(523, 0.14, 'sine', 0.03);
      setTimeout(() => playTone(659, 0.18, 'triangle', 0.025), 130);
    } else if (o === 'sport') {
      playTone(740, 0.05, 'square', 0.02);
      setTimeout(() => playTone(880, 0.05, 'square', 0.02), 75);
      setTimeout(() => playTone(1046, 0.08, 'square', 0.02), 150);
    } else if (o === 'cow') {
      playTone(293, 0.22, 'triangle', 0.03);
      setTimeout(() => playTone(261, 0.18, 'sine', 0.025), 190);
    } else if (o === 'ghost_spider') {
      playTone(920, 0.12, 'sine', 0.022);
      setTimeout(() => playTone(640, 0.16, 'sine', 0.022), 120);
    } else if (o === 'spider') {
      playTone(390, 0.06, 'sawtooth', 0.02);
      setTimeout(() => playTone(520, 0.06, 'sawtooth', 0.02), 65);
      setTimeout(() => playTone(390, 0.06, 'sawtooth', 0.02), 130);
    } else if (o === 'graduate') {
      playTone(587, 0.09, 'triangle', 0.03);
      setTimeout(() => playTone(784, 0.09, 'triangle', 0.03), 90);
      setTimeout(() => playTone(1174, 0.2, 'sine', 0.032), 180);
    } else {
      playTone(660, 0.08, 'sine', 0.03);
      setTimeout(() => playTone(880, 0.1, 'triangle', 0.03), 90);
    }
  }

  if (idleAnim.active) {
    idleAnim.timer += dt;
    idleAnim.heartTimer -= dt;
    if (idleAnim.heartTimer <= 0 && idleAnim.timer < idleAnim.duration - 0.3) {
      idleAnim.heartTimer = 0.28;
      const o = currentSkin.outfit;
      const palette =
        o === 'witch' ? ['#f0abfc', '#facc15'] :
        o === 'royal' ? ['#fde047', '#ff85b3'] :
        o === 'sailor' ? ['#93c5fd', '#ffffff'] :
        o === 'sport' ? ['#a3e635', '#38bdf8'] :
        o === 'cow' ? ['#ffffff', '#f9a8d4'] :
        o === 'ghost_spider' ? ['#38bdf8', '#f472b6'] :
        o === 'spider' ? ['#fb7185', '#e2e8f0'] :
        o === 'graduate' ? ['#fbbf24', '#fffbeb'] :
        ['#ff85b3', '#ffe066'];
      particles.push({
        x: player.x + player.w / 2 + (Math.random() - 0.5) * 26,
        y: player.y + 4,
        vx: (Math.random() - 0.5) * 28,
        vy: -55 - Math.random() * 35,
        life: 0.42,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
    if (idleAnim.timer >= idleAnim.duration) {
      idleAnim.active = false;
      idleAnim.timer = 0;
      idleAnim.time = 0;
    }
  }
}

function updateSpawnAnimation(dt) {
  if (!spawnAnim.active) return;
  spawnAnim.timer += dt;
  if (Math.random() < 0.35) {
    particles.push({
      x: player.x + player.w / 2 + (Math.random() - 0.5) * 34,
      y: player.y + player.h - Math.random() * 20,
      vx: (Math.random() - 0.5) * 70,
      vy: -55 - Math.random() * 90,
      life: 0.35,
      color: Math.random() < 0.5 ? '#ffe066' : '#ffffff'
    });
  }
  if (spawnAnim.timer >= spawnAnim.duration) {
    spawnAnim.active = false;
    spawnAnim.timer = spawnAnim.duration;
  }
}

function updateDeathAnimation(dt) {
  deathAnim.timer += dt;
  deathAnim.vy += 1250 * dt;
  deathAnim.x += deathAnim.vx * dt;
  deathAnim.y += deathAnim.vy * dt;
  deathAnim.rot += deathAnim.vRot * dt;

  if (deathAnim.timer > 0.35) {
    deathAnim.alpha = Math.max(0, 1 - (deathAnim.timer - 0.35) / 0.65);
  }
  if (Math.random() < 0.45) {
    particles.push({
      x: deathAnim.x + (Math.random() - 0.5) * 24,
      y: deathAnim.y + (Math.random() - 0.5) * 24,
      vx: (Math.random() - 0.5) * 140,
      vy: -60 - Math.random() * 110,
      life: 0.4,
      color: Math.random() < 0.5 ? '#ffe066' : '#ff66c4'
    });
  }
  if (deathAnim.timer >= deathAnim.duration && !deathAnim.shownOverlay) {
    deathAnim.shownOverlay = true;
    gameState = 'gameover';
  }
}

function update(dt) {
  timeElapsed += dt;
  updateIdleBlink(dt);
  updateIdleSpecialAnimation(dt);
  updateSpawnAnimation(dt);

  if (shootCooldown > 0) shootCooldown = Math.max(0, shootCooldown - dt);
  if (shootAnim.active) {
    shootAnim.timer += dt;
    const p = Math.min(1, shootAnim.timer / shootAnim.duration);
    shootAnim.recoil = Math.sin(p * Math.PI);
    if (shootAnim.timer >= shootAnim.duration) {
      shootAnim.active = false;
      shootAnim.timer = 0;
      shootAnim.recoil = 0;
    }
  }

  if (shakeTime > 0) {
    shakeTime -= dt;
    if (shakeTime <= 0) shakeMagnitude = 0;
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life -= dt;
    pt.vy += 420 * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    if (pt.life <= 0) particles.splice(i, 1);
  }

  for (let i = jumpEffects.length - 1; i >= 0; i--) {
    const fx = jumpEffects[i];
    fx.life -= dt;
    fx.radius += (fx.isDouble ? 95 : 75) * dt;
    if (fx.life <= 0) jumpEffects.splice(i, 1);
  }

  if (gameState === 'playing' && !deathAnim.active) {
    updateProjectiles(dt);
  }

  const left = keys['ArrowLeft'] || keys['KeyA'];
  const right = keys['ArrowRight'] || keys['KeyD'];
  const up = keys['ArrowUp'] || keys['KeyW'];
  const down = keys['ArrowDown'] || keys['KeyS'];
  const inputX = (right ? 1 : 0) - (left ? 1 : 0);

  updateRopes(dt, gameState === 'playing' && !deathAnim.active ? inputX : 0);

  if (deathAnim.active) {
    updateDeathAnimation(dt);
    return;
  }

  if (gameState !== 'playing') return;
  if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
  if (player.ropeCooldown > 0) player.ropeCooldown = Math.max(0, player.ropeCooldown - dt);

  const ceilingBlocked = hasCeilingAbove(STAND_H);
  const wantsCrouch = (down || ceilingBlocked) && player.onGround && !player.onLadder && !player.attachedRope;
  if (wantsCrouch) {
    if (!player.crouching) {
      const diffH = STAND_H - CROUCH_H;
      player.y += diffH;
      player.h = CROUCH_H;
      player.crouching = true;
    }
  } else if (player.crouching && !ceilingBlocked) {
    const diffH = STAND_H - CROUCH_H;
    player.y -= diffH;
    player.h = STAND_H;
    player.crouching = false;
  }

  if (player.crouching && player.onGround && Math.abs(player.vx) > 20) {
    player.crawlPhase += dt * 15;
    player.crawlDustTimer -= dt;
    if (player.crawlDustTimer <= 0) {
      player.crawlDustTimer = 0.085;
      particles.push({
        x: player.x + player.w / 2 - player.facing * 18,
        y: player.y + player.h - 2,
        vx: -player.facing * (35 + Math.random() * 45),
        vy: -18 - Math.random() * 25,
        life: 0.28,
        color: '#ffe6f2'
      });
    }
  }

  if (!player.attachedRope && player.ropeCooldown <= 0 && !player.onGround) {
    for (const r of ropes) {
      const tip = getRopeTip(r);
      const px = player.x + player.w / 2;
      const py = player.y + player.h * 0.45;
      if (Math.hypot(px - tip.x, py - tip.y) < 38) {
        player.attachedRope = r;
        player.onLadder = false;
        player.jumpsLeft = player.maxJumps;
        for (const n of r.nodes) {
          n.oldX = n.x - (n.x - n.oldX) * 0.45;
        }
        spawnBurst(tip.x, tip.y, ['#ffe066', '#ff85b3'], 8);
        playTone(440, 0.08, 'sine', 0.05);
        break;
      }
    }
  }

  if (player.attachedRope) {
    const r = player.attachedRope;
    const tip = getRopeTip(r);
    player.x = tip.x - player.w / 2;
    player.y = tip.y - player.h * 0.35;
    player.vx = (tip.x - tip.oldX) * 6;
    player.vy = 0;
    const dx = tip.x - r.anchorX;
    const dy = Math.max(20, tip.y - r.anchorY);
    player.ropeSwingAngle = Math.max(-0.45, Math.min(0.45, Math.atan2(dx, dy) * 0.72));
    if (inputX !== 0) player.facing = inputX;

    updateEnemiesAndWorld(dt);

    if (jumpJustPressed) {
      jumpJustPressed = false;
      const swingDir = Math.sign(tip.x - r.anchorX || inputX || player.facing);
      player.attachedRope = null;
      player.ropeCooldown = 0.48;
      player.ropeSwingAngle = 0;
      player.vx = Math.max(-255, Math.min(255, swingDir * 165 + inputX * 70));
      player.vy = player.jumpForce * 0.9;
      player.jumpsLeft = player.maxJumps - 1;
      spawnJumpEffect(player.x + player.w / 2, player.y + player.h, false);
      playTone(580, 0.12, 'triangle', 0.07);
    }
    player.scaleX += (1 - player.scaleX) * Math.min(1, dt * 16);
    player.scaleY += (1 - player.scaleY) * Math.min(1, dt * 16);
    return;
  }
  player.ropeSwingAngle += (0 - player.ropeSwingAngle) * Math.min(1, dt * 14);

  let touchingLadder = null;
  for (const l of ladders) {
    if (
      player.x + player.w > l.x + 4 &&
      player.x < l.x + l.w - 4 &&
      player.y + player.h > l.y &&
      player.y < l.y + l.h
    ) {
      touchingLadder = l;
      break;
    }
  }
  if (touchingLadder && (up || down)) {
    player.onLadder = true;
    player.jumpsLeft = player.maxJumps;
  } else if (!touchingLadder) {
    player.onLadder = false;
  }

  if (player.onLadder) {
    const prevBottom = player.y + player.h;
    player.vx = inputX * 170;
    const climbDir = (down ? 1 : 0) - (up ? 1 : 0);
    player.vy = climbDir * 190;
    if (Math.abs(player.vy) > 5 || Math.abs(player.vx) > 5) {
      player.climbPhase += dt * 13;
    }
    player.x += player.vx * dt;
    player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));
    player.y += player.vy * dt;
    player.onGround = false;

    if (player.vy >= 0) {
      for (const p of platforms) {
        if (player.x + player.w > p.x && player.x < p.x + p.w) {
          const newBottom = player.y + player.h;
          if (prevBottom <= p.y + 8 && newBottom >= p.y) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.onGround = true;
            player.onLadder = false;
            break;
          }
        }
      }
    }

    if (player.onLadder && jumpJustPressed) {
      jumpJustPressed = false;
      player.onLadder = false;
      player.vy = player.jumpForce * 0.94;
      player.jumpsLeft = player.maxJumps - 1;
      spawnJumpEffect(player.x + player.w / 2, player.y + player.h, false);
      playTone(540, 0.11, 'triangle', 0.06);
    }
  } else {
    if (inputX !== 0 && inputX !== player.facing) {
      player.facing = inputX;
      player.scaleX = 1.16;
      player.scaleY = 0.86;
    }

    const moveCap = player.crouching ? player.crouchSpeed : player.maxSpeed;
    const targetSpeed = inputX * moveCap;
    let rate = player.decel;
    if (inputX !== 0) {
      const turning = Math.sign(targetSpeed) !== Math.sign(player.vx) && Math.abs(player.vx) > 20;
      rate = turning ? player.accel * player.turnMult : player.accel;
    }
    const diff = targetSpeed - player.vx;
    const step = rate * dt;
    player.vx = Math.abs(diff) <= step ? targetSpeed : player.vx + Math.sign(diff) * step;

    if (player.onGround) {
      player.coyoteCounter = player.coyoteTime;
      player.jumpsLeft = player.maxJumps;
      if (!player.wasGround && player.vy >= 0) {
        player.scaleX = 1.24;
        player.scaleY = 0.78;
        spawnBurst(player.x + player.w / 2, player.y + player.h, ['#ffffff', '#ffd6e8'], 5);
      }
    } else {
      player.coyoteCounter -= dt;
    }
    player.wasGround = player.onGround;

    if (jumpJustPressed) {
      player.jumpBufferCounter = player.jumpBufferTime;
      jumpJustPressed = false;
    } else {
      player.jumpBufferCounter -= dt;
    }

    if (player.jumpBufferCounter > 0 && !ceilingBlocked) {
      if (player.coyoteCounter > 0) {
        player.vy = player.jumpForce;
        player.onGround = false;
        player.crouching = false;
        player.h = STAND_H;
        player.coyoteCounter = 0;
        player.jumpBufferCounter = 0;
        player.jumpsLeft = player.maxJumps - 1;
        player.scaleX = 0.78;
        player.scaleY = 1.24;
        spawnJumpEffect(player.x + player.w / 2, player.y + player.h, false);
        playTone(520, 0.11, 'triangle', 0.06);
      } else if (player.jumpsLeft > 0) {
        player.vy = player.doubleJumpForce;
        player.jumpsLeft -= 1;
        player.jumpBufferCounter = 0;
        player.scaleX = 0.82;
        player.scaleY = 1.2;
        spawnJumpEffect(player.x + player.w / 2, player.y + player.h, true);
        playTone(760, 0.12, 'sine', 0.065);
      }
    } else if (ceilingBlocked) {
      player.jumpBufferCounter = 0;
    }

    if (!player.onGround && player.vy < -140) {
      player.trailTimer -= dt;
      if (player.trailTimer <= 0) {
        player.trailTimer = 0.055;
        particles.push({
          x: player.x + player.w / 2 + (Math.random() - 0.5) * 14,
          y: player.y + player.h - 4,
          vx: -player.vx * 0.15,
          vy: 25 + Math.random() * 25,
          life: 0.25,
          color: currentSkin.accent
        });
      }
    }

    let standingPlatform = null;
    for (const p of platforms) {
      if (player.onGround && Math.abs((player.y + player.h) - p.y) <= 3 && player.x + player.w > p.x && player.x < p.x + p.w) {
        standingPlatform = p;
      }
    }
    if (standingPlatform && standingPlatform.dx) player.x += standingPlatform.dx;

    const mult = player.vy > 0 ? FALL_MULT : 1;
    player.vy = Math.min(player.vy + GRAVITY * mult * dt, MAX_FALL);

    const prevX = player.x;
    player.x += player.vx * dt;
    player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));
    for (const p of platforms) {
      const prevPlatX = p.prevX ?? p.x;
      const overlapsY = player.y < p.y + p.h - 4 && player.y + player.h > p.y + 4;
      if (overlapsY && player.x < p.x + p.w && player.x + player.w > p.x) {
        if (prevX + player.w <= prevPlatX + 10) {
          player.x = p.x - player.w;
          player.vx = 0;
        } else if (prevX >= prevPlatX + p.w - 10) {
          player.x = p.x + p.w;
          player.vx = 0;
        }
      }
    }

    const prevY = player.y;
    const prevBottom = prevY + player.h;
    player.y += player.vy * dt;
    player.onGround = false;
    for (const p of platforms) {
      if (player.x < p.x + p.w && player.x + player.w > p.x &&
          player.y < p.y + p.h && player.y + player.h > p.y) {
        if (player.vy >= 0 && prevBottom <= p.y + 18) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.onGround = true;
        } else if (player.vy < 0 && prevY >= p.y + p.h - 18) {
          player.y = p.y + p.h;
          player.vy = 0;
        }
      }
    }
  }

  if (lava) {
    const hitLava =
      player.x + player.w - 6 > lava.x &&
      player.x + 6 < lava.x + lava.w &&
      player.y + player.h - 4 > lava.y;
    if (hitLava) {
      player.hp = 0;
      startDeathAnimation(player.x + player.w / 2);
      return;
    }
  }

  if (player.y > canvas.height + 40) {
    player.hp = 0;
    startDeathAnimation(player.x + player.w / 2);
    return;
  }

  updateEnemiesAndWorld(dt);

  player.scaleX += (1 - player.scaleX) * Math.min(1, dt * 16);
  player.scaleY += (1 - player.scaleY) * Math.min(1, dt * 16);
}

function drawCloud(x, y, s, topCol, shadeCol) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  const g = ctx.createLinearGradient(0, -35, 0, 26);
  g.addColorStop(0, topCol);
  g.addColorStop(1, shadeCol);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.arc(26, -10, 35, 0, Math.PI * 2);
  ctx.arc(59, -3, 29, 0, Math.PI * 2);
  ctx.arc(80, 8, 20, 0, Math.PI * 2);
  ctx.arc(-19, 8, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(26, -12, 31, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.restore();
}

function drawBush(x, y, s, mainCol, hiCol, flowerCol) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.beginPath(); ctx.ellipse(0, 4, 46, 9, 0, 0, Math.PI * 2); ctx.fill();

  const g = ctx.createLinearGradient(0, -34, 0, 14);
  g.addColorStop(0, hiCol);
  g.addColorStop(1, mainCol);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(-22, 0, 18, 0, Math.PI * 2);
  ctx.arc(0, -11, 25, 0, Math.PI * 2);
  ctx.arc(24, 0, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.arc(-8, -17, 11, 0, Math.PI * 2);
  ctx.arc(12, -9, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = flowerCol;
  ctx.beginPath();
  ctx.arc(-16, -4, 3.8, 0, Math.PI * 2);
  ctx.arc(8, -17, 3.8, 0, Math.PI * 2);
  ctx.arc(20, -2, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  ctx.arc(-16, -4, 1.5, 0, Math.PI * 2);
  ctx.arc(8, -17, 1.5, 0, Math.PI * 2);
  ctx.arc(20, -2, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTree(x, y, s, trunkCol, leafDark, leafLight) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(0, 3, 38, 8, 0, 0, Math.PI * 2); ctx.fill();

  const tg = ctx.createLinearGradient(-10, 0, 10, 0);
  tg.addColorStop(0, '#54301e');
  tg.addColorStop(0.5, trunkCol);
  tg.addColorStop(1, '#3d2114');
  ctx.fillStyle = tg;
  drawRoundedRect(-9, -64, 18, 68, 4);
  ctx.fill();

  const cg = ctx.createRadialGradient(-10, -96, 8, 0, -76, 48);
  cg.addColorStop(0, leafLight);
  cg.addColorStop(1, leafDark);
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, -80, 35, 0, Math.PI * 2);
  ctx.arc(-23, -63, 23, 0, Math.PI * 2);
  ctx.arc(23, -63, 23, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.arc(-11, -92, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBackground(theme) {
  const px = (player.x - 480) * 0.035;
  const lvlId = levelIndex;

  // 1) Céu base rico com gradiente atmosférico
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  if (lvlId === 1) {
    // Fase 2: Pôr do sol dourado/coral
    sky.addColorStop(0, '#2a184d');
    sky.addColorStop(0.32, '#8f396d');
    sky.addColorStop(0.68, '#ff7d63');
    sky.addColorStop(1, '#ffe1b5');
  } else if (lvlId === 2) {
    // Fase 3: Noite de confeitaria roxa/azulada
    sky.addColorStop(0, '#090a1f');
    sky.addColorStop(0.4, '#24144c');
    sky.addColorStop(0.78, '#582570');
    sky.addColorStop(1, '#9e3b85');
  } else if (lvlId === 3) {
    // Fase 4: Crepúsculo de cânion terracota
    sky.addColorStop(0, '#361a38');
    sky.addColorStop(0.45, '#7c3752');
    sky.addColorStop(0.8, '#d46a64');
    sky.addColorStop(1, '#ffcf9c');
  } else if (lvlId === 4) {
    // Fase 5: Noite vulcânica dramática
    sky.addColorStop(0, '#0e071a');
    sky.addColorStop(0.45, '#2b0f36');
    sky.addColorStop(0.82, '#691b4c');
    sky.addColorStop(1, '#b82e68');
  } else if (lvlId === 5) {
    // Fase 6: Manhã pastel de jardim
    sky.addColorStop(0, '#4bb3ff');
    sky.addColorStop(0.45, '#a1e1ff');
    sky.addColorStop(0.8, '#e8f9ff');
    sky.addColorStop(1, '#ffe8f5');
  } else {
    // Fase 1: Dia vibrante de colinas doces
    sky.addColorStop(0, '#2ca6ff');
    sky.addColorStop(0.45, '#8bd8ff');
    sky.addColorStop(0.82, '#dff6ff');
    sky.addColorStop(1, '#fff0f7');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 470);

  // 2) Textura sutil de atmosfera (raios ou estrelas)
  if (theme === 'night') {
    for (const st of stars) {
      const alpha = 0.35 + 0.65 * Math.sin(timeElapsed * 2.4 + st.phase);
      ctx.fillStyle = `rgba(255, 244, 225, ${alpha})`;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
    }
    const moonGlow = ctx.createRadialGradient(800, 96, 12, 800, 96, 130);
    moonGlow.addColorStop(0, 'rgba(255, 160, 235, 0.4)');
    moonGlow.addColorStop(1, 'rgba(255, 160, 235, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath(); ctx.arc(800, 96, 130, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#fff6cf';
    ctx.beginPath(); ctx.arc(800, 96, 38, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = lvlId === 4 ? '#220c2c' : '#18123b';
    ctx.beginPath(); ctx.arc(816, 87, 32, 0, Math.PI * 2); ctx.fill();
  } else {
    const sunX = theme === 'sunset' ? 480 : 145;
    const sunY = theme === 'sunset' ? 245 : 96;
    const glow = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 190);
    glow.addColorStop(0, theme === 'sunset' ? 'rgba(255,220,140,0.96)' : 'rgba(255,252,215,0.96)');
    glow.addColorStop(0.45, theme === 'sunset' ? 'rgba(255,130,130,0.3)' : 'rgba(255,245,190,0.3)');
    glow.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 190, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = theme === 'sunset' ? '#ffd166' : '#fff7b2';
    ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();
  }

  // 3) Detalhes EXCLUSIVOS de céu por fase (sem repetição)
  if (lvlId === 0) {
    // Fase 1: Arco-íris translúcido + balões de ar quente
    const rbColors = ['#ff7eb3', '#ffd166', '#96f2a2', '#7cc6fe', '#c792ea'];
    ctx.save();
    ctx.translate(-px * 0.15, 0);
    ctx.globalAlpha = 0.28;
    rbColors.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(540, 460, 290 - i * 10, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    });
    ctx.restore();

    const balloons = [
      { x: 260, y: 120 + Math.sin(timeElapsed * 0.9) * 8, c1: '#ff6ba8', c2: '#ffe066', s: 0.95 },
      { x: 740, y: 145 + Math.cos(timeElapsed * 0.75) * 10, c1: '#6bc5ff', c2: '#ffffff', s: 0.72 }
    ];
    for (const b of balloons) {
      ctx.save();
      ctx.translate(b.x - px * 0.22, b.y);
      ctx.scale(b.s, b.s);
      ctx.strokeStyle = 'rgba(80,40,60,0.5)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-6, 18); ctx.lineTo(-4, 28); ctx.moveTo(6, 18); ctx.lineTo(4, 28); ctx.stroke();
      ctx.fillStyle = '#a0643b';
      drawRoundedRect(-7, 28, 14, 10, 2); ctx.fill();
      ctx.fillStyle = b.c1;
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = b.c2;
      ctx.beginPath(); ctx.ellipse(0, 0, 8, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else if (lvlId === 1) {
    // Fase 2: Pássaros voando ao pôr do sol + raios solares horizontais
    ctx.save();
    ctx.strokeStyle = 'rgba(65, 25, 55, 0.55)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const bx = (180 + i * 195 + timeElapsed * 22) % 1020 - 30;
      const by = 115 + (i % 2) * 32 + Math.sin(timeElapsed * 4 + i) * 5;
      const flap = Math.sin(timeElapsed * 8 + i * 1.4) * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 10, by - flap);
      ctx.quadraticCurveTo(bx - 4, by - 5, bx, by);
      ctx.quadraticCurveTo(bx + 4, by - 5, bx + 10, by - flap);
      ctx.stroke();
    }
    ctx.restore();
  } else if (lvlId === 4) {
    // Fase 5: Aurora magenta ondulante no topo do céu vulcânico
    ctx.save();
    const aurG = ctx.createLinearGradient(0, 40, 0, 220);
    aurG.addColorStop(0, 'rgba(255, 90, 210, 0)');
    aurG.addColorStop(0.5, 'rgba(255, 90, 210, 0.22)');
    aurG.addColorStop(1, 'rgba(130, 80, 255, 0)');
    ctx.fillStyle = aurG;
    ctx.beginPath();
    ctx.moveTo(0, 120);
    for (let x = 0; x <= 960; x += 40) {
      ctx.lineTo(x, 110 + Math.sin(x * 0.008 + timeElapsed * 1.1) * 26);
    }
    ctx.lineTo(960, 230);
    ctx.lineTo(0, 230);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Nuvens com drift suave
  const drift = (timeElapsed * 14) % 1160;
  const cTop = theme === 'night' ? 'rgba(205,150,240,0.48)' : theme === 'sunset' ? 'rgba(255,235,215,0.88)' : 'rgba(255,255,255,0.96)';
  const cBot = theme === 'night' ? 'rgba(85,55,135,0.34)' : theme === 'sunset' ? 'rgba(225,130,155,0.68)' : 'rgba(195,226,248,0.72)';
  drawCloud((140 + drift * 0.4) % 1100 - 80, 92, 0.95, cTop, cBot);
  drawCloud((520 + drift * 0.28) % 1100 - 80, 130, 0.78, cTop, cBot);
  drawCloud((820 + drift * 0.35) % 1100 - 80, 78, 1.05, cTop, cBot);

  // 4) Camada de montanhas/estruturas ao fundo com texturas
  ctx.save();
  ctx.translate(-px * 0.45, 0);
  const mGrad = ctx.createLinearGradient(0, 220, 0, 470);
  if (theme === 'night') {
    mGrad.addColorStop(0, '#361f5e'); mGrad.addColorStop(1, '#1b1038');
  } else if (theme === 'sunset') {
    mGrad.addColorStop(0, '#9c4373'); mGrad.addColorStop(1, '#4c2247');
  } else {
    mGrad.addColorStop(0, '#7dc8ef'); mGrad.addColorStop(1, '#4b98c9');
  }
  ctx.fillStyle = mGrad;
  ctx.beginPath();
  ctx.moveTo(-60, 470);
  ctx.lineTo(130, 268); ctx.lineTo(290, 405);
  ctx.lineTo(470, 232); ctx.lineTo(660, 415);
  ctx.lineTo(830, 274); ctx.lineTo(1040, 470);
  ctx.closePath();
  ctx.fill();

  // Textura de neve/brilho nas montanhas
  ctx.fillStyle = theme === 'night' ? 'rgba(255,150,225,0.2)' : 'rgba(255,255,255,0.52)';
  ctx.beginPath(); ctx.moveTo(130, 268); ctx.lineTo(92, 310); ctx.lineTo(164, 300); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(470, 232); ctx.lineTo(426, 282); ctx.lineTo(512, 274); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(830, 274); ctx.lineTo(792, 316); ctx.lineTo(866, 310); ctx.closePath(); ctx.fill();

  // 5) Elementos EXCLUSIVOS de paisagem média por fase (cada uma única!)
  if (lvlId === 0) {
    // Fase 1: Lago sereno + Moinho de vento girando na colina
    const lakeG = ctx.createLinearGradient(0, 420, 0, 470);
    lakeG.addColorStop(0, '#85e3ff');
    lakeG.addColorStop(1, '#36a2d9');
    ctx.fillStyle = lakeG;
    ctx.beginPath(); ctx.ellipse(490, 456, 175, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(420, 452); ctx.lineTo(475, 452); ctx.moveTo(510, 458); ctx.lineTo(560, 458); ctx.stroke();

    // Moinho
    ctx.save();
    ctx.translate(295, 392);
    ctx.fillStyle = '#fff5f8';
    ctx.beginPath(); ctx.moveTo(-18, 46); ctx.lineTo(-10, -10); ctx.lineTo(10, -10); ctx.lineTo(18, 46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e85898';
    ctx.beginPath(); ctx.moveTo(-13, -10); ctx.lineTo(0, -24); ctx.lineTo(13, -10); ctx.closePath(); ctx.fill();
    ctx.translate(0, -8);
    ctx.rotate(timeElapsed * 1.1);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#9c3d68';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillRect(-3, 0, 6, 30);
      ctx.strokeRect(-3, 0, 6, 30);
    }
    ctx.restore();
  } else if (lvlId === 1) {
    // Fase 2: Ponte pênsil arqueada + Farol iluminado no horizonte
    ctx.strokeStyle = 'rgba(60, 22, 52, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(80, 415); ctx.lineTo(880, 415);
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(180, 325); ctx.quadraticCurveTo(480, 430, 780, 325);
    ctx.stroke();
    // Torres da ponte
    ctx.fillStyle = '#5c234d';
    ctx.fillRect(172, 315, 16, 130);
    ctx.fillRect(772, 315, 16, 130);
    // Cabos verticais
    ctx.lineWidth = 1.2;
    for (let cx = 220; cx <= 740; cx += 40) {
      const t = (cx - 480) / 300;
      const cy = 325 + (1 - t * t) * 52;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 415); ctx.stroke();
    }
    // Farol
    ctx.save();
    ctx.translate(855, 360);
    ctx.fillStyle = '#fff5f8';
    ctx.beginPath(); ctx.moveTo(-12, 80); ctx.lineTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(12, 80); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(-9.5, 22, 19, 14);
    ctx.fillRect(-11, 52, 22, 14);
    ctx.fillStyle = '#ffe066';
    ctx.beginPath(); ctx.arc(0, -4, 6, 0, Math.PI * 2); ctx.fill();
    const beam = ctx.createLinearGradient(0, -4, -140, -25);
    beam.addColorStop(0, 'rgba(255, 240, 150, 0.35)');
    beam.addColorStop(1, 'rgba(255, 240, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-140, -34); ctx.lineTo(-140, 10); ctx.closePath(); ctx.fill();
    ctx.restore();
  } else if (lvlId === 2) {
    // Fase 3: Castelo Doce da Confeitaria iluminado + Pirulitos gigantes
    ctx.save();
    ctx.translate(480, 290);
    ctx.fillStyle = '#3b1c5c';
    ctx.fillRect(-68, 25, 136, 155);
    ctx.fillRect(-98, 5, 34, 175);
    ctx.fillRect(64, 5, 34, 175);
    ctx.fillRect(-26, -35, 52, 215);
    // Telhados cônicos com glacê
    const drawTowerRoof = (tx, ty, w, h, col) => {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(tx - w / 2, ty); ctx.lineTo(tx, ty - h); ctx.lineTo(tx + w / 2, ty); ctx.closePath(); ctx.fill();
    };
    drawTowerRoof(-81, 5, 42, 46, '#ff66c4');
    drawTowerRoof(81, 5, 42, 46, '#ff66c4');
    drawTowerRoof(0, -35, 62, 58, '#ff85b3');
    // Janelas douradas acesWindows
    ctx.fillStyle = '#ffe066';
    for (const [wx, wy] of [[-81, 32], [81, 32], [0, -2], [-28, 55], [28, 55], [0, 55]]) {
      ctx.beginPath(); ctx.arc(wx, wy, 5, Math.PI, 0); ctx.lineTo(wx + 5, wy + 12); ctx.lineTo(wx - 5, wy + 12); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // Pirulitos gigantes nas laterais
    for (const [lx, ly, col] of [[155, 385, '#ff7aa8'], [785, 370, '#72efdd']]) {
      ctx.fillStyle = '#fff5f8';
      ctx.fillRect(lx - 4, ly, 8, 85);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(lx, ly, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(lx, ly, 15, 0, Math.PI * 1.5); ctx.stroke();
    }
  } else if (lvlId === 3) {
    // Fase 4: Paredões de cânion texturizados + Cachoeira animada
    ctx.fillStyle = '#692d47';
    ctx.beginPath(); ctx.moveTo(40, 470); ctx.lineTo(80, 260); ctx.lineTo(250, 260); ctx.lineTo(290, 470); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(640, 470); ctx.lineTo(680, 240); ctx.lineTo(900, 240); ctx.lineTo(940, 470); ctx.closePath(); ctx.fill();
    // Listras de pedra sedimentar
    ctx.fillStyle = 'rgba(255, 190, 140, 0.16)';
    for (let sy = 290; sy < 460; sy += 26) {
      ctx.fillRect(85, sy, 165, 8);
      ctx.fillRect(680, sy - 10, 210, 8);
    }
    // Cachoeira animada
    const wfG = ctx.createLinearGradient(0, 240, 0, 470);
    wfG.addColorStop(0, '#c8f4ff');
    wfG.addColorStop(1, '#58b8e6');
    ctx.fillStyle = wfG;
    ctx.fillRect(725, 240, 42, 230);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) {
      const wy = 240 + ((timeElapsed * 130 + i * 60) % 210);
      ctx.beginPath(); ctx.moveTo(732 + i * 9, wy); ctx.lineTo(732 + i * 9, wy + 22); ctx.stroke();
    }
  } else if (lvlId === 4) {
    // Fase 5: Pilares vulcânicos conectados por cordas + colunas de fumaça
    ctx.fillStyle = '#2d1236';
    for (const [pxP, pyP] of [[210, 310], [480, 290], [740, 305]]) {
      ctx.fillRect(pxP - 22, pyP, 44, 180);
      ctx.fillStyle = 'rgba(255, 95, 180, 0.18)';
      ctx.fillRect(pxP - 22, pyP, 44, 6);
      ctx.fillStyle = '#2d1236';
    }
    ctx.strokeStyle = 'rgba(255, 165, 225, 0.35)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(210, 322); ctx.quadraticCurveTo(345, 365, 480, 302);
    ctx.quadraticCurveTo(610, 360, 740, 317);
    ctx.stroke();
    // Fumaça quente subindo
    for (let i = 0; i < 5; i++) {
      const sx = 310 + i * 95 + Math.sin(timeElapsed * 1.4 + i) * 14;
      const sy = 460 - ((timeElapsed * 28 + i * 48) % 190);
      ctx.fillStyle = 'rgba(255, 130, 210, 0.16)';
      ctx.beginPath(); ctx.arc(sx, sy, 22 + (i % 3) * 8, 0, Math.PI * 2); ctx.fill();
    }
  } else if (lvlId === 5) {
    // Fase 6: Estufa de vidro estilizada + Pérgolas floridas
    ctx.save();
    ctx.translate(460, 325);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.strokeStyle = 'rgba(130, 195, 210, 0.7)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 45, 110, Math.PI, 0);
    ctx.lineTo(110, 145); ctx.lineTo(-110, 145); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (let gx = -75; gx <= 75; gx += 37.5) {
      ctx.beginPath(); ctx.moveTo(gx, -35); ctx.lineTo(gx, 145); ctx.stroke();
    }
    ctx.restore();
    // Borboletas voando
    for (let i = 0; i < 3; i++) {
      const fx = 210 + i * 260 + Math.sin(timeElapsed * 1.8 + i) * 32;
      const fy = 260 + Math.cos(timeElapsed * 2.5 + i * 1.7) * 18;
      const wing = 4 + Math.abs(Math.sin(timeElapsed * 12 + i)) * 4;
      ctx.fillStyle = i % 2 === 0 ? '#ff85c4' : '#ffe066';
      ctx.beginPath();
      ctx.ellipse(fx - 4, fy, wing, 3, -0.4, 0, Math.PI * 2);
      ctx.ellipse(fx + 4, fy, wing, 3, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  // 6) Colinas frontais com cerca, árvores e arbustos texturizados
  ctx.save();
  ctx.translate(-px, 0);
  const hGrad = ctx.createLinearGradient(0, 310, 0, 470);
  if (theme === 'night') {
    hGrad.addColorStop(0, '#37235c'); hGrad.addColorStop(1, '#191333');
  } else if (theme === 'sunset') {
    hGrad.addColorStop(0, '#6e3769'); hGrad.addColorStop(1, '#391b42');
  } else {
    hGrad.addColorStop(0, '#8fe07f'); hGrad.addColorStop(1, '#439c4c');
  }
  ctx.fillStyle = hGrad;
  ctx.beginPath();
  ctx.moveTo(-60, 470);
  ctx.quadraticCurveTo(180, 302, 420, 470);
  ctx.quadraticCurveTo(690, 288, 1020, 470);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = theme === 'night' ? '#523b75' : lvlId === 5 ? '#fff5f9' : '#b87648';
  for (let fx = 40; fx < 940; fx += 28) {
    ctx.fillRect(fx + 2, 446, 6, 24);
    ctx.beginPath(); ctx.arc(fx + 5, 446, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillRect(30, 452, 910, 5);
  ctx.fillRect(30, 461, 910, 5);

  const trunk = theme === 'night' ? '#4a2e5c' : '#855336';
  const leafD = theme === 'night' ? '#1c4652' : theme === 'sunset' ? '#3d5e49' : '#2f963a';
  const leafL = theme === 'night' ? '#3f8494' : theme === 'sunset' ? '#79a86d' : '#85e870';
  const flower = theme === 'night' ? '#ff79d8' : '#ff6b9d';

  drawTree(90, 470, 0.9, trunk, leafD, leafL);
  drawTree(390, 470, 0.72, trunk, leafD, leafL);
  drawTree(855, 470, 0.95, trunk, leafD, leafL);
  drawBush(200, 468, 0.9, leafD, leafL, flower);
  drawBush(610, 468, 1.05, leafD, leafL, '#ffffff');
  drawBush(760, 468, 0.8, leafD, leafL, flower);
  ctx.restore();

  for (const m of ambientMotes) {
    const mx = (m.x + timeElapsed * m.speedX) % 980;
    const my = m.y + Math.sin(timeElapsed * 1.4 + m.phase) * 14;
    const alpha = 0.25 + 0.35 * Math.sin(timeElapsed * 2.2 + m.phase);
    ctx.fillStyle = theme === 'night'
      ? `rgba(255, 165, 235, ${alpha})`
      : `rgba(255, 252, 235, ${alpha})`;
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, Math.PI * 2); ctx.fill();
  }
}

function drawPinkLava(lv) {
  ctx.save();

  const glow = ctx.createLinearGradient(0, lv.y - 65, 0, lv.y + 16);
  glow.addColorStop(0, 'rgba(255, 79, 216, 0)');
  glow.addColorStop(1, 'rgba(255, 79, 216, 0.36)');
  ctx.fillStyle = glow;
  ctx.fillRect(lv.x, lv.y - 65, lv.w, 81);

  const bodyGrad = ctx.createLinearGradient(0, lv.y - 6, 0, lv.y + lv.h);
  bodyGrad.addColorStop(0, '#ff8ce6');
  bodyGrad.addColorStop(0.25, '#ff35b8');
  bodyGrad.addColorStop(0.7, '#b5127a');
  bodyGrad.addColorStop(1, '#4c0635');

  ctx.beginPath();
  ctx.moveTo(lv.x, lv.y + lv.h);
  const step = 12;
  for (let x = lv.x; x <= lv.x + lv.w; x += step) {
    const wave =
      Math.sin(x * 0.045 + timeElapsed * 4.2) * 4.5 +
      Math.cos(x * 0.09 - timeElapsed * 2.7) * 2.2;
    ctx.lineTo(x, lv.y + wave);
  }
  ctx.lineTo(lv.x + lv.w, lv.y + lv.h);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 224, 248, 0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const vy = lv.y + 14 + i * 11;
    ctx.beginPath();
    for (let x = lv.x; x <= lv.x + lv.w; x += 18) {
      const wy = vy + Math.sin(x * 0.03 + timeElapsed * (2.2 + i * 0.4) + i) * 3;
      if (x === lv.x) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  for (const b of lavaBubbles) {
    const cycle = (timeElapsed * b.speed + b.phase * 25) % 42;
    const bx = b.baseX + Math.sin(timeElapsed * 2 + b.phase) * 8;
    const by = lv.y + 34 - cycle;
    const r = Math.max(1.5, b.radius * (1 - cycle / 52));
    ctx.fillStyle = 'rgba(255, 210, 245, 0.72)';
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = '#ffe6f9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = lv.x; x <= lv.x + lv.w; x += step) {
    const wave =
      Math.sin(x * 0.045 + timeElapsed * 4.2) * 4.5 +
      Math.cos(x * 0.09 - timeElapsed * 2.7) * 2.2;
    if (x === lv.x) ctx.moveTo(x, lv.y + wave);
    else ctx.lineTo(x, lv.y + wave);
  }
  ctx.stroke();

  ctx.restore();
}

function drawGoomba(e) {
  const cx = e.x + e.w / 2;
  const bottom = e.y + e.h;
  const walk = Math.sin(timeElapsed * 12) * 3.5;

  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(cx, bottom + 2, 18, 5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#4a2511';
  ctx.strokeStyle = '#2b1408';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(cx - 8 + walk, bottom - 5, 7.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx + 8 - walk, bottom - 5, 7.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e8c49a';
  drawRoundedRect(cx - 10, bottom - 20, 20, 14, 5);
  ctx.fill(); ctx.stroke();

  const capG = ctx.createLinearGradient(0, e.y, 0, bottom - 12);
  capG.addColorStop(0, '#c26c32');
  capG.addColorStop(1, '#7c3a11');
  ctx.fillStyle = capG;
  ctx.beginPath();
  ctx.moveTo(cx - 19, bottom - 15);
  ctx.quadraticCurveTo(cx - 18, e.y - 2, cx, e.y);
  ctx.quadraticCurveTo(cx + 18, e.y - 2, cx + 19, bottom - 15);
  ctx.quadraticCurveTo(cx, bottom - 10, cx - 19, bottom - 15);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.26)';
  ctx.beginPath(); ctx.ellipse(cx - 7, e.y + 8, 6, 3.2, -0.4, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(cx - 5.5, bottom - 23, 4, 5.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 5.5, bottom - 23, 4, 5.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1f120b';
  ctx.beginPath(); ctx.arc(cx - 4.5, bottom - 22.5, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 4.5, bottom - 22.5, 2, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#2b1408';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - 11, bottom - 30); ctx.lineTo(cx - 1, bottom - 26);
  ctx.moveTo(cx + 11, bottom - 30); ctx.lineTo(cx + 1, bottom - 26);
  ctx.stroke();

  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.moveTo(cx - 7, bottom - 14); ctx.lineTo(cx - 4, bottom - 18); ctx.lineTo(cx - 2, bottom - 14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx + 7, bottom - 14); ctx.lineTo(cx + 4, bottom - 18); ctx.lineTo(cx + 2, bottom - 14); ctx.fill();
}

function drawKoopa(e) {
  const cx = e.x + e.w / 2;
  const bottom = e.y + e.h;
  const dir = e.vx >= 0 ? 1 : -1;
  const walk = Math.sin(timeElapsed * 10) * 3;

  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(cx, bottom + 2, 18, 5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(cx, bottom);
  ctx.scale(dir, 1);
  ctx.strokeStyle = '#1e351e';
  ctx.lineWidth = 2.2;

  ctx.fillStyle = '#27ae60';
  ctx.beginPath(); ctx.ellipse(-7 + walk, -5, 6.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(7 - walk, -5, 6.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffe58f';
  ctx.beginPath(); ctx.ellipse(2, -16, 12, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const sg = ctx.createRadialGradient(-6, -24, 3, -2, -18, 16);
  sg.addColorStop(0, '#62f094');
  sg.addColorStop(1, '#1d8a4b');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.ellipse(-2, -18, 13, 14, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-4, -19, 6.5, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = '#fff5f5';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(4, -29); ctx.quadraticCurveTo(10, -18, 4, -7); ctx.stroke();

  ctx.fillStyle = '#ffd166';
  ctx.strokeStyle = '#1e351e';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(11, -32, 9.5, 10.5, 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(13, -34, 3.6, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1e351e';
  ctx.beginPath(); ctx.arc(14.5, -34, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(9, -39); ctx.lineTo(17, -37); ctx.stroke();
  ctx.restore();
}

function drawBeetle(e) {
  const cx = e.x + e.w / 2;
  const bottom = e.y + e.h;
  const dir = e.vx >= 0 ? 1 : -1;
  const walk = Math.sin(timeElapsed * 14) * 3;

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(cx, bottom + 2, 19, 5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(cx, bottom);
  ctx.scale(dir, 1);
  ctx.strokeStyle = '#360c24';
  ctx.lineWidth = 2.2;

  ctx.fillStyle = '#4d1335';
  ctx.beginPath(); ctx.ellipse(-9 + walk, -4, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(9 - walk, -4, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const shell = ctx.createRadialGradient(-6, -28, 3, 0, -18, 22);
  shell.addColorStop(0, '#ff99cc');
  shell.addColorStop(0.55, '#d92678');
  shell.addColorStop(1, '#660b39');
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.ellipse(0, -18, 20, 14, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(20, -10);
  ctx.quadraticCurveTo(0, -6, -20, -10);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath(); ctx.ellipse(-6, -25, 8, 3.5, -0.25, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(11, -18, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#240717';
  ctx.beginPath(); ctx.arc(12, -18, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawJelly(e) {
  const cx = e.x + e.w / 2;
  const cy = e.y + e.h / 2;
  const pulse = Math.sin(timeElapsed * 5 + (e.phase || 0)) * 2.5;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.strokeStyle = '#ff9ef0';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    const tx = i * 9;
    const sway = Math.sin(timeElapsed * 6 + i + (e.phase || 0)) * 5;
    ctx.beginPath();
    ctx.moveTo(tx, 4);
    ctx.quadraticCurveTo(tx + sway, 14, tx - sway * 0.6, 22);
    ctx.stroke();
  }

  const g = ctx.createRadialGradient(-5, -12, 2, 0, -4, 24);
  g.addColorStop(0, '#f7d6ff');
  g.addColorStop(0.55, '#b64cff');
  g.addColorStop(1, '#58138c');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#330854';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 18 + pulse * 0.3, Math.PI, 0);
  ctx.quadraticCurveTo(10, 8, 0, 4);
  ctx.quadraticCurveTo(-10, 8, -18, 0);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-6, -4, 3, 0, Math.PI * 2); ctx.arc(6, -4, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#24053d';
  ctx.beginPath(); ctx.arc(-6, -3.5, 1.5, 0, Math.PI * 2); ctx.arc(6, -3.5, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCrab(e) {
  const cx = e.x + e.w / 2;
  const bottom = e.y + e.h;
  const snip = Math.sin(timeElapsed * 10) * 4;

  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(cx, bottom + 2, 20, 5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(cx, bottom);
  ctx.strokeStyle = '#4d1414';
  ctx.lineWidth = 2.2;

  ctx.fillStyle = '#ff5e62';
  ctx.beginPath(); ctx.arc(-20, -16 + snip * 0.4, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(20, -16 - snip * 0.4, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const cg = ctx.createRadialGradient(-4, -22, 2, 0, -14, 20);
  cg.addColorStop(0, '#ff998a');
  cg.addColorStop(1, '#d63447');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.ellipse(0, -13, 17, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#4d1414';
  ctx.lineWidth = 2.4;
  for (let i = -1; i <= 1; i++) {
    const lx = i * 8;
    ctx.beginPath(); ctx.moveTo(lx, -5); ctx.lineTo(lx + snip * 0.4, 0); ctx.stroke();
  }

  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-6, -24, 3.6, 0, Math.PI * 2); ctx.arc(6, -24, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#240707';
  ctx.beginPath(); ctx.arc(-6, -24, 1.8, 0, Math.PI * 2); ctx.arc(6, -24, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawGameOverScreen() {
  layoutGameOverButtons();
  ctx.fillStyle = 'rgba(20, 6, 20, 0.78)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff85b3';
  ctx.font = 'bold 48px Segoe UI';
  ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 58);

  ctx.fillStyle = '#fff5f9';
  ctx.font = '20px Segoe UI';
  ctx.fillText(`${levels[levelIndex].name}  •  Pontos: ${score}`, canvas.width / 2, canvas.height / 2 - 14);

  for (const b of gameOverButtons) {
    const isHover = hoveredGameOverAction === b.id;
    ctx.save();
    if (isHover) {
      ctx.shadowColor = b.border;
      ctx.shadowBlur = 14;
    }
    ctx.fillStyle = isHover ? b.border : b.bg;
    ctx.strokeStyle = b.border;
    ctx.lineWidth = 2.2;
    drawRoundedRect(b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHover ? '#1c0918' : '#fff5f9';
    ctx.font = 'bold 17px Segoe UI';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 6);
    ctx.restore();
  }

  ctx.fillStyle = 'rgba(255, 225, 240, 0.72)';
  ctx.font = '14px Segoe UI';
  ctx.fillText('Dica: pressione R para jogar novamente ou Esc para o lobby', canvas.width / 2, canvas.height / 2 + 114);
  ctx.textAlign = 'start';
}

function drawExitedScreen() {
  ctx.fillStyle = '#120612';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff5f9';
  ctx.font = 'bold 40px Segoe UI';
  ctx.fillText('Jogo encerrado', canvas.width / 2, canvas.height / 2 - 36);

  ctx.fillStyle = '#f3c6dc';
  ctx.font = '19px Segoe UI';
  ctx.fillText('Obrigado por jogar! Você pode voltar ao lobby quando quiser.', canvas.width / 2, canvas.height / 2 + 4);

  const bx = canvas.width / 2 - 115;
  const by = canvas.height / 2 + 28;
  const isHover = hoveredGameOverAction === 'lobby';
  ctx.fillStyle = isHover ? '#ffd6e8' : '#3b245c';
  ctx.strokeStyle = '#d8b4fe';
  ctx.lineWidth = 2.2;
  drawRoundedRect(bx, by, 230, 48, 12);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = isHover ? '#1c0918' : '#fff5f9';
  ctx.font = 'bold 17px Segoe UI';
  ctx.fillText('⌂ Voltar ao lobby', bx + 115, by + 30);
  ctx.textAlign = 'start';
}

function drawOverlay(title, subtitle) {
  ctx.fillStyle = 'rgba(24, 8, 22, 0.68)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#fff5f9';
  ctx.textAlign = 'center';
  ctx.font = 'bold 42px Segoe UI';
  ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 14);

  ctx.font = '20px Segoe UI';
  ctx.fillText(subtitle, canvas.width / 2, canvas.height / 2 + 28);
  ctx.textAlign = 'start';
}

function drawSkinIdleSpecial(o, idleProgress, idleWave) {
  ctx.save();
  const phase = idleProgress * Math.PI * 2;

  if (o === 'witch') {
    // Varinha orbital + caldeirão/anel inclinado + faíscas em espiral
    const orbitAngle = phase * 2.5;
    ctx.strokeStyle = 'rgba(240, 171, 252, 0.78)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -64, 24, 7, -0.25, 0, Math.PI * 2);
    ctx.stroke();

    const wx = Math.cos(orbitAngle) * 24;
    const wy = -64 + Math.sin(orbitAngle) * 7;
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(wx - 7, wy + 5);
    ctx.lineTo(wx + 2, wy - 1);
    ctx.stroke();
    drawStarShape(wx + 4, wy - 2, 5.5, 2.2, 4);
    ctx.fillStyle = currentSkin.accent || '#facc15';
    ctx.fill();

    // Faíscas subindo em espiral
    for (let i = 0; i < 3; i++) {
      const t = (idleProgress * 2 + i * 0.33) % 1;
      const sx = Math.sin(t * Math.PI * 4 + i) * 16;
      const sy = -42 - t * 38;
      ctx.fillStyle = i === 0 ? '#f0abfc' : '#facc15';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.6 * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (o === 'royal') {
    // Estrela cadente cruzando o arco superior + brilhos em cruz (4-pontas) cintilando
    const meteorT = (idleProgress * 1.4) % 1;
    const mx = -36 + meteorT * 74;
    const my = -84 + Math.sin(meteorT * Math.PI) * -10 + meteorT * 24;
    const tailGrad = ctx.createLinearGradient(mx - 22, my - 8, mx, my);
    tailGrad.addColorStop(0, 'rgba(253, 224, 71, 0)');
    tailGrad.addColorStop(1, 'rgba(253, 224, 71, 0.95)');
    ctx.strokeStyle = tailGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx - 22, my - 8);
    ctx.lineTo(mx, my);
    ctx.stroke();
    drawStarShape(mx, my, 6, 2.2, 4);
    ctx.fillStyle = '#fffbeb';
    ctx.fill();

    // Brilhos em cruz (4-point sparkles) em posições fixas com pulso defasado
    const sparkles = [
      { x: -27, y: -42, s: 0.7 + 0.4 * Math.sin(phase * 3) },
      { x: 28, y: -48, s: 0.7 + 0.4 * Math.cos(phase * 3) },
      { x: 0, y: -76, s: 0.75 + 0.35 * Math.sin(phase * 4 + 1) }
    ];
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    for (const sp of sparkles) {
      const r = 6 * sp.s;
      ctx.beginPath();
      ctx.moveTo(sp.x - r, sp.y); ctx.lineTo(sp.x + r, sp.y);
      ctx.moveTo(sp.x, sp.y - r); ctx.lineTo(sp.x, sp.y + r);
      ctx.stroke();
    }
  } else if (o === 'sailor') {
    // Ondas marinhas horizontais passando pela base + bússola/roda girando ao lado
    const waveShift = (idleProgress * 44) % 22;
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let x = -34; x <= 34; x += 11) {
      const y = 3 + Math.sin((x + waveShift) * 0.28) * 3.2;
      if (x === -34) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Mini roda de leme / bússola girando
    ctx.save();
    ctx.translate(27, -44);
    ctx.rotate(phase * 2);
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * i) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -10, Math.sin(a) * -10);
      ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10);
      ctx.stroke();
    }
    ctx.restore();
  } else if (o === 'sport') {
    // Anel de energia expandindo no chão (onda de aquecimento) + barras de ritmo
    const pulseT = (idleProgress * 2.2) % 1;
    ctx.strokeStyle = `rgba(163, 230, 53, ${1 - pulseT})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 2, 18 + pulseT * 22, 5 + pulseT * 5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Medidor de energia lateral
    ctx.fillStyle = '#a3e635';
    for (let i = 0; i < 3; i++) {
      const h = 6 + Math.abs(Math.sin(phase * 4 + i * 1.1)) * 14;
      drawRoundedRect(-30 - i * 5, -12 - h, 3.5, h, 1.5);
      ctx.fill();
    }
  } else if (o === 'cow') {
    // Sininho balançando de um lado para o outro + bolhas de leite subindo
    const bellAngle = Math.sin(phase * 4) * 0.45;
    ctx.save();
    ctx.translate(24, -46);
    ctx.rotate(bellAngle);
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, Math.PI, 0);
    ctx.lineTo(8, 6);
    ctx.lineTo(-8, 6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.arc(0, 8, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    for (let i = 0; i < 3; i++) {
      const t = (idleProgress * 1.8 + i * 0.34) % 1;
      const bx = -22 + i * 6 + Math.sin(t * 6) * 3;
      const by = -28 - t * 34;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.9 - t * 0.7})`;
      ctx.beginPath();
      ctx.arc(bx, by, 4 + (1 - t) * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (o === 'ghost_spider') {
    // Fantasma-aranha flutuando em zig-zag ao redor com rastro espectral azul
    const gx = Math.cos(phase * 2.2) * 28;
    const gy = -46 + Math.sin(phase * 4.4) * 11;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.beginPath();
    ctx.arc(gx, gy, 7.5, Math.PI, 0);
    ctx.lineTo(gx + 7.5, gy + 7);
    ctx.lineTo(gx + 3.5, gy + 4.5);
    ctx.lineTo(gx, gy + 7.5);
    ctx.lineTo(gx - 3.5, gy + 4.5);
    ctx.lineTo(gx - 7.5, gy + 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(gx - 2.5, gy - 1, 1.5, 0, Math.PI * 2); ctx.arc(gx + 2.5, gy - 1, 1.5, 0, Math.PI * 2); ctx.fill();
  } else if (o === 'spider') {
    // Mini-aranha descendo e subindo pelo fio de teia + teia geométrica pulsante
    const dropT = Math.abs(Math.sin(phase * 2));
    const spiderY = -88 + dropT * 26;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -104);
    ctx.lineTo(0, spiderY);
    ctx.stroke();

    ctx.save();
    ctx.translate(0, spiderY);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      if (i === 0) continue;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sign(i) * 9, i * 2.5);
      ctx.stroke();
    }
    ctx.restore();
  } else if (o === 'graduate') {
    // Capelo lançado para cima e caindo + chuva de confetes retangulares
    const toss = Math.sin(idleProgress * Math.PI);
    const capY = -66 - toss * 26;
    ctx.save();
    ctx.translate(0, capY);
    ctx.rotate(toss * Math.PI * 1.5);
    ctx.fillStyle = '#27272f';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -7); ctx.lineTo(13, 0); ctx.lineTo(0, 7); ctx.lineTo(-13, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    const confColors = ['#fbbf24', '#f472b6', '#60a5fa', '#34d399'];
    for (let i = 0; i < 6; i++) {
      const fallT = (idleProgress * 1.6 + i * 0.17) % 1;
      const cx = -28 + i * 11 + Math.sin(fallT * 8 + i) * 4;
      const cy = -82 + fallT * 84;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(fallT * 6 + i);
      ctx.fillStyle = confColors[i % confColors.length];
      ctx.fillRect(-3, -1.6, 6, 3.2);
      ctx.restore();
    }
  } else {
    // Clássica: laço flutuante girando suavemente + aceno duplo com coração
    const bowY = -68 - Math.abs(idleWave) * 5;
    drawMiniBow(0, bowY, 0.95 + Math.abs(idleWave) * 0.15, '#ff2a55', '#3b2430', '#ffe066');
    drawHeart(-24, -46 - (idleProgress * 22) % 22, 0.5, '#ff66b2');
  }
  ctx.restore();
}

function drawOutfitStanding(walkSwing) {
  const o = currentSkin.outfit;
  const isIdle = player.onGround && !player.onLadder && !player.attachedRope && Math.abs(player.vx) <= 20;
  const isJumping = !player.onGround && !player.onLadder && !player.attachedRope;
  const isSpecialIdle = isIdle && idleAnim.active;
  const idleProgress = isSpecialIdle ? Math.min(1, idleAnim.timer / idleAnim.duration) : 0;
  const idleWave = isSpecialIdle ? Math.sin(idleProgress * Math.PI * 6) : 0;
  const idleBounceAmp =
    o === 'sport' ? 6.5 :
    o === 'graduate' ? 5.2 :
    o === 'witch' ? 4.4 :
    o === 'cow' ? 2.4 :
    o === 'royal' ? 1.8 :
    o === 'ghost_spider' ? 3.2 : 3.5;
  const idleBounce = isSpecialIdle
    ? (o === 'sport'
        ? -Math.abs(Math.sin(idleProgress * Math.PI * 6)) * idleBounceAmp
        : -Math.abs(Math.sin(idleProgress * Math.PI * 4)) * idleBounceAmp)
    : 0;
  const idleBob = isIdle ? Math.sin(timeElapsed * 3.6) * 2.1 + idleBounce : 0;
  const climbLift = player.onLadder ? Math.sin(player.climbPhase) * 4.5 : 0;
  const ropeArmLift = player.attachedRope ? -7 : 0;
  const shootRecoilX = shootAnim.active ? -shootAnim.recoil * 4.5 : 0;
  const shootArmFwd = shootAnim.active ? shootAnim.recoil * 8.5 : 0;

  ctx.save();
  ctx.translate(shootRecoilX, idleBob);

  ctx.strokeStyle = currentSkin.stroke;
  ctx.lineWidth = 2.4;

  if (o === 'witch') {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-11, -24); ctx.lineTo(11, -24); ctx.lineTo(20, -4);
    ctx.quadraticCurveTo(0, -1, -20, -4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (o === 'royal') {
    ctx.fillStyle = '#be185d';
    ctx.beginPath();
    ctx.moveTo(-11, -25); ctx.lineTo(11, -25); ctx.lineTo(22, -2);
    ctx.lineTo(-22, -2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (o === 'graduate') {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-12, -25); ctx.lineTo(12, -25); ctx.lineTo(19, -3);
    ctx.lineTo(-19, -3);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  if (o === 'cow') {
    const tailSway = Math.sin(timeElapsed * 4.5) * 4;
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(11, -13);
    ctx.quadraticCurveTo(22 + tailSway * 0.4, -16, 23 + tailSway, -24);
    ctx.stroke();
    ctx.fillStyle = '#1f1b20';
    ctx.beginPath();
    ctx.ellipse(24 + tailSway, -26, 3.2, 5.2, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const legOffsetL = player.onLadder ? Math.sin(player.climbPhase) * 4.8 : walkSwing * 0.4;
  const legOffsetR = player.onLadder ? -Math.sin(player.climbPhase) * 4.8 : -walkSwing * 0.4;
  const jumpLegLift = isJumping ? (player.vy < 0 ? -3.5 : 1.5) : 0;

  ctx.fillStyle = o === 'cow' || o === 'sport' ? currentSkin.accent : currentSkin.body;
  ctx.beginPath(); ctx.ellipse(-7, -5 + legOffsetL + jumpLegLift, 5.5, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(7, -5 + legOffsetR + jumpLegLift * 0.7, 5.5, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const armBaseY = -18 + ropeArmLift + (isJumping && player.vy < 0 ? -5 : 0);
  ctx.fillStyle =
    o === 'witch' || o === 'graduate' ? currentSkin.dress :
    o === 'spider' ? currentSkin.body :
    currentSkin.shirt;
  ctx.beginPath(); ctx.ellipse(-13, armBaseY - walkSwing * 0.6 - climbLift * 0.4, 5.5, 4, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = currentSkin.body;
  ctx.beginPath(); ctx.arc(-16.5, armBaseY + 2 - walkSwing * 0.6 - climbLift * 0.4, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const idleArmX = isSpecialIdle
    ? (o === 'witch' ? 4 + idleWave * 4 : o === 'royal' ? -1 + idleWave * 1.5 : o === 'sport' ? 3 + idleWave * 5 : -3.5 + idleWave * 2.2)
    : 0;
  const idleArmY = isSpecialIdle
    ? (o === 'witch' ? -22 + Math.sin(idleProgress * Math.PI * 4) * 3 : o === 'royal' ? -12 : -16 + idleWave * 3.2)
    : 0;
  ctx.fillStyle =
    o === 'witch' || o === 'graduate' ? currentSkin.dress :
    o === 'spider' ? currentSkin.body :
    currentSkin.shirt;
  ctx.beginPath(); ctx.ellipse(13 + shootArmFwd * 0.55 + idleArmX * 0.5, armBaseY + walkSwing * 0.6 + climbLift * 0.4 + idleArmY * 0.5, 6.2, 4.2, isSpecialIdle ? -0.95 : 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = currentSkin.body;
  ctx.beginPath(); ctx.arc(16.5 + shootArmFwd + idleArmX, armBaseY + 2 + walkSwing * 0.6 + climbLift * 0.4 + idleArmY, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (shootAnim.active) {
    const shotKind = getSkinProjectileType(o);
    if (shotKind === 'wand') {
      ctx.strokeStyle = currentSkin.stroke;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(15 + shootArmFwd, armBaseY + 2); ctx.lineTo(27 + shootArmFwd, armBaseY - 4); ctx.stroke();
      drawStarShape(28 + shootArmFwd, armBaseY - 5, 5.5, 2.2, 5);
      ctx.fillStyle = currentSkin.accent; ctx.fill(); ctx.stroke();
    } else if (shotKind === 'spell') {
      ctx.fillStyle = currentSkin.color;
      ctx.strokeStyle = currentSkin.stroke;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(24 + shootArmFwd, armBaseY, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (shotKind === 'web') {
      ctx.strokeStyle = o === 'ghost_spider' ? '#38bdf8' : '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(16 + shootArmFwd, armBaseY + 1); ctx.lineTo(28 + shootArmFwd, armBaseY - 1); ctx.stroke();
    } else {
      drawMiniBow(22 + shootArmFwd, armBaseY + 1, 0.85 + shootAnim.recoil * 0.25, currentSkin.bow, currentSkin.stroke, currentSkin.accent);
    }
  }

  ctx.fillStyle = o === 'spider' ? currentSkin.body : currentSkin.shirt;
  drawRoundedRect(-11.5, -24, 23, 10, 5); ctx.fill(); ctx.stroke();

  if (o === 'sailor') {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-10, -21); ctx.lineTo(10, -21); ctx.lineTo(14.5, -8);
    ctx.quadraticCurveTo(0, -5, -14.5, -8); ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-11, -24); ctx.lineTo(0, -16); ctx.lineTo(11, -24); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(-2.5, -21, 5, 6);
  } else if (o === 'witch') {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-9, -22); ctx.lineTo(9, -22); ctx.lineTo(17, -6);
    ctx.quadraticCurveTo(0, -3, -17, -6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = currentSkin.accent;
    ctx.fillRect(-13, -11, 26, 2.8);
  } else if (o === 'royal') {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-9, -22); ctx.lineTo(9, -22); ctx.lineTo(19, -7);
    ctx.quadraticCurveTo(0, -4, -19, -7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.moveTo(-12, -14); ctx.lineTo(12, -14); ctx.lineTo(18, -7);
    ctx.quadraticCurveTo(0, -4, -18, -7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = currentSkin.accent;
    ctx.beginPath(); ctx.arc(0, -19, 2.6, 0, Math.PI * 2); ctx.fill();
  } else if (o === 'sport') {
    ctx.fillStyle = currentSkin.dress;
    drawRoundedRect(-12, -24, 24, 15, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = currentSkin.accent;
    ctx.fillRect(-11.5, -20, 4, 10);
    ctx.fillRect(7.5, -20, 4, 10);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -23); ctx.lineTo(0, -9); ctx.stroke();
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.4;
  } else if (o === 'cow') {
    ctx.fillStyle = currentSkin.dress;
    drawRoundedRect(-11, -16, 22, 9, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1f1b20';
    ctx.beginPath(); ctx.ellipse(-5, -19, 4.2, 2.8, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(6, -12, 4.8, 2.6, 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (o === 'ghost_spider') {
    ctx.fillStyle = currentSkin.shirt;
    drawRoundedRect(-11.5, -23, 23, 10, 4); ctx.fill(); ctx.stroke();
    drawSpiderWebOverlay(0, -23, 22, 9, currentSkin.accent);
    ctx.fillStyle = currentSkin.dress;
    drawRoundedRect(-11.5, -14, 23, 7, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = currentSkin.accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(10, -8); ctx.moveTo(10, -11); ctx.lineTo(-10, -8); ctx.stroke();
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.4;
  } else if (o === 'spider') {
    ctx.fillStyle = currentSkin.body;
    drawRoundedRect(-11.5, -23, 23, 10, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b24';
    ctx.beginPath(); ctx.arc(0, -18, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = currentSkin.dress;
    drawRoundedRect(-12, -14, 24, 7, 3); ctx.fill(); ctx.stroke();
  } else if (o === 'graduate') {
    ctx.fillStyle = currentSkin.dress;
    drawRoundedRect(-12.5, -24, 25, 17, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(0, -17); ctx.lineTo(6, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = currentSkin.bow;
    ctx.beginPath(); ctx.moveTo(-2.5, -20); ctx.lineTo(2.5, -20); ctx.lineTo(0, -13); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = currentSkin.dress;
    ctx.beginPath();
    ctx.moveTo(-10, -21); ctx.lineTo(10, -21); ctx.lineTo(14.5, -8);
    ctx.quadraticCurveTo(0, -5, -14.5, -8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = currentSkin.accent;
    ctx.beginPath(); ctx.arc(-4.5, -17, 1.8, 0, Math.PI * 2); ctx.arc(4.5, -17, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  const earWiggle = isIdle ? Math.sin(timeElapsed * 2.8) * 0.08 : 0;
  ctx.fillStyle = currentSkin.body;
  ctx.save(); ctx.translate(-12, -50); ctx.rotate(-0.22 + earWiggle);
  ctx.beginPath(); ctx.ellipse(0, 0, 5.8, 9.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(12, -50); ctx.rotate(0.22 - earWiggle);
  ctx.beginPath(); ctx.ellipse(0, 0, 5.8, 9.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();

  if (o === 'cow') {
    ctx.fillStyle = currentSkin.accent;
    ctx.beginPath(); ctx.ellipse(-12, -49, 2.4, 4.5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -49, 2.4, 4.5, 0.2, 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = currentSkin.body;
  ctx.beginPath(); ctx.ellipse(0, -37, 20.5, 16.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (o === 'cow') {
    ctx.fillStyle = '#1f1b20';
    ctx.beginPath(); ctx.ellipse(-15, -43, 5.5, 4.5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, -36, 5.2, 6, 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (o === 'spider') {
    drawSpiderWebOverlay(0, -52, 34, 26, 'rgba(65, 10, 26, 0.65)');
  } else if (o === 'ghost_spider') {
    ctx.strokeStyle = currentSkin.shirt;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(-8.5, -37, 6.2, 4.2, -0.25, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(8.5, -37, 6.2, 4.2, 0.25, 0, Math.PI * 2); ctx.stroke();
  }

  const whiskerTwitch = isIdle ? Math.sin(timeElapsed * 5.2) * 1.2 : 0;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-22, -39 + whiskerTwitch * 0.5); ctx.lineTo(-14, -38);
  ctx.moveTo(-22, -34.5); ctx.lineTo(-14, -34.5);
  ctx.moveTo(-21, -30 - whiskerTwitch * 0.5); ctx.lineTo(-13.5, -31.5);
  ctx.moveTo(22, -39 + whiskerTwitch * 0.5); ctx.lineTo(14, -38);
  ctx.moveTo(22, -34.5); ctx.lineTo(14, -34.5);
  ctx.moveTo(21, -30 - whiskerTwitch * 0.5); ctx.lineTo(13.5, -31.5);
  ctx.stroke();

  if (o === 'spider' || o === 'ghost_spider') {
    ctx.fillStyle = o === 'spider' ? '#cbd5e1' : '#ffffff';
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-8.5, -37, 5.2, 3.3, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(8.5, -37, 5.2, 3.3, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (deathAnim.active) {
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-9.5, -40); ctx.lineTo(-4.5, -35); ctx.moveTo(-4.5, -40); ctx.lineTo(-9.5, -35);
    ctx.moveTo(4.5, -40); ctx.lineTo(9.5, -35); ctx.moveTo(9.5, -40); ctx.lineTo(4.5, -35);
    ctx.stroke();
  } else if (isSpecialIdle) {
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-7, -37.2, 3.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -37.2, 3.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.fillStyle = currentSkin.nose;
    ctx.beginPath(); ctx.ellipse(0, -34, 3.2, 2.1, 0, 0, Math.PI * 2); ctx.fill();
    drawSkinIdleSpecial(o, idleProgress, idleWave);
  } else if (player.isBlinking) {
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-10, -38); ctx.lineTo(-4, -38);
    ctx.moveTo(4, -38); ctx.lineTo(10, -38);
    ctx.stroke();
  } else {
    ctx.fillStyle = currentSkin.stroke;
    ctx.beginPath(); ctx.ellipse(-7, -38, 2.3, 3.1, 0, 0, Math.PI * 2); ctx.ellipse(7, -38, 2.3, 3.1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = currentSkin.nose;
    ctx.beginPath(); ctx.ellipse(0, -34, 3.2, 2.1, 0, 0, Math.PI * 2); ctx.fill();
  }

  if (o === 'witch') {
    drawWitchHat(0, -54, currentSkin.dress, currentSkin.accent, currentSkin.stroke);
  } else if (o === 'royal') {
    drawCrown(0, -54, currentSkin.accent, currentSkin.stroke);
    drawMiniBow(-14.5, -48, 0.95, currentSkin.bow, currentSkin.stroke);
  } else if (o === 'sport') {
    ctx.fillStyle = currentSkin.shirt;
    drawRoundedRect(-18, -47, 36, 5.5, 2.5); ctx.fill(); ctx.stroke();
  } else if (o === 'cow') {
    drawCowHorns(0, -52, currentSkin.stroke);
    drawMiniBow(-13.5, -47, 1.15, currentSkin.bow, currentSkin.stroke);
  } else if (o === 'ghost_spider') {
    drawMiniBow(-13.5, -48, 1.15, currentSkin.bow, currentSkin.stroke, currentSkin.shirt);
  } else if (o === 'graduate') {
    drawGraduationCap(0, -55, currentSkin.dress, currentSkin.accent, currentSkin.stroke);
    drawMiniBow(-13.5, -47, 1.0, currentSkin.bow, currentSkin.stroke);
  } else {
    drawMiniBow(-14.5, -48, 1.15, currentSkin.bow, currentSkin.stroke);
  }

  ctx.restore();
}

function drawPlayerFourLegs(walkSwing) {
  const o = currentSkin.outfit;
  const isCrawling = player.onGround && Math.abs(player.vx) > 20;
  const crawlBob = isCrawling ? Math.sin(player.crawlPhase) * 2.2 : 0;
  const crawlStride = isCrawling ? Math.sin(player.crawlPhase) * 5.2 : walkSwing * 0.65;

  ctx.save();
  ctx.translate(0, crawlBob);

  ctx.strokeStyle = currentSkin.stroke;
  ctx.lineWidth = 2.4;

  const tailWave = isCrawling ? Math.cos(player.crawlPhase) * 3.8 : 0;
  ctx.fillStyle = currentSkin.body;
  ctx.beginPath(); ctx.arc(-19, -15 + tailWave * 0.4, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = o === 'sport' ? currentSkin.accent : currentSkin.body;
  ctx.beginPath(); ctx.ellipse(-12 - crawlStride * 0.45, -5.5 - crawlStride * 0.4, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-9 + crawlStride * 0.45, -5.5 + crawlStride * 0.4, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.beginPath(); ctx.ellipse(12 + crawlStride * 0.45, -5.5 + crawlStride * 0.4, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(15 - crawlStride * 0.45, -5.5 - crawlStride * 0.4, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = currentSkin.shirt;
  drawRoundedRect(-16, -21, 30, 13, 7); ctx.fill(); ctx.stroke();

  ctx.fillStyle = currentSkin.dress;
  ctx.beginPath();
  ctx.moveTo(-14, -19); ctx.lineTo(10, -19); ctx.lineTo(12, -9); ctx.lineTo(-16, -9);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  if (o === 'royal' || o === 'witch') {
    ctx.fillStyle = currentSkin.accent;
    ctx.fillRect(-15, -11, 28, 2.2);
  } else {
    ctx.fillStyle = currentSkin.accent;
    ctx.beginPath(); ctx.arc(-3, -14.5, 1.6, 0, Math.PI * 2); ctx.arc(4, -14.5, 1.6, 0, Math.PI * 2); ctx.fill();
  }

  const earCrawl = isCrawling ? Math.sin(player.crawlPhase) * 0.14 : 0;
  ctx.fillStyle = currentSkin.body;
  ctx.save(); ctx.translate(6, -33); ctx.rotate(-0.45 + earCrawl);
  ctx.beginPath(); ctx.ellipse(0, 0, 9.2, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(17, -31); ctx.rotate(-0.25 - earCrawl);
  ctx.beginPath(); ctx.ellipse(0, 0, 8.8, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();

  ctx.fillStyle = currentSkin.body;
  ctx.beginPath(); ctx.ellipse(16, -21, 16.5, 13.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(4, -22); ctx.lineTo(11, -21);
  ctx.moveTo(4, -18.5); ctx.lineTo(11, -18.5);
  ctx.moveTo(23, -22); ctx.lineTo(31, -21);
  ctx.moveTo(23, -18.5); ctx.lineTo(31, -18.5);
  ctx.stroke();

  if (player.isBlinking) {
    ctx.strokeStyle = currentSkin.stroke;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(9.5, -22); ctx.lineTo(14.5, -22);
    ctx.moveTo(19.5, -22); ctx.lineTo(24.5, -22);
    ctx.stroke();
  } else {
    ctx.fillStyle = currentSkin.stroke;
    ctx.beginPath(); ctx.ellipse(12, -22, 2.1, 2.8, 0, 0, Math.PI * 2); ctx.ellipse(22, -22, 2.1, 2.8, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = currentSkin.nose;
  ctx.beginPath(); ctx.ellipse(17, -18.5, 2.9, 1.9, 0, 0, Math.PI * 2); ctx.fill();

  if (o === 'witch') {
    drawWitchHat(16, -36, currentSkin.dress, currentSkin.accent, currentSkin.stroke);
  } else if (o === 'royal') {
    drawCrown(16, -36, currentSkin.accent, currentSkin.stroke);
  } else if (o === 'cow') {
    drawCowHorns(16, -34, currentSkin.stroke);
  } else if (o === 'graduate') {
    drawGraduationCap(16, -36, currentSkin.dress, currentSkin.accent, currentSkin.stroke);
  } else {
    drawMiniBow(8.5, -29.5, 1.0, currentSkin.bow, currentSkin.stroke);
  }

  ctx.restore();
}


let lastHudRenderKey = '';
function updateHudBar(collectedApples) {
  const hudBar = document.getElementById('hk-hud-bar');
  if (!hudBar) return;

  const shouldHide = gameState === 'lobby' || gameState === 'exited';
  hudBar.classList.toggle('hidden', shouldHide);
  if (shouldHide) return;

  const totalApples = apples.length;
  const stageText = `(${levels[levelIndex].shortName})`;
  const renderKey = `${player.hp}|${currentSkin.id}|${collectedApples}/${totalApples}|${score}|${levelIndex}`;
  if (renderKey === lastHudRenderKey) return;
  lastHudRenderKey = renderKey;

  const applesEl = document.getElementById('hud-apples');
  const starsEl = document.getElementById('hud-stars');
  const stageEl = document.getElementById('hud-stage');
  const livesEl = document.getElementById('hk-hud-lives');

  if (applesEl) {
    applesEl.textContent = `${collectedApples}/${totalApples}`;
    if (applesEl.parentElement) {
      applesEl.parentElement.classList.remove('hk-hud-pop');
      void applesEl.parentElement.offsetWidth;
      applesEl.parentElement.classList.add('hk-hud-pop');
    }
  }
  if (starsEl) starsEl.textContent = String(score);
  if (stageEl) stageEl.textContent = stageText;

  if (livesEl) {
    const faceSvg = buildSkinHeadSVG(currentSkin);
    let livesHtml = '';
    for (let i = 0; i < 3; i++) {
      const stateClass = i < player.hp ? 'is-full' : 'is-lost';
      livesHtml += `<span class="hk-hud-life-face ${stateClass}" aria-label="${i < player.hp ? 'Vida cheia' : 'Vida perdida'}">${faceSvg}</span>`;
    }
    livesEl.innerHTML = livesHtml;
  }
}

function draw() {
  if (!canvas || !ctx) return;
  if (gameState === 'exited') { drawExitedScreen(); return; }

  ctx.save();
  if (shakeTime > 0) {
    const sx = (Math.random() - 0.5) * 2 * shakeMagnitude;
    const sy = (Math.random() - 0.5) * 2 * shakeMagnitude;
    ctx.translate(sx, sy);
  }

  ctx.clearRect(-20, -20, canvas.width + 40, canvas.height + 40);
  drawBackground(levels[levelIndex].theme);

  for (const l of ladders) {
    ctx.fillStyle = 'rgba(20, 6, 18, 0.28)';
    drawRoundedRect(l.x + 5, l.y + 4, l.w - 4, l.h, 8);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 133, 179, 0.22)';
    drawRoundedRect(l.x + 2, l.y, l.w - 4, l.h, 8);
    ctx.fill();

    const railG = ctx.createLinearGradient(l.x, 0, l.x + l.w, 0);
    railG.addColorStop(0, '#ff9ec8');
    railG.addColorStop(0.5, '#ff5c9f');
    railG.addColorStop(1, '#9e2857');
    ctx.fillStyle = railG;
    ctx.strokeStyle = '#6b1439';
    ctx.lineWidth = 1.6;
    drawRoundedRect(l.x + 3, l.y, 7, l.h, 3); ctx.fill(); ctx.stroke();
    drawRoundedRect(l.x + l.w - 10, l.y, 7, l.h, 3); ctx.fill(); ctx.stroke();

    for (let ry = l.y + 14; ry < l.y + l.h - 4; ry += 22) {
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      drawRoundedRect(l.x + 7, ry + 2, l.w - 14, 6, 3);
      ctx.fill();

      ctx.fillStyle = '#fff3f9';
      drawRoundedRect(l.x + 7, ry, l.w - 14, 6, 3);
      ctx.fill();
      ctx.strokeStyle = '#c43a77';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (Math.floor((ry - l.y) / 22) % 2 === 0) {
        drawMiniBow(l.x + l.w / 2, ry + 3, 0.65, currentSkin.bow, '#5a1e38');
      }
    }
    drawMiniBow(l.x + l.w / 2, l.y - 2, 0.9, currentSkin.bow, '#5a1e38');
  }

  for (const r of ropes) {
    const nodes = r.nodes;
    const tip = getRopeTip(r);

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.lineWidth = 9.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(nodes[0].x + 3.5, nodes[0].y + 4.5);
    for (let i = 1; i < nodes.length - 1; i++) {
      const mx = (nodes[i].x + nodes[i + 1].x) * 0.5 + 3.5;
      const my = (nodes[i].y + nodes[i + 1].y) * 0.5 + 4.5;
      ctx.quadraticCurveTo(nodes[i].x + 3.5, nodes[i].y + 4.5, mx, my);
    }
    ctx.lineTo(tip.x + 3.5, tip.y + 4.5);
    ctx.stroke();

    const ropeG = ctx.createLinearGradient(r.anchorX - 30, 0, r.anchorX + 30, 0);
    ropeG.addColorStop(0, '#c94b86');
    ropeG.addColorStop(0.5, '#ff9ec9');
    ropeG.addColorStop(1, '#a9346d');
    ctx.strokeStyle = ropeG;
    ctx.lineWidth = 7.2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    for (let i = 1; i < nodes.length - 1; i++) {
      const mx = (nodes[i].x + nodes[i + 1].x) * 0.5;
      const my = (nodes[i].y + nodes[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, mx, my);
    }
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 244, 250, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    for (let i = 1; i < nodes.length - 1; i++) {
      const mx = (nodes[i].x + nodes[i + 1].x) * 0.5;
      const my = (nodes[i].y + nodes[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, mx, my);
    }
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ffe1f0';
    ctx.strokeStyle = '#751743';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(r.anchorX, r.anchorY, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawMiniBow(r.anchorX, r.anchorY, 0.9, currentSkin.bow, '#4f122f');

    ctx.fillStyle = '#ffe066';
    ctx.strokeStyle = '#854d0e';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(tip.x, tip.y, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawMiniBow(tip.x, tip.y - 2, 0.78, currentSkin.bow, '#4f122f');
  }

  for (const p of platforms) {
    if (p.type === 'ground') {
      const groundShade = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      groundShade.addColorStop(0, 'rgba(255,214,234,0.16)');
      groundShade.addColorStop(0.28, 'rgba(85,18,52,0.12)');
      groundShade.addColorStop(1, 'rgba(42,6,26,0.58)');

      ctx.fillStyle = groundPattern || '#b55686';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = groundShade;
      ctx.fillRect(p.x, p.y, p.w, p.h);

      const turfG = ctx.createLinearGradient(0, p.y - 2, 0, p.y + 18);
      turfG.addColorStop(0, '#ffe3f1');
      turfG.addColorStop(0.55, '#ff8fc4');
      turfG.addColorStop(1, '#cf3e83');
      ctx.fillStyle = turfG;
      ctx.fillRect(p.x, p.y, p.w, 16);

      ctx.fillStyle = '#fff5fa';
      ctx.fillRect(p.x, p.y, p.w, 3);

      for (let gx = p.x + 8; gx < p.x + p.w - 8; gx += 26) {
        ctx.fillStyle = '#cf3e83';
        ctx.beginPath();
        ctx.moveTo(gx, p.y + 15);
        ctx.lineTo(gx + 6, p.y + 23);
        ctx.lineTo(gx + 13, p.y + 15);
        ctx.closePath();
        ctx.fill();

        if ((gx / 26) % 2 === 0) {
          ctx.fillStyle = 'rgba(255,245,250,0.8)';
          ctx.beginPath();
          ctx.arc(gx + 6.5, p.y + 8, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.strokeStyle = '#631339';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
    } else if (p.type === 'moving') {
      ctx.fillStyle = 'rgba(20, 6, 18, 0.34)';
      drawRoundedRect(p.x + 3, p.y + 6, p.w, p.h, 8);
      ctx.fill();

      const mg = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      mg.addColorStop(0, '#ffd4e9');
      mg.addColorStop(0.5, '#ff73b6');
      mg.addColorStop(1, '#b8256c');
      ctx.fillStyle = mg;
      drawRoundedRect(p.x, p.y, p.w, p.h, 7);
      ctx.fill();

      ctx.save();
      drawRoundedRect(p.x, p.y, p.w, p.h, 7);
      ctx.clip();
      ctx.fillStyle = 'rgba(255,245,250,0.28)';
      for (let sx = p.x - 16; sx < p.x + p.w + 16; sx += 22) {
        ctx.beginPath();
        ctx.moveTo(sx, p.y + p.h);
        ctx.lineTo(sx + 9, p.y);
        ctx.lineTo(sx + 16, p.y);
        ctx.lineTo(sx + 7, p.y + p.h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.fillStyle = '#fff5fa';
      drawRoundedRect(p.x + 5, p.y + 2, p.w - 10, 4, 2);
      ctx.fill();
      ctx.strokeStyle = '#6e113d';
      ctx.lineWidth = 2.2;
      drawRoundedRect(p.x, p.y, p.w, p.h, 7);
      ctx.stroke();

      ctx.fillStyle = '#ffe066';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.2;
      for (const rx of [p.x + 11, p.x + p.w - 11]) {
        ctx.beginPath(); ctx.arc(rx, p.y + p.h / 2, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else {
      ctx.fillStyle = 'rgba(20, 6, 18, 0.34)';
      drawRoundedRect(p.x + 4, p.y + 6, p.w, p.h, 6);
      ctx.fill();

      ctx.fillStyle = brickPattern || '#d84f8e';
      drawRoundedRect(p.x, p.y, p.w, p.h, 5);
      ctx.fill();

      const depthG = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      depthG.addColorStop(0, 'rgba(255,245,250,0.34)');
      depthG.addColorStop(0.3, 'rgba(255,255,255,0)');
      depthG.addColorStop(1, 'rgba(58,8,34,0.4)');
      ctx.fillStyle = depthG;
      drawRoundedRect(p.x, p.y, p.w, p.h, 5);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,240,248,0.65)';
      ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 3.5);
      ctx.strokeStyle = '#5e1036';
      ctx.lineWidth = 2.2;
      drawRoundedRect(p.x, p.y, p.w, p.h, 5);
      ctx.stroke();

      if (p.solid) {
        const capG = ctx.createLinearGradient(0, p.y - 2, 0, p.y + 12);
        capG.addColorStop(0, '#fff0f7');
        capG.addColorStop(0.6, '#ff8ac2');
        capG.addColorStop(1, '#c9387d');
        ctx.fillStyle = capG;
        drawRoundedRect(p.x - 2, p.y - 2, p.w + 4, 12, 4);
        ctx.fill();
        ctx.strokeStyle = '#5e1036';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,245,250,0.45)';
        ctx.fillRect(p.x + 6, p.y + p.h - 10, p.w - 12, 4);
        drawMiniBow(p.x + 28, p.y + 4, 0.85, currentSkin.bow, '#4f122f');
        drawMiniBow(p.x + p.w - 28, p.y + 4, 0.85, currentSkin.bow, '#4f122f');
        drawMiniBow(p.x + p.w / 2, p.y + p.h / 2, 0.92, currentSkin.bow, '#4f122f');
      }
    }
  }

  if (lava) drawPinkLava(lava);

  const collectedApples = apples.filter((a) => a.collected).length;
  const goalUnlocked = collectedApples === apples.length;
  const poleG = ctx.createLinearGradient(goal.x, 0, goal.x + 8, 0);
  poleG.addColorStop(0, '#ffeaa7');
  poleG.addColorStop(0.5, '#ffd43b');
  poleG.addColorStop(1, '#b8860b');
  ctx.fillStyle = poleG;
  ctx.fillRect(goal.x + 14, goal.y, 8, goal.h);
  ctx.strokeStyle = '#5c4100';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(goal.x + 14, goal.y, 8, goal.h);
  ctx.fillStyle = goalUnlocked ? '#2ecc71' : '#9aa0a6';
  ctx.beginPath();
  ctx.moveTo(goal.x + 22, goal.y + 4);
  ctx.lineTo(goal.x + 56, goal.y + 18);
  ctx.lineTo(goal.x + 22, goal.y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1b4332';
  ctx.stroke();

  if (goalUnlocked) {
    ctx.fillStyle = 'rgba(46, 204, 113, 0.25)';
    ctx.beginPath();
    ctx.arc(goal.x + 18, goal.y + 20, 26 + Math.sin(timeElapsed * 6) * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  apples.forEach((a, idx) => {
    if (a.collected) return;
    const floatY = a.y + Math.sin(timeElapsed * 3.8 + idx) * 4.5;
    if (sprites.apple) {
      ctx.drawImage(sprites.apple, a.x - 16, floatY - 16, 32, 32);
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(a.x, a.y + 18, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 80, 120, 0.24)';
      ctx.beginPath(); ctx.arc(a.x, floatY, 19, 0, Math.PI * 2); ctx.fill();

      const ag = ctx.createRadialGradient(a.x - 5, floatY - 5, 2, a.x, floatY, 15);
      ag.addColorStop(0, '#ff859d'); ag.addColorStop(0.6, '#e62246'); ag.addColorStop(1, '#990d27');
      ctx.fillStyle = ag;
      ctx.strokeStyle = '#6e071a';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(a.x, floatY, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.beginPath(); ctx.ellipse(a.x - 5.5, floatY - 5.5, 4.2, 2.3, -0.5, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#5c3317'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(a.x, floatY - 12); ctx.quadraticCurveTo(a.x + 2, floatY - 21, a.x + 6, floatY - 22); ctx.stroke();

      ctx.fillStyle = '#40c057'; ctx.strokeStyle = '#1b5e20'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(a.x + 7, floatY - 17, 6.5, 3.8, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  });

  for (const e of enemies) {
    if (!e.alive) continue;
    if (sprites.enemy) ctx.drawImage(sprites.enemy, e.x, e.y, e.w, e.h);
    else if (e.kind === 'koopa') drawKoopa(e);
    else if (e.kind === 'beetle') drawBeetle(e);
    else if (e.kind === 'jelly') drawJelly(e);
    else if (e.kind === 'crab') drawCrab(e);
    else drawGoomba(e);
  }

  for (const proj of projectiles) {
    drawHelloKittyProjectile(proj);
  }

  for (const imp of projectileImpacts) {
    drawProjectileImpact(imp);
  }

  for (const fx of jumpEffects) {
    const t = Math.max(0, fx.life / fx.maxLife);
    ctx.save();
    ctx.globalAlpha = t * 0.85;
    ctx.strokeStyle = fx.isDouble ? '#ffe066' : '#ffffff';
    ctx.lineWidth = fx.isDouble ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.ellipse(fx.x, fx.y - 2, fx.radius * 1.45, fx.radius * 0.45, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  for (const pt of particles) {
    ctx.globalAlpha = Math.max(0, pt.life / 0.45);
    ctx.fillStyle = pt.color;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  const blink = player.invulnTimer > 0 && Math.floor(player.invulnTimer * 14) % 2 === 0;
  if (!blink) {
    const isMovingHoriz = Math.abs(player.vx) > 20 && player.onGround && !player.onLadder;
    const walkSwing = isMovingHoriz ? Math.sin(timeElapsed * 15) * 4.2 : 0;

    if (deathAnim.active) {
      ctx.save();
      ctx.globalAlpha = deathAnim.alpha;
      ctx.translate(deathAnim.x, deathAnim.y + 24);
      ctx.rotate(deathAnim.rot);
      ctx.scale(player.facing, 1);
      drawOutfitStanding(0);
      ctx.restore();
      ctx.globalAlpha = 1;
    } else if (sprites.player) {
      const cx = player.x + player.w / 2;
      const bottom = player.y + player.h;
      ctx.save();
      ctx.translate(cx, bottom);
      ctx.scale(player.facing * player.scaleX, player.scaleY);
      ctx.drawImage(sprites.player, -player.w / 2, -player.h, player.w, player.h);
      ctx.restore();
    } else {
      const cx = player.x + player.w / 2;
      const bottom = player.y + player.h;
      let spawnScale = 1;
      let spawnLift = 0;
      let spawnSpin = 0;
      if (spawnAnim.active) {
        const p = Math.min(1, spawnAnim.timer / spawnAnim.duration);
        spawnScale = 0.25 + 0.75 * p + Math.sin(p * Math.PI) * 0.16;
        spawnLift = (1 - p) * -28;
        spawnSpin = (1 - p) * (Math.PI * 2) * 0.35;
      }

      if (!player.onLadder && !player.attachedRope) {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(cx, bottom + 2, (player.crouching ? 24 : 18) * spawnScale, 5 * spawnScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(cx, bottom + spawnLift);
      ctx.rotate(player.ropeSwingAngle + spawnSpin);
      const lean = !player.onGround && !player.onLadder && !player.attachedRope ? Math.max(-0.18, Math.min(0.18, player.vx * 0.0005)) : 0;
      ctx.rotate(lean);
      ctx.scale(player.facing * player.scaleX * spawnScale, player.scaleY * spawnScale);
      if (player.crouching && !player.onLadder && !player.attachedRope) drawPlayerFourLegs(walkSwing);
      else drawOutfitStanding(walkSwing);
      ctx.restore();
    }
  }

  updateHudBar(collectedApples);

  ctx.restore();

  if (gameState === 'gameover') {
    drawGameOverScreen();
  } else if (gameState === 'victory') {
    drawOverlay('Você venceu!', `Pontuação final: ${score}  •  Clique em Lobby para jogar novamente`);
  }
}

let lastTime = 0;
function loop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05) || 0;
  lastTime = timestamp;
  update(dt);
  draw();
  
// Controles touch minimalistas para celular e tablet (esquerda, direita, agachar, subir escada, pular, atirar)
(function initTouchControls() {
  if (typeof document === 'undefined') return;

  const touchControlsEl = document.getElementById('touch-controls');
  const btnUp = document.getElementById('btn-touch-up');
  const btnLeft = document.getElementById('btn-touch-left');
  const btnRight = document.getElementById('btn-touch-right');
  const btnCrouch = document.getElementById('btn-touch-crouch');
  const btnJump = document.getElementById('btn-touch-jump');
  const btnShoot = document.getElementById('btn-touch-shoot');

  if (!touchControlsEl || !btnLeft || !btnRight || !btnCrouch || !btnJump || !btnShoot) return;

  const activePointers = new Map();

  function syncTouchHudVisibility() {
    const inGameplay = gameState === 'playing' && !deathAnim.active;
    touchControlsEl.classList.toggle('is-hidden-for-lobby', !inGameplay);
  }

  function setPressed(btn, pressed) {
    btn.classList.toggle('is-pressed', pressed);
  }

  function bindHoldButton(btn, keyCode) {
    const release = (e) => {
      if (e && e.pointerId !== undefined) activePointers.delete(e.pointerId);
      keys[keyCode] = false;
      setPressed(btn, false);
    };

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, btn);
      keys[keyCode] = true;
      setPressed(btn, true);
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
  }

  bindHoldButton(btnLeft, 'ArrowLeft');
  bindHoldButton(btnRight, 'ArrowRight');
  bindHoldButton(btnCrouch, 'ArrowDown');

  if (btnUp) {
    const releaseUp = (e) => {
      if (e && e.pointerId !== undefined) activePointers.delete(e.pointerId);
      keys['ArrowUp'] = false;
      setPressed(btnUp, false);
    };
    btnUp.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btnUp.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, btnUp);
      setPressed(btnUp, true);
      if (gameState === 'playing' && !deathAnim.active) {
        const nearLadder = typeof ladders !== 'undefined' && ladders.some((l) =>
          player.x + player.w > l.x + 4 &&
          player.x < l.x + l.w - 4 &&
          player.y + player.h > l.y - 6 &&
          player.y < l.y + l.h + 6
        );
        if (player.onLadder || nearLadder) {
          keys['ArrowUp'] = true;
        }
      }
    });
    btnUp.addEventListener('pointerup', releaseUp);
    btnUp.addEventListener('pointercancel', releaseUp);
    btnUp.addEventListener('lostpointercapture', releaseUp);
  }

  const releaseJump = (e) => {
    if (e && e.pointerId !== undefined) activePointers.delete(e.pointerId);
    setPressed(btnJump, false);
  };
  btnJump.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    btnJump.setPointerCapture(e.pointerId);
    activePointers.set(e.pointerId, btnJump);
    setPressed(btnJump, true);
    if (gameState === 'playing' && !deathAnim.active) {
      jumpJustPressed = true;
    }
  });
  btnJump.addEventListener('pointerup', releaseJump);
  btnJump.addEventListener('pointercancel', releaseJump);
  btnJump.addEventListener('lostpointercapture', releaseJump);

  btnShoot.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    btnShoot.setPointerCapture(e.pointerId);
    setPressed(btnShoot, true);
    if (gameState === 'playing' && !deathAnim.active) {
      triggerHelloKittyShot();
    }
  });
  const releaseShoot = () => setPressed(btnShoot, false);
  btnShoot.addEventListener('pointerup', releaseShoot);
  btnShoot.addEventListener('pointercancel', releaseShoot);
  btnShoot.addEventListener('lostpointercapture', releaseShoot);

  const origUpdateHudBar = typeof updateHudBar === 'function' ? updateHudBar : null;
  if (origUpdateHudBar) {
    window.updateHudBar = function(collectedApples) {
      origUpdateHudBar(collectedApples);
      syncTouchHudVisibility();
    };
    updateHudBar = window.updateHudBar;
  }
  syncTouchHudVisibility();
})();

requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
