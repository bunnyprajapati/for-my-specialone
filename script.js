/* =====================================================================
   1. CONFIG — Secret name & ASCII text
   ===================================================================== */
const CONFIG = {
  SECRET_NAME: 'FOR YOU',
  ASCII_NAME:  'TANNU'
};

const INSTAGRAM_USERNAME = '_bunny.2571_';

const wordmarkEl = document.getElementById('wordmark');
if (wordmarkEl) wordmarkEl.textContent = CONFIG.SECRET_NAME;

/* =====================================================================
   2. STORY MODE CONTROLLER + AUDIO SYNC (PLAYS ON SLIDE 2: ASCII EYES)
   ===================================================================== */
const slides = [...document.querySelectorAll('.slide')];
const bars = [...document.querySelectorAll('.s-bar')];
const storyPrev = document.getElementById('storyPrev');
const storyNext = document.getElementById('storyNext');
const storyLabel = document.getElementById('storyLabel');

const eyesAudio = document.getElementById('eyesAudio');
const audioToggle = document.getElementById('audioToggle');
const audioState = document.getElementById('audioState');

let currentSlide = 0;
let userMuted = false;

function startEyesMusic() {
  if (!eyesAudio || userMuted) return;
  if (eyesAudio.paused) {
    eyesAudio.volume = 0;
    eyesAudio.play().then(() => {
      audioToggle.classList.remove('hidden');
      let v = 0;
      const fade = setInterval(() => {
        v = Math.min(0.65, v + 0.05);
        eyesAudio.volume = v;
        if (v >= 0.65) clearInterval(fade);
      }, 120);
    }).catch(() => {});
  }
}

audioToggle?.addEventListener('click', () => {
  if (!eyesAudio) return;
  if (eyesAudio.paused) {
    userMuted = false;
    eyesAudio.play();
    audioState.textContent = 'ON';
  } else {
    userMuted = true;
    eyesAudio.pause();
    audioState.textContent = 'OFF';
  }
});

function goToSlide(index) {
  currentSlide = Math.max(0, Math.min(slides.length - 1, index));

  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  bars.forEach((b, i) => {
    b.classList.toggle('done', i < currentSlide);
    b.classList.toggle('active', i === currentSlide);
  });

  if (storyPrev) storyPrev.disabled = currentSlide === 0;
  if (storyNext) {
    storyNext.disabled = currentSlide === slides.length - 1;
    storyNext.textContent = currentSlide === slides.length - 1 ? 'Done ✓' : 'Next →';
  }
  if (storyLabel) {
    storyLabel.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }

  if (currentSlide === 0) redrawRibbon();
  if (currentSlide === 1) startEyesMusic();
}

storyPrev?.addEventListener('click', () => goToSlide(currentSlide - 1));
storyNext?.addEventListener('click', () => goToSlide(currentSlide + 1));

window.addEventListener('keydown', (e) => {
  if (!document.getElementById('curtain').classList.contains('hidden')) return;
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
});

document.getElementById('enterBtn')?.addEventListener('click', () => {
  document.getElementById('curtain').classList.add('hidden');
  if (eyesAudio) {
    eyesAudio.play().then(() => eyesAudio.pause()).catch(() => {});
  }
  goToSlide(0);
});

/* =====================================================================
   3. LOOPWELL-STYLE BOUQUET SLIDER (SLIDE 1)
   ===================================================================== */
const BOUQUETS = [
  { src: 'assets/roses.png',      label: 'Roses',      eyebrow: '01 — <em>crochet roses</em>',      theme: 'dark',  bg: 'radial-gradient(circle at 55% 48%, #9b2d43 0%, #631424 55%, #3d0a15 100%)' },
  { src: 'assets/bouquet.png',    label: 'Bouquet',    eyebrow: '02 — <em>mixed blooms</em>',       theme: 'light', bg: 'radial-gradient(circle at 55% 48%, #f7dce1 0%, #ecc0c9 55%, #dfb0ba 100%)' },
  { src: 'assets/daisies.png',    label: 'Daisies',    eyebrow: '03 — <em>sunday in a stitch</em>', theme: 'light', bg: 'radial-gradient(circle at 55% 48%, #f4f0e4 0%, #e6dfcc 55%, #d6cdb6 100%)' },
  { src: 'assets/sunflowers.png', label: 'Sunflowers', eyebrow: '04 — <em>golden stems</em>',       theme: 'light', bg: 'radial-gradient(circle at 55% 48%, #f8e2a6 0%, #f0cd78 55%, #e2b859 100%)' },
  { src: 'assets/lavender.png',   label: 'Lavender',   eyebrow: '05 — <em>a calm to hold</em>',     theme: 'dark',  bg: 'radial-gradient(circle at 55% 48%, #8f6eb5 0%, #6a4c93 55%, #49316b 100%)' }
];

const heroEl = document.getElementById('hero');
const bouquetImg = document.getElementById('bouquetImg');
const heroWatermark = document.getElementById('heroWatermark');
const heroEyebrow = document.getElementById('heroEyebrow');
const slideCounter = document.getElementById('slideCounter');
const ribbonPath = document.querySelector('.ribbon-path');

let bIdx = 0;
let isSliding = false;

function redrawRibbon() {
  if (!ribbonPath) return;
  ribbonPath.classList.remove('drawn');
  void ribbonPath.offsetWidth;
  ribbonPath.classList.add('drawn');
}

function goBouquet(index, dir = 1) {
  if (!bouquetImg || !heroEl || isSliding) return;
  isSliding = true;

  bIdx = (index + BOUQUETS.length) % BOUQUETS.length;
  const item = BOUQUETS[bIdx];

  const outClass = dir >= 0 ? 'slide-out-left' : 'slide-out-right';
  const prepClass = dir >= 0 ? 'prep-in-right' : 'prep-in-left';
  const wmOutClass = dir >= 0 ? 'swapping-left' : 'swapping-right';

  bouquetImg.style.animation = 'none';
  bouquetImg.classList.add(outClass);
  if (heroWatermark) heroWatermark.classList.add(wmOutClass);

  setTimeout(() => {
    bouquetImg.src = item.src;
    if (heroWatermark) heroWatermark.textContent = item.label;
    heroEl.style.background = item.bg;
    heroEl.setAttribute('data-theme', item.theme);
    if (heroEyebrow) heroEyebrow.innerHTML = item.eyebrow;
    if (slideCounter) {
      slideCounter.textContent = `${String(bIdx + 1).padStart(2, '0')} / ${String(BOUQUETS.length).padStart(2, '0')}`;
    }

    bouquetImg.classList.remove(outClass);
    bouquetImg.classList.add(prepClass);
    void bouquetImg.offsetWidth;

    bouquetImg.classList.remove(prepClass);
    if (heroWatermark) heroWatermark.classList.remove(wmOutClass);
    redrawRibbon();

    setTimeout(() => {
      bouquetImg.style.animation = '';
      isSliding = false;
    }, 550);
  }, 300);
}

document.getElementById('prevBouquet')?.addEventListener('click', () => goBouquet(bIdx - 1, -1));
document.getElementById('nextBouquet')?.addEventListener('click', () => goBouquet(bIdx + 1, 1));
setInterval(() => { if (currentSlide === 0) goBouquet(bIdx + 1, 1); }, 4500);

/* =====================================================================
   4. CINEMA ASCII EYES — ONE-TIME HIGH-RES RENDER + 3D ZOOM
   ===================================================================== */
const EYES_CONFIG = {
  src: 'assets/her_eyes.jpeg',
  cols: 190,
  fontSize: 6
};

const asciiCanvas = document.getElementById('asciiCanvas');
const asciiCtx = asciiCanvas ? asciiCanvas.getContext('2d') : null;

function renderCinemaEyesOnce() {
  if (!asciiCanvas || !asciiCtx) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = EYES_CONFIG.src;

  img.onload = () => {
    const cols = EYES_CONFIG.cols;
    const rows = Math.round(cols * (img.height / img.width) * 0.56);

    const off = document.createElement('canvas');
    off.width = cols;
    off.height = rows;
    const offCtx = off.getContext('2d');
    offCtx.drawImage(img, 0, 0, cols, rows);

    const data = offCtx.getImageData(0, 0, cols, rows).data;
    const word = (CONFIG.ASCII_NAME || 'LOVE').toUpperCase().replace(/\s+/g, '');

    const cellW = EYES_CONFIG.fontSize * 0.72;
    const cellH = EYES_CONFIG.fontSize * 1.16;

    asciiCanvas.width = Math.round(cols * cellW);
    asciiCanvas.height = Math.round(rows * cellH);

    asciiCtx.fillStyle = '#02081a';
    asciiCtx.fillRect(0, 0, asciiCanvas.width, asciiCanvas.height);

    asciiCtx.font = `700 ${EYES_CONFIG.fontSize}px 'Fira Code', monospace`;
    asciiCtx.textBaseline = 'top';

    let cIdx = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        const boosted = Math.min(1, Math.max(0, (lum - 0.14) * 1.45));
        const ch = word[cIdx++ % word.length];

        if (boosted < 0.08) continue;

        const cr = Math.min(255, Math.round(135 + boosted * 115));
        const cg = Math.min(255, Math.round(175 + boosted * 80));
        const cb = 255;

        asciiCtx.globalAlpha = 0.25 + boosted * 0.75;
        asciiCtx.fillStyle = `rgb(${cr},${cg},${cb})`;
        asciiCtx.fillText(ch, x * cellW, y * cellH);
      }
    }

    asciiCtx.globalAlpha = 1;
    asciiCanvas.classList.add('cinema-ready');
  };
}

renderCinemaEyesOnce();

/* =====================================================================
   5. FLIP CARD, LETTER CLICK-TO-SKIP & AUTO-COPY INSTA DM
   ===================================================================== */
const noteFlipCard = document.getElementById('noteFlipCard');
noteFlipCard?.addEventListener('click', () => noteFlipCard.classList.toggle('is-open'));
noteFlipCard?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    noteFlipCard.classList.toggle('is-open');
  }
});

// Click anywhere on Slide 4 letter card to reveal all lines instantly
const letterCard = document.getElementById('letterCard');
letterCard?.addEventListener('click', () => letterCard.classList.add('reveal-all'));

let selectedChoice = '';
const choiceBtns = document.querySelectorAll('.choice-btn');
choiceBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    choiceBtns.forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedChoice = btn.dataset.choice;
  });
});

function launchConfetti() {
  const colors = ['#faf5ee', '#f3d6b0', '#d97e8a', '#8c1d2c'];
  for (let i = 0; i < 42; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top = '-10px';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3500);
  }
}

document.getElementById('sendBtn')?.addEventListener('click', () => {
  const note = document.getElementById('replyInput').value.trim();
  const resultMsg = document.getElementById('resultMsg');

  if (!selectedChoice) {
    resultMsg.textContent = 'pehla upar mathi koi ek option select kar :)';
    return;
  }

  if (selectedChoice === 'Naa') {
    resultMsg.textContent = 'No worries, respect hai. Take care :)';
    return;
  }

  const dmText = selectedChoice === 'Haa'
    ? (note ? `Haa! Bunny special shake done — ${note}` : 'Haa! Bunny special shake done :)')
    : (note ? `Vicharva de thodu — ${note}` : 'Vicharva de thodu, pachi kahu!');

  const instaUrl = `https://ig.me/m/${INSTAGRAM_USERNAME}?text=${encodeURIComponent(dmText)}`;

  if (selectedChoice === 'Haa') {
    launchConfetti();
    resultMsg.innerHTML =
      (note
        ? `Best decision! Next "Bunny special" shake on me — "${note}"`
        : 'Best decision! Next "Bunny special" shake on me :)') +
      `<br /><button type="button" class="insta-link" id="openInstaBtn">Reply on Instagram →</button>`;
  } else {
    resultMsg.innerHTML =
      (note ? `Koi tension nahi, aaram se vicharje. Note: "${note}"` : 'Koi tension nahi, aaram se vicharje.') +
      `<br /><button type="button" class="insta-link" id="openInstaBtn">Message on Instagram →</button>`;
  }

  document.getElementById('openInstaBtn')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(dmText).catch(() => {});
    }
    btn.textContent = 'Copied! Opening Insta...';
    setTimeout(() => {
      window.open(instaUrl, '_blank', 'noopener');
      btn.textContent = 'Reply on Instagram →';
    }, 650);
  });

  /* Hide bottom nav while typing in Slide 5 input */
const replyInput = document.getElementById('replyInput');
replyInput?.addEventListener('focus', () => document.body.classList.add('keyboard-open'));
replyInput?.addEventListener('blur', () => {
  setTimeout(() => document.body.classList.remove('keyboard-open'), 150);
});

});