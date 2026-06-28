// 遊戲狀態管理
const GameState = {
  // 從 localStorage 載入
  load() {
    const saved = localStorage.getItem('ptBRGame');
    if (saved) {
      const data = JSON.parse(saved);
      Object.assign(this, data);
    }
    return this;
  },

  // 儲存到 localStorage
  save() {
    const toSave = {
      xp: this.xp,
      diamonds: this.diamonds,
      streak: this.streak,
      lastPlayDate: this.lastPlayDate,
      completedLessons: this.completedLessons,
      lessonProgress: this.lessonProgress,
      totalCorrect: this.totalCorrect,
      totalAnswered: this.totalAnswered
    };
    localStorage.setItem('ptBRGame', JSON.stringify(toSave));
  },

  // 初始值
  xp: 0,
  diamonds: 0,
  streak: 0,
  lastPlayDate: null,
  completedLessons: [],
  lessonProgress: {},
  totalCorrect: 0,
  totalAnswered: 0,

  // 新增 XP
  addXP(amount) {
    this.xp += amount;
    this.save();
    return this.xp;
  },

  // 新增鑽石
  addDiamonds(amount) {
    this.diamonds += amount;
    this.save();
    return this.diamonds;
  },

  // 更新連續天數
  updateStreak() {
    const today = new Date().toDateString();
    if (this.lastPlayDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (this.lastPlayDate === yesterday) {
        this.streak++;
      } else if (this.lastPlayDate !== today) {
        this.streak = 1;
      }
      this.lastPlayDate = today;
      this.save();
    }
  },

  // 標記課程完成
  completeLesson(lessonId) {
    if (!this.completedLessons.includes(lessonId)) {
      this.completedLessons.push(lessonId);
    }
    this.save();
  },

  // 取得關卡解鎖狀態
  isLevelUnlocked(level) {
    return this.xp >= level.requiredXP;
  },

  // 取得準確率
  getAccuracy() {
    if (this.totalAnswered === 0) return 0;
    return Math.round((this.totalCorrect / this.totalAnswered) * 100);
  }
};

// 音效管理
const SoundManager = {
  // 使用 Web Speech API 發音
  speak(text, lang = 'pt-BR') {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    }
  },

  // 遊戲音效（使用 AudioContext）
  playSound(type) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      switch(type) {
        case 'correct':
          oscillator.frequency.setValueAtTime(523, ctx.currentTime);
          oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
          oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
          gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
          oscillator.start(ctx.currentTime);
          oscillator.stop(ctx.currentTime + 0.5);
          break;
        case 'wrong':
          oscillator.frequency.setValueAtTime(220, ctx.currentTime);
          oscillator.frequency.setValueAtTime(180, ctx.currentTime + 0.15);
          gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
          oscillator.start(ctx.currentTime);
          oscillator.stop(ctx.currentTime + 0.4);
          break;
        case 'diamond':
          [523, 659, 784, 1047].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.1 + 0.3);
            osc.start(ctx.currentTime + i * 0.1);
            osc.stop(ctx.currentTime + i * 0.1 + 0.3);
          });
          break;
        case 'levelup':
          [523, 587, 659, 698, 784].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.12 + 0.3);
            osc.start(ctx.currentTime + i * 0.12);
            osc.stop(ctx.currentTime + i * 0.12 + 0.35);
          });
          break;
      }
    } catch(e) {
      // 靜默失敗
    }
  }
};

// 工具函數
const Utils = {
  // 隨機洗牌
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  // 隨機取 N 個
  sample(arr, n) {
    return this.shuffle(arr).slice(0, n);
  },

  // 動畫延遲
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // 產生粒子動畫
  createParticles(container, x, y, count = 12) {
    const colors = ['#FFD700', '#FF6B6B', '#58CC02', '#1CB0F6', '#CE82FF', '#FF9600'];
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const angle = (i / count) * 360;
      const distance = 60 + Math.random() * 60;
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.cssText = `
        left: ${x}px; top: ${y}px;
        background: ${color};
        --dx: ${Math.cos(angle * Math.PI / 180) * distance}px;
        --dy: ${Math.sin(angle * Math.PI / 180) * distance}px;
      `;
      container.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }
  },

  // 漂浮 +XP 文字
  floatText(container, text, x, y, color = '#FFD700') {
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = text;
    el.style.cssText = `left: ${x}px; top: ${y}px; color: ${color};`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
};
