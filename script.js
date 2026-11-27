/**
 * BIRTHDAY WEBSITE LOGIC & INTERACTIONS
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // State Management
  let currentStage = 1;
  let currentPhotoIndex = 0;
  let openedReasonsCount = 0;
  let hugCount = 0;
  let isPlayingMusic = false;
  let audioContext = null;
  let synthInterval = null;
  let htmlAudio = null;

  // Initialize Config Data into DOM
  initFromConfig();

  // Create Background Floating Particles
  initFloatingParticles();

  // Initialize Music Controller
  initMusic();

  // Initialize Stage 1 (Gift Box)
  initStage1();

  // Initialize Stage 2 (Cake & Candle)
  initStage2();

  // Initialize Stage 3 (Polaroid Gallery)
  initStage3();

  // Initialize Stage 4 (6 Alasan Flip Cards)
  initStage4();

  // Initialize Stage 5 (Surat Cinta)
  initStage5();

  // Initialize Stage 6 (Mini Game & Hugs)
  initStage6();

  // Global Click Floating Heart Effect
  initGlobalClickHearts();


  /* ==============================================================
     1. INITIALIZE FROM CONFIG
  ============================================================== */
  function initFromConfig() {
    if (typeof CONFIG === 'undefined') return;

    // Names
    const introGfName = document.getElementById('intro-gf-name');
    if (introGfName) introGfName.textContent = CONFIG.girlfriendName || 'Mita';

    const gameBfName = document.getElementById('game-bf-name');
    if (gameBfName) gameBfName.textContent = CONFIG.boyfriendName ? `Mas ${CONFIG.boyfriendName}` : 'Mas Fauzan';

    const footerTag = document.getElementById('footer-tag');
    if (footerTag) footerTag.textContent = `For ${CONFIG.girlfriendName || 'Mita'} with love ❤️`;

    // Music Title
    const musicTitle = document.getElementById('music-title-display');
    if (musicTitle && CONFIG.music) {
      musicTitle.textContent = CONFIG.music.title || 'Romantic Melody';
    }

    // Letter
    const letterGreeting = document.getElementById('letter-greeting');
    if (letterGreeting && CONFIG.letter) {
      letterGreeting.textContent = CONFIG.letter.greeting || `Hai ${CONFIG.girlfriendName} sayang,`;
    }

    const letterContent = document.getElementById('letter-content');
    if (letterContent && CONFIG.letter && CONFIG.letter.paragraphs) {
      letterContent.innerHTML = CONFIG.letter.paragraphs
        .map(p => `<p class="leading-relaxed text-neutral-700">${p}</p>`)
        .join('');
    }

    const letterClosing = document.getElementById('letter-closing');
    if (letterClosing && CONFIG.letter) {
      letterClosing.textContent = CONFIG.letter.closing || 'Dengan segenap rasa sayang,';
    }

    const letterSender = document.getElementById('letter-sender');
    if (letterSender && CONFIG.letter) {
      letterSender.textContent = `${CONFIG.letter.sender || CONFIG.boyfriendName || 'Fauzan'} ❤️`;
    }

    // WhatsApp Button
    updateWhatsAppLink();
  }

  function formatPhoneNumber(num) {
    if (!num) return '';
    // Hapus semua karakter non-digit kecuali tanda plus di awal
    let cleaned = num.toString().replace(/[^0-9]/g, '');
    // Jika berawalan '0', ganti jadi '62' (kode negara Indonesia)
    if (cleaned.startsWith('0')) {
      cleaned = '62' + cleaned.slice(1);
    }
    // Jika langsung berawalan '8', tambahkan '62'
    else if (cleaned.startsWith('8')) {
      cleaned = '62' + cleaned;
    }
    return cleaned;
  }

  function updateWhatsAppLink() {
    const btnWhatsApp = document.getElementById('btn-whatsapp');
    const messageInput = document.getElementById('wa-custom-message');
    if (!btnWhatsApp || typeof CONFIG === 'undefined') return;

    const rawPhone = CONFIG.whatsappNumber || '';
    const cleanPhone = formatPhoneNumber(rawPhone);

    const getTargetUrl = () => {
      const userText = messageInput ? messageInput.value.trim() : '';
      if (userText) {
        return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(userText)}`;
      } else {
        // Tanpa teks bawaan, langsung membuka obrolan kosong agar pacar mengetik sendiri di WhatsApp
        return `https://api.whatsapp.com/send?phone=${cleanPhone}`;
      }
    };

    btnWhatsApp.href = getTargetUrl();

    if (messageInput) {
      messageInput.addEventListener('input', () => {
        btnWhatsApp.href = getTargetUrl();
      });
    }

    btnWhatsApp.addEventListener('click', () => {
      btnWhatsApp.href = getTargetUrl();
    });
  }


  /* ==============================================================
     2. FLOATING AMBIENT PARTICLES
  ============================================================== */
  function initFloatingParticles() {
    const outerContainer = document.getElementById('particles-container');
    const innerContainer = document.getElementById('inner-particles-container');
    const symbols = ['💖', '🌸', '✨', '💕', '🌷', '🤍', '⭐', '🎀'];
    const balloonColors = [
      { body: '#f472b6', highlight: '#fbcfe8' },
      { body: '#fb7185', highlight: '#fecdd3' },
      { body: '#c084fc', highlight: '#e9d5ff' },
      { body: '#fbbf24', highlight: '#fef08a' },
      { body: '#f9a8d4', highlight: '#fdf2f8' }
    ];

    const createBalloonElement = (size, duration) => {
      const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      const wrapper = document.createElement('div');
      wrapper.className = 'floating-balloon';
      wrapper.style.left = `${4 + Math.random() * 88}%`;
      wrapper.style.width = `${size}px`;
      wrapper.style.animationDuration = `${duration}s`;
      // Negative delay agar balon langsung terlihat tersebar di layar saat halaman baru dibuka
      wrapper.style.animationDelay = `${-(Math.random() * duration)}s`;

      wrapper.innerHTML = `
        <svg viewBox="0 0 40 68" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-sm">
          <ellipse cx="20" cy="21" rx="15" ry="18" fill="${color.body}" fill-opacity="0.58"/>
          <ellipse cx="14.5" cy="14" rx="4" ry="6.5" transform="rotate(-22 14.5 14)" fill="${color.highlight}" fill-opacity="0.75"/>
          <polygon points="20,39 17,43 23,43" fill="${color.body}" fill-opacity="0.65"/>
          <path d="M20 43 Q 16 50, 21 56 T 19 67" stroke="${color.body}" stroke-opacity="0.45" stroke-width="1.3" fill="none"/>
        </svg>
      `;
      return wrapper;
    };

    const spawnParticles = (container, className, total, minDur, maxDur) => {
      if (!container) return;
      for (let i = 0; i < total; i++) {
        const particle = document.createElement('div');
        particle.className = className;
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const left = Math.random() * 96;
        const size = 13 + Math.random() * 14;
        const duration = minDur + Math.random() * (maxDur - minDur);
        // Negative delay agar partikel langsung muncul merata sejak awal
        const delay = -(Math.random() * duration);

        particle.style.left = `${left}%`;
        particle.style.fontSize = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);
      }
    };

    // Partikel & balon untuk background luar (Desktop)
    spawnParticles(outerContainer, 'floating-particle', 22, 10, 18);
    if (outerContainer) {
      for (let b = 0; b < 7; b++) {
        outerContainer.appendChild(createBalloonElement(34 + Math.random() * 16, 16 + Math.random() * 8));
      }
    }

    // Partikel & balon pastel untuk background dalam (Tampilan HP)
    spawnParticles(innerContainer, 'inner-floating-particle', 16, 11, 19);
    if (innerContainer) {
      for (let b = 0; b < 5; b++) {
        innerContainer.appendChild(createBalloonElement(26 + Math.random() * 10, 17 + Math.random() * 7));
      }
    }
  }


  /* ==============================================================
     3. MUSIC CONTROLLER (Synthesizer + Audio Fallback)
  ============================================================== */
  function initMusic() {
    const musicBtn = document.getElementById('music-btn');
    const musicPill = document.getElementById('music-pill');
    const vinyl = document.getElementById('vinyl-icon');
    const musicIconState = document.getElementById('music-icon-state');

    // Try creating HTMLAudioElement if customAudioPath is specified
    if (CONFIG.music && CONFIG.music.customAudioPath) {
      htmlAudio = new Audio(CONFIG.music.customAudioPath);
      htmlAudio.loop = true;
      htmlAudio.addEventListener('error', () => {
        // Fallback to Web Audio API Synthesizer if file not found
        console.log('Audio file not found, using built-in music synthesizer.');
        htmlAudio = null;
      });
    }

    const togglePlay = () => {
      if (isPlayingMusic) {
        stopMusic();
      } else {
        startMusic();
      }
    };

    if (musicBtn) musicBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
    if (musicPill) musicPill.addEventListener('click', togglePlay);
  }

  function startMusic() {
    if (isPlayingMusic) return;
    isPlayingMusic = true;

    const vinyl = document.getElementById('vinyl-icon');
    if (vinyl) vinyl.classList.add('vinyl-playing');

    const musicIconState = document.getElementById('music-icon-state');
    if (musicIconState) {
      musicIconState.setAttribute('data-lucide', 'pause');
      if (window.lucide) lucide.createIcons();
    }

    // Try HTML Audio first if available
    if (htmlAudio) {
      htmlAudio.play().catch(() => {
        startSynthMelody();
      });
    } else {
      startSynthMelody();
    }
  }

  function stopMusic() {
    isPlayingMusic = false;

    const vinyl = document.getElementById('vinyl-icon');
    if (vinyl) vinyl.classList.remove('vinyl-playing');

    const musicIconState = document.getElementById('music-icon-state');
    if (musicIconState) {
      musicIconState.setAttribute('data-lucide', 'play');
      if (window.lucide) lucide.createIcons();
    }

    if (htmlAudio) {
      htmlAudio.pause();
    }
    stopSynthMelody();
  }

  // Web Audio API Music Box Synthesizer (Works 100% offline with zero dependencies)
  function startSynthMelody() {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioContext = new AudioCtx();
    }
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }

    if (!audioContext) return;

    // Romantic Canon-in-D style Music Box sequence
    const notes = [
      523.25, 659.25, 783.99, 1046.50, // C - E - G - C
      392.00, 493.88, 587.33, 783.99,  // G - B - D - G
      440.00, 523.25, 659.25, 880.00,  // A - C - E - A
      349.23, 440.00, 523.25, 698.46,  // F - A - C - F
      523.25, 659.25, 783.99, 1046.50, // C - E - G - C
      392.00, 493.88, 587.33, 783.99,  // G - B - D - G
      349.23, 440.00, 523.25, 698.46,  // F - A - C - F
      392.00, 493.88, 587.33, 783.99   // G - B - D - G
    ];

    let noteIndex = 0;
    playMusicBoxNote(notes[noteIndex]);

    synthInterval = setInterval(() => {
      noteIndex = (noteIndex + 1) % notes.length;
      playMusicBoxNote(notes[noteIndex]);
    }, 450);
  }

  function stopSynthMelody() {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }

  function playMusicBoxNote(freq) {
    if (!audioContext) return;
    try {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioContext.currentTime);

      // Fast bell envelope
      gain.gain.setValueAtTime(0.12, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.start();
      osc.stop(audioContext.currentTime + 1.2);
    } catch (e) {
      // Ignore audio errors
    }
  }

  function playChimeSound() {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioContext = new AudioCtx();
    }
    if (!audioContext) return;
    try {
      const notes = [587.33, 880.00, 1174.66];
      notes.forEach((freq, i) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.15, audioContext.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + i * 0.08 + 0.6);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start(audioContext.currentTime + i * 0.08);
        osc.stop(audioContext.currentTime + i * 0.08 + 0.6);
      });
    } catch (e) {}
  }


  /* ==============================================================
     4. STAGE NAVIGATION
  ============================================================== */
  function goToStage(stageNumber) {
    const currentElem = document.getElementById(`stage-${currentStage}`);
    const nextElem = document.getElementById(`stage-${stageNumber}`);

    if (currentElem) {
      currentElem.classList.remove('active');
    }

    if (nextElem) {
      nextElem.classList.add('active');
    }

    currentStage = stageNumber;
    updateStageDots(stageNumber);

    // Re-initialize lucide icons inside the newly shown stage
    if (window.lucide) lucide.createIcons();

    // Scroll to top of content container smoothly
    const scrollContainer = document.querySelector('.custom-scroll');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function updateStageDots(stageNumber) {
    const dots = document.querySelectorAll('.stage-dot');
    dots.forEach((dot, index) => {
      const step = index + 1;
      if (step === stageNumber) {
        dot.className = 'w-5 h-2 rounded-full bg-rose-500 transition-all stage-dot';
      } else if (step < stageNumber) {
        dot.className = 'w-2 h-2 rounded-full bg-rose-300 transition-all stage-dot';
      } else {
        dot.className = 'w-2 h-2 rounded-full bg-neutral-300 transition-all stage-dot';
      }
    });
  }


  /* ==============================================================
     STAGE 1: THE GIFT BOX
  ============================================================== */
  function initStage1() {
    const giftBox = document.getElementById('gift-box-trigger');
    const openBtn = document.getElementById('btn-open-gift');

    const handleOpen = () => {
      startMusic();
      triggerConfettiBurst();
      goToStage(2);
    };

    if (giftBox) giftBox.addEventListener('click', handleOpen);
    if (openBtn) openBtn.addEventListener('click', handleOpen);
  }


  /* ==============================================================
     STAGE 2: CAKE & CANDLE BLOW
  ============================================================== */
  function initStage2() {
    const flame = document.getElementById('candle-flame');
    const smoke = document.getElementById('candle-smoke');
    const cakeWrapper = document.getElementById('cake-wrapper');
    const successBox = document.getElementById('wish-success-box');
    const instruction = document.getElementById('cake-instruction');
    const btnNext = document.getElementById('btn-next-gallery');

    let candleBlown = false;

    const blowCandle = () => {
      if (candleBlown) return;
      candleBlown = true;

      // Blow flame
      if (flame) flame.classList.add('blown-out');
      if (smoke) smoke.classList.add('smoke-active');
      playChimeSound();

      // Trigger Confetti Storm!
      triggerPartyConfetti();

      // Show celebration message
      if (instruction) instruction.classList.add('hidden');
      if (successBox) {
        successBox.classList.remove('hidden');
        setTimeout(() => {
          successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }

      // Vibrate if on mobile device
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 200]);
      }
    };

    if (flame) flame.addEventListener('click', blowCandle);
    if (cakeWrapper) cakeWrapper.addEventListener('click', blowCandle);

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        goToStage(3);
      });
    }
  }


  /* ==============================================================
     STAGE 3: POLAROID GALLERY (Touch Swiper & Uncropped Zoom)
  ============================================================== */
  function initStage3() {
    const photos = CONFIG.photos || [];
    if (!photos.length) return;

    const polaroidImg = document.getElementById('polaroid-img');
    const polaroidBgBlur = document.getElementById('polaroid-bg-blur');
    const polaroidCaption = document.getElementById('polaroid-caption');
    const polaroidDate = document.getElementById('polaroid-date');
    const dotsContainer = document.getElementById('photo-dots');
    const btnPrev = document.getElementById('btn-prev-photo');
    const btnNext = document.getElementById('btn-next-photo');
    const btnToReasons = document.getElementById('btn-to-reasons');
    const swipeArea = document.getElementById('polaroid-swipe-area');
    const polaroidWrapper = document.getElementById('polaroid-wrapper');
    const currentNumDisplay = document.getElementById('polaroid-current-num');
    const totalNumDisplay = document.getElementById('polaroid-total-num');
    const imgContainer = document.getElementById('polaroid-img-container');
    const btnZoom = document.getElementById('btn-zoom-photo');

    // Lightbox elements
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const btnCloseLightbox = document.getElementById('btn-close-lightbox');

    if (totalNumDisplay) totalNumDisplay.textContent = photos.length;

    // Create Dots
    if (dotsContainer) {
      dotsContainer.innerHTML = photos
        .map((_, i) => `<button class="w-2 h-2 rounded-full transition-all flex-shrink-0 ${i === 0 ? 'bg-rose-500 w-4' : 'bg-pink-200'}" data-photo-dot="${i}" aria-label="Buka foto ${i + 1}"></button>`)
        .join('');

      // Enable dot click
      dotsContainer.querySelectorAll('[data-photo-dot]').forEach((dot) => {
        dot.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-photo-dot'), 10);
          if (!isNaN(idx)) showPhoto(idx);
        });
      });
    }

    const showPhoto = (index) => {
      currentPhotoIndex = index;
      const item = photos[index];

      if (currentNumDisplay) currentNumDisplay.textContent = index + 1;

      if (polaroidWrapper) {
        // Subtle organic tilt for realistic polaroid effect
        const tilts = [-1.5, 1.2, -1, 1.5, -0.8, 1];
        const tilt = tilts[index % tilts.length];
        polaroidWrapper.style.transform = `rotate(${tilt}deg)`;
      }

      // Smooth photo transition
      if (polaroidImg) {
        polaroidImg.style.opacity = '0';
        if (polaroidBgBlur) polaroidBgBlur.style.opacity = '0';

        setTimeout(() => {
          polaroidImg.src = item.src;
          if (polaroidBgBlur) polaroidBgBlur.src = item.src;

          polaroidImg.style.opacity = '1';
          if (polaroidBgBlur) polaroidBgBlur.style.opacity = '0.35';
        }, 120);
      }

      if (polaroidCaption) polaroidCaption.textContent = item.caption;
      if (polaroidDate) polaroidDate.textContent = item.date || `Foto #${index + 1}`;

      // Update dots
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('[data-photo-dot]');
        dots.forEach((dot, i) => {
          if (i === index) {
            dot.className = 'w-4 h-2 rounded-full bg-rose-500 transition-all flex-shrink-0';
            dot.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          } else {
            dot.className = 'w-2 h-2 rounded-full bg-pink-200 transition-all flex-shrink-0';
          }
        });
      }

      // Update Lightbox if currently open
      if (lightboxModal && !lightboxModal.classList.contains('hidden')) {
        updateLightboxContent(item, index);
      }
    };

    const updateLightboxContent = (item, index) => {
      if (lightboxImg) lightboxImg.src = item.src;
      if (lightboxCaption) lightboxCaption.textContent = item.caption;
      if (lightboxCounter) lightboxCounter.textContent = `Foto ${index + 1} dari ${photos.length}`;
      if (window.lucide) lucide.createIcons();
    };

    const openLightbox = () => {
      if (!lightboxModal) return;
      const item = photos[currentPhotoIndex];
      updateLightboxContent(item, currentPhotoIndex);
      lightboxModal.classList.remove('hidden');
      lightboxModal.classList.add('flex');
    };

    const closeLightbox = () => {
      if (!lightboxModal) return;
      lightboxModal.classList.add('hidden');
      lightboxModal.classList.remove('flex');
    };

    if (imgContainer) imgContainer.addEventListener('click', openLightbox);
    if (btnZoom) btnZoom.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(); });
    if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.closest('#btn-close-lightbox')) {
          closeLightbox();
        }
      });
    }

    // Keyboard support (Escape to close lightbox, arrows to navigate)
    document.addEventListener('keydown', (e) => {
      if (currentStage === 3) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPhoto((currentPhotoIndex - 1 + photos.length) % photos.length);
        if (e.key === 'ArrowRight') showPhoto((currentPhotoIndex + 1) % photos.length);
      }
    });

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        const newIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
        showPhoto(newIndex);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        const newIndex = (currentPhotoIndex + 1) % photos.length;
        showPhoto(newIndex);
      });
    }

    // Touch Swipe Gesture for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    };

    const handleSwipe = () => {
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) {
          // Swipe Left -> Next
          const newIndex = (currentPhotoIndex + 1) % photos.length;
          showPhoto(newIndex);
        } else {
          // Swipe Right -> Prev
          const newIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
          showPhoto(newIndex);
        }
      }
    };

    if (swipeArea) {
      swipeArea.addEventListener('touchstart', handleTouchStart, { passive: true });
      swipeArea.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    if (lightboxModal) {
      lightboxModal.addEventListener('touchstart', handleTouchStart, { passive: true });
      lightboxModal.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    if (btnToReasons) {
      btnToReasons.addEventListener('click', () => {
        goToStage(4);
      });
    }

    // Initial render
    showPhoto(0);
  }


  /* ==============================================================
     STAGE 4: 6 ALASAN FLIP CARDS
  ============================================================== */
  function initStage4() {
    const reasons = CONFIG.reasons || [];
    const grid = document.getElementById('reasons-grid');
    const counter = document.getElementById('reasons-counter');
    const btnToLetter = document.getElementById('btn-to-letter');

    if (!grid) return;

    grid.innerHTML = '';
    reasons.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'flip-card';
      card.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-card-front shadow-sm">
            <span class="text-2xl mb-1">${getEmojiForIcon(item.icon)}</span>
            <h4 class="font-bold text-xs text-rose-600 line-clamp-1">${item.title}</h4>
            <span class="text-[10px] text-pink-400 mt-2">Ketuk untuk buka ✨</span>
          </div>
          <div class="flip-card-back">
            <p class="text-[11px] leading-snug font-medium overflow-y-auto">${item.desc}</p>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (!card.classList.contains('flipped')) {
          card.classList.add('flipped');
          openedReasonsCount++;
          playChimeSound();
          if (counter) counter.textContent = `${openedReasonsCount} dari ${reasons.length} kartu terbuka ✨`;

          if (openedReasonsCount === reasons.length) {
            triggerConfettiBurst();
            if (counter) counter.textContent = `Yaaay! Semua kartu sudah terbuka! 💖`;
          }
        } else {
          // Allow toggle back
          card.classList.remove('flipped');
        }
      });

      grid.appendChild(card);
    });

    if (btnToLetter) {
      btnToLetter.addEventListener('click', () => {
        goToStage(5);
      });
    }
  }

  function getEmojiForIcon(icon) {
    const map = {
      heart: '💖',
      sparkles: '✨',
      home: '🏡',
      sun: '☀️',
      shield: '🛡️',
      crown: '👑'
    };
    return map[icon] || '🌸';
  }


  /* ==============================================================
     STAGE 5: SURAT CINTA
  ============================================================== */
  function initStage5() {
    const btnToMinigame = document.getElementById('btn-to-minigame');
    if (btnToMinigame) {
      btnToMinigame.addEventListener('click', () => {
        goToStage(6);
      });
    }
  }


  /* ==============================================================
     STAGE 6: MINI GAME & VIRTUAL HUG
  ============================================================== */
  function initStage6() {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnHug = document.getElementById('btn-send-hug');
    const hugCountDisplay = document.getElementById('hug-count');
    const btnRestart = document.getElementById('btn-restart');
    const gameContainer = document.getElementById('game-btn-container');

    // Runaway "Nggak" button
    const runaway = () => {
      if (!btnNo || !gameContainer) return;
      const containerRect = gameContainer.getBoundingClientRect();
      const btnRect = btnNo.getBoundingClientRect();

      const maxX = containerRect.width - btnRect.width - 20;
      const maxY = containerRect.height - btnRect.height - 10;

      const randomX = (Math.random() - 0.5) * maxX;
      const randomY = (Math.random() - 0.5) * maxY;

      btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
    };

    if (btnNo) {
      btnNo.addEventListener('mouseenter', runaway);
      btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        runaway();
      });
      btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        runaway();
      });
    }

    // "SAYANG BANGET" Click
    if (btnYes) {
      btnYes.addEventListener('click', () => {
        triggerPartyConfetti();
        playChimeSound();

        Swal.fire({
          title: 'AKU JUGA SAYANG BANGET! 💖',
          text: `Nggak ada yang lebih berharga selain kamu di hidup aku, ${CONFIG.girlfriendName || 'Mita'}. Love you to the moon and back! ✨`,
          icon: 'success',
          confirmButtonText: 'Peluk Erat 🤗',
          confirmButtonColor: '#ec4899',
          customClass: {
            popup: 'rounded-3xl',
            confirmButton: 'rounded-2xl px-6 py-2.5 font-bold shadow-lg'
          }
        });
      });
    }

    // Virtual Hug Counter
    if (btnHug) {
      btnHug.addEventListener('click', (e) => {
        hugCount++;
        if (hugCountDisplay) hugCountDisplay.textContent = hugCount;

        // Vibrate gently
        if (navigator.vibrate) navigator.vibrate(50);

        // Burst little hearts
        createHeartAt(e.clientX, e.clientY);
        playChimeSound();

        // Milestone alerts
        if (hugCount === 10) {
          triggerConfettiBurst();
        }
      });
    }

    // Restart button
    if (btnRestart) {
      btnRestart.addEventListener('click', () => {
        goToStage(1);
      });
    }
  }


  /* ==============================================================
     HELPER: CONFETTI EFFECTS
  ============================================================== */
  function triggerConfettiBurst() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  }

  function triggerPartyConfetti() {
    if (typeof confetti !== 'function') return;

    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
      confetti(Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio)
      }));
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#f472b6', '#e11d48', '#fbcfe8']
    });
    fire(0.2, {
      spread: 60,
      colors: ['#fbbf24', '#f59e0b', '#ffffff']
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      colors: ['#ec4899', '#f43f5e']
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }


  /* ==============================================================
     HELPER: GLOBAL CLICK FLOATING HEARTS
  ============================================================== */
  function initGlobalClickHearts() {
    document.addEventListener('click', (e) => {
      // Don't spawn if clicked on specific buttons that already have effects
      if (e.target.closest('#btn-send-hug') || e.target.closest('#cake-wrapper')) return;
      createHeartAt(e.clientX, e.clientY);
    });
  }

  function createHeartAt(x, y) {
    if (!x || !y) return;
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    const emojis = ['💖', '💕', '🌸', '✨', '🤍', '🥰'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1000);
  }
});
