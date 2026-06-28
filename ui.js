// UI 渲染器 - 負責所有畫面的生成
const UI = {
  currentScreen: 'home',
  currentLevel: null,

  // 切換畫面
  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id + '-screen');
    if (el) el.classList.add('active');
    this.currentScreen = id;

    // 更新底部導航
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`[data-nav="${id}"]`);
    if (navItem) navItem.classList.add('active');

    // 隱藏練習畫面時的底部導航
    document.getElementById('bottom-nav').style.display =
      (id === 'exercise') ? 'none' : 'flex';

    this.updateTopBar();
  },

  // 更新頂部統計
  updateTopBar() {
    document.getElementById('xp-display').textContent = GameState.xp;
    document.getElementById('diamonds-display').textContent = GameState.diamonds;
    document.getElementById('streak-display').textContent = GameState.streak;
  },

  // ── 主畫面 ──
  renderHome() {
    this.updateTopBar();

    // 連續天數橫幅
    const streakEl = document.getElementById('home-streak');
    streakEl.innerHTML = `
      <div class="streak-banner">
        <span class="fire">🔥</span>
        <div class="streak-text">
          <div class="streak-num">${GameState.streak} 天</div>
          <div class="streak-label">連續學習天數</div>
        </div>
        <span style="font-size:1.8rem">⚡</span>
      </div>
    `;

    // XP 進度條
    const nextLevelXP = this.getNextLevelXP();
    const progress = nextLevelXP > 0 ? Math.min(100, (GameState.xp / nextLevelXP) * 100) : 100;
    document.getElementById('xp-bar-fill').style.width = progress + '%';
    document.getElementById('xp-current').textContent = GameState.xp;
    document.getElementById('xp-next').textContent = nextLevelXP > 0 ? `目標: ${nextLevelXP} XP` : '全部解鎖!';

    // 關卡地圖
    const pathEl = document.getElementById('level-path');
    pathEl.innerHTML = GAME_DATA.levels.map(level => this.renderLevelCard(level)).join('');

    // 吉祥物
    this.renderMascot();
  },

  getNextLevelXP() {
    const locked = GAME_DATA.levels.find(l => !GameState.isLevelUnlocked(l));
    return locked ? locked.requiredXP : 0;
  },

  renderLevelCard(level) {
    const unlocked = GameState.isLevelUnlocked(level);
    const completedCount = level.lessons.filter(l => GameState.completedLessons.includes(l.id)).length;
    const allDone = completedCount === level.lessons.length && level.lessons.length > 0;

    let statusHtml = '';
    if (!unlocked) {
      statusHtml = `<div class="level-status locked-icon">🔒</div>`;
    } else if (allDone) {
      statusHtml = `<div class="level-status completed">✓</div>`;
    } else {
      statusHtml = `<div class="level-status unlocked">▶</div>`;
    }

    const lessonsHtml = level.lessons.map(lesson => {
      const done = GameState.completedLessons.includes(lesson.id);
      return `<span class="lesson-pill ${done ? 'done' : 'todo'}" 
        onclick="${unlocked ? `UI.openLessonSelect(${level.id})` : ''}; event.stopPropagation()">
        ${done ? '✓' : '○'} ${lesson.name}
      </span>`;
    }).join('');

    const xpReqHtml = !unlocked
      ? `<div class="level-req-xp">🔒 需要 ${level.requiredXP} XP 解鎖</div>`
      : '';

    return `
      <div class="level-card ${!unlocked ? 'locked' : ''}" 
           onclick="${unlocked ? `UI.openLessonSelect(${level.id})` : 'UI.showLockedMsg()'}">
        <div class="level-card-header">
          <div class="level-icon" style="background: ${level.color}20; color: ${level.color}">
            ${level.icon}
          </div>
          <div class="level-info">
            <div class="level-name-pt">${level.name}</div>
            <div class="level-name-zh">${level.nameZH}</div>
          </div>
          ${statusHtml}
        </div>
        <div class="level-lessons">${lessonsHtml}</div>
        ${xpReqHtml}
      </div>
    `;
  },

  showLockedMsg() {
    this.showToast('🔒 繼續學習賺取 XP 來解鎖這個關卡！', 'orange');
  },

  renderMascot() {
    const phrases = [
      'Vamos aprender! 📚',
      'Você consegue! 💪',
      'Ótimo trabalho! 🌟',
      'Continue assim! 🎉',
      'Aprender é legal! 😊'
    ];
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    const mascotEl = document.getElementById('home-mascot');
    if (mascotEl) {
      mascotEl.innerHTML = `
        <div class="mascot">
          <div class="mascot-speech">${phrase}</div>
          <div class="mascot-body">🦜</div>
        </div>
      `;
    }
  },

  // ── 課程選擇畫面 ──
  openLessonSelect(levelId) {
    this.currentLevel = GAME_DATA.levels.find(l => l.id === levelId);
    if (!this.currentLevel) return;

    const el = document.getElementById('lesson-select-content');
    const level = this.currentLevel;

    // 每日片語
    const phrase = DAILY_PHRASES[Math.floor(Date.now() / 86400000) % DAILY_PHRASES.length];

    el.innerHTML = `
      <div class="daily-phrase-card" onclick="SoundManager.speak('${phrase.pt}')">
        <div class="daily-label">📅 今日片語</div>
        <div class="daily-pt">${phrase.pt}</div>
        <div class="daily-zh">${phrase.zh}</div>
        <div class="daily-tap">🔊 點擊聆聽發音</div>
      </div>

      <div class="lesson-grid">
        ${level.lessons.map((lesson, i) => {
          const done = GameState.completedLessons.includes(lesson.id);
          const wordCount = lesson.words ? lesson.words.length : lesson.sentences ? lesson.sentences.length : 0;

          return `
            <div class="lesson-card" onclick="UI.startFlashcards('${lesson.id}')">
              <div class="lesson-card-icon" style="background: ${level.color}20">
                ${done ? '✅' : ['📖','🔤','🎯','💡'][i % 4]}
              </div>
              <div class="lesson-card-info">
                <div class="lesson-card-name">${lesson.name}</div>
                <div class="lesson-card-meta">${wordCount} 個${lesson.type === 'sentences' ? '句子' : '單字'}</div>
              </div>
              <div class="lesson-card-badge ${done ? 'done-badge' : 'new-badge'}">
                ${done ? '✓ 複習' : '開始'}
              </div>
            </div>

            <div class="lesson-card" onclick="UI.startExercise('${lesson.id}')" 
                 style="margin-top: -8px; border-top: none; border-radius: 0 0 var(--radius) var(--radius); background: #f8fffe;">
              <div class="lesson-card-icon" style="background: #e8f5e9">⚡</div>
              <div class="lesson-card-info">
                <div class="lesson-card-name">練習測驗</div>
                <div class="lesson-card-meta">賺取 XP + 💎</div>
              </div>
              <div class="lesson-card-badge review-badge">練習</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('lesson-select-level-name').textContent = `${level.icon} ${level.nameZH}`;
    this.showScreen('lesson-select');
  },

  // ── 閃卡學習模式 ──
  startFlashcards(lessonId) {
    const lesson = this.findLesson(lessonId);
    if (!lesson) return;

    const words = lesson.words || lesson.sentences;
    let currentIdx = 0;

    const renderCard = () => {
      const word = words[currentIdx];
      const el = document.getElementById('flashcard-content');
      const isPt = lesson.type === 'vocabulary';

      el.innerHTML = `
        <div class="flashcard-hint">點擊卡片聽發音 🔊</div>
        <div class="flashcard" onclick="SoundManager.speak('${isPt ? word.pt : word.pt.replace(/'/g, "\\'")}')">
          <span class="flashcard-emoji">${isPt ? word.emoji : '💬'}</span>
          <div class="flashcard-pt">${word.pt}</div>
          <div class="flashcard-zh">${word.zh}</div>
          <div class="flashcard-example" style="color: var(--gray-300)">${isPt ? word.example : word.pt}</div>
        </div>
        <div class="flashcard-nav">
          <button class="flashcard-btn" onclick="event.stopPropagation(); changeCard(-1)" ${currentIdx === 0 ? 'disabled style="opacity:0.4"' : ''}>←</button>
          <span class="flashcard-counter">${currentIdx + 1} / ${words.length}</span>
          <button class="flashcard-btn" onclick="event.stopPropagation(); changeCard(1)" ${currentIdx === words.length - 1 ? 'disabled style="opacity:0.4"' : ''}>→</button>
        </div>
      `;

      // 自動播放
      setTimeout(() => SoundManager.speak(word.pt), 300);
    };

    window.changeCard = (dir) => {
      currentIdx = Math.max(0, Math.min(words.length - 1, currentIdx + dir));
      renderCard();
    };

    renderCard();
    document.getElementById('flashcard-lesson-name').textContent = lesson.name;
    this.showScreen('flashcard');
  },

  // ── 練習模式 ──
  startExercise(lessonId) {
    const lesson = this.findLesson(lessonId);
    if (!lesson) return;

    ExerciseEngine.initLesson(lesson, (result) => {
      this.showComplete(result);
    });

    this.renderNextExercise();
    this.showScreen('exercise');
  },

  renderNextExercise() {
    const exercise = ExerciseEngine.getCurrent();
    if (!exercise) return;

    const total = ExerciseEngine.currentExercises.length;
    const current = ExerciseEngine.currentIndex;
    const progress = (current / total) * 100;

    // 更新進度條
    document.getElementById('ex-progress-fill').style.width = progress + '%';

    // 更新愛心
    this.renderHearts();

    // 清除回饋
    document.getElementById('feedback-panel').className = 'feedback-panel';
    document.getElementById('feedback-panel').style.display = 'none';

    // 重置提交按鈕
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.textContent = '確認';
    submitBtn.className = 'submit-btn check';
    submitBtn.disabled = true;
    submitBtn.onclick = null;

    // 渲染題型
    const exerciseContent = document.getElementById('exercise-content');
    switch(exercise.type) {
      case 'word-select':
      case 'listen-select':
        this.renderWordSelect(exercise, exerciseContent);
        break;
      case 'tap-word':
        this.renderTapWord(exercise, exerciseContent);
        break;
      case 'arrange-sentence':
        this.renderArrangeSentence(exercise, exerciseContent);
        break;
    }
  },

  renderHearts() {
    const hearts = ExerciseEngine.hearts;
    document.getElementById('hearts').innerHTML = [0,1,2].map(i =>
      `<span class="heart ${i >= hearts ? 'lost' : ''}">❤️</span>`
    ).join('');
  },

  // 題型1: 選擇圖卡
  renderWordSelect(exercise, container) {
    const choices = Utils.shuffle(exercise.choices);
    const isListen = exercise.type === 'listen-select';

    let html = `
      <div class="exercise-question">
        <div class="q-type-label">${isListen ? '🎧 聆聽選字' : '🖼️ 圖片配對'}</div>
        <div class="q-text">${exercise.question}</div>
        ${isListen ? `<button class="q-audio-btn" onclick="SoundManager.speak('${exercise.audio}')">
          🔊 播放
        </button>` : ''}
      </div>
      <div class="word-choices">
        ${choices.map((choice, i) => `
          <div class="word-choice-card" 
               data-pt="${choice.pt}"
               onclick="UI.selectWordChoice(this, '${exercise.answer.pt}', '${choice.pt}')">
            <div class="word-choice-num">${i+1}</div>
            <span class="word-choice-emoji">${choice.emoji}</span>
            <div class="word-choice-pt">${choice.pt}</div>
            <div class="word-choice-zh">${choice.zh}</div>
            <div class="word-choice-audio" onclick="event.stopPropagation(); SoundManager.speak('${choice.pt}')">
              🔊 播放
            </div>
          </div>
        `).join('')}
      </div>
    `;
    container.innerHTML = html;

    // 聆聽題自動播放
    if (isListen) {
      setTimeout(() => SoundManager.speak(exercise.audio), 500);
    }
  },

  selectWordChoice(el, correctPt, chosenPt) {
    // 如果已有選擇就忽略
    if (document.querySelector('.selected-correct, .selected-wrong')) return;

    const isCorrect = chosenPt === correctPt;
    el.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');

    if (isCorrect) {
      ExerciseEngine.handleCorrect();
      this.showFeedback(true, '太棒了！', '答對了！繼續加油！');
    } else {
      ExerciseEngine.handleWrong();
      // 顯示正確答案
      document.querySelector(`[data-pt="${correctPt}"]`)?.classList.add('selected-correct');
      this.showFeedback(false, '再試試！', `正確答案是：${correctPt}`);
    }

    // 建立粒子效果
    if (isCorrect) {
      const rect = el.getBoundingClientRect();
      Utils.createParticles(document.body, rect.left + rect.width/2, rect.top + rect.height/2, 10);
      this.maybeShowDiamondPopup();
    }

    this.enableNextButton();
  },

  // 題型2: 字母拼字
  renderTapWord(exercise, container) {
    let placedLetters = [];
    let availableLetters = [...exercise.letters];

    const render = () => {
      container.innerHTML = `
        <div class="exercise-question">
          <div class="q-type-label">⌨️ 拼出單字</div>
          <div class="q-text">${exercise.question}</div>
        </div>
        <div class="tap-word-area" id="placed-area">
          ${placedLetters.map((l, i) => `
            <div class="letter-tile placed" onclick="removeLetter(${i})">${l}</div>
          `).join('')}
          ${placedLetters.length === 0 ? '<span style="color:var(--gray-300);font-size:0.9rem">點擊字母來組成單字</span>' : ''}
        </div>
        <div class="letter-bank" id="letter-bank">
          ${availableLetters.map((l, i) => l !== null ? `
            <div class="letter-tile bank" onclick="placeLetter(${i})">${l}</div>
          ` : '<div class="letter-tile bank" style="opacity:0; pointer-events:none">X</div>').join('')}
        </div>
      `;

      // 確認按鈕
      const submitBtn = document.getElementById('submit-btn');
      submitBtn.disabled = placedLetters.length === 0;
      if (placedLetters.length > 0) {
        submitBtn.onclick = () => checkTapWord();
      }
    };

    window.placeLetter = (idx) => {
      placedLetters.push(availableLetters[idx]);
      availableLetters[idx] = null;
      render();
    };

    window.removeLetter = (idx) => {
      const letter = placedLetters[idx];
      const emptyIdx = availableLetters.indexOf(null);
      if (emptyIdx >= 0) availableLetters[emptyIdx] = letter;
      else availableLetters.push(letter);
      placedLetters.splice(idx, 1);
      render();
    };

    const checkTapWord = () => {
      const typed = placedLetters.join('');
      const isCorrect = typed.toLowerCase() === exercise.answer.toLowerCase();

      document.getElementById('placed-area').classList.add(isCorrect ? 'correct-border' : 'wrong-border');

      if (isCorrect) {
        ExerciseEngine.handleCorrect();
        this.showFeedback(true, '完美！', `「${exercise.answer}」拼對了！`);
        SoundManager.speak(exercise.answer);
        const rect = document.getElementById('placed-area').getBoundingClientRect();
        Utils.createParticles(document.body, rect.left + rect.width/2, rect.top + rect.height/2, 12);
        this.maybeShowDiamondPopup();
      } else {
        ExerciseEngine.handleWrong();
        this.renderHearts();
        this.showFeedback(false, '不對喔！', `正確答案是：${exercise.answer}`);
      }

      this.enableNextButton();
    };

    render();
  },

  // 題型3: 句子排列
  renderArrangeSentence(exercise, container) {
    let placedWords = [];
    let availableWords = [...exercise.wordBanks];

    const render = () => {
      container.innerHTML = `
        <div class="exercise-question">
          <div class="q-type-label">📝 排列句子</div>
          <div class="q-text">${exercise.question}</div>
        </div>
        <div class="sentence-arrange-area" id="sentence-area">
          ${placedWords.map((w, i) => `
            <div class="word-token placed" onclick="removeWord(${i})">${w}</div>
          `).join('')}
          ${placedWords.length === 0 ? '<span style="color:var(--gray-300);font-size:0.9rem">點選下方單字來組成句子</span>' : ''}
        </div>
        <div class="word-token-bank">
          ${availableWords.map((w, i) => w !== null ? `
            <div class="word-token available" onclick="placeWord(${i})">${w}</div>
          ` : '<div class="word-token available" style="opacity:0;pointer-events:none">X</div>').join('')}
        </div>
      `;

      const submitBtn = document.getElementById('submit-btn');
      submitBtn.disabled = placedWords.length === 0;
      if (placedWords.length > 0) {
        submitBtn.onclick = () => checkSentence();
      }
    };

    window.placeWord = (idx) => {
      placedWords.push(availableWords[idx]);
      availableWords[idx] = null;
      render();
    };

    window.removeWord = (idx) => {
      const word = placedWords[idx];
      const emptyIdx = availableWords.indexOf(null);
      if (emptyIdx >= 0) availableWords[emptyIdx] = word;
      else availableWords.push(word);
      placedWords.splice(idx, 1);
      render();
    };

    const checkSentence = () => {
      const typed = placedWords.join(' ');
      const isCorrect = typed.toLowerCase() === exercise.answer.toLowerCase();

      if (isCorrect) {
        ExerciseEngine.handleCorrect();
        this.showFeedback(true, '完美！', `「${exercise.answer}」`);
        SoundManager.speak(exercise.answer);
        const rect = document.getElementById('sentence-area').getBoundingClientRect();
        Utils.createParticles(document.body, rect.left + rect.width/2, rect.top + rect.height/2, 12);
        this.maybeShowDiamondPopup();
      } else {
        ExerciseEngine.handleWrong();
        this.renderHearts();
        this.showFeedback(false, '再想想！', `正確答案是：${exercise.answer}`);
      }

      this.enableNextButton();
    };

    render();
  },

  showFeedback(correct, title, detail) {
    const panel = document.getElementById('feedback-panel');
    panel.className = `feedback-panel ${correct ? 'correct' : 'wrong'}`;
    panel.style.display = 'flex';
    panel.innerHTML = `
      <span class="feedback-icon">${correct ? '🎉' : '😅'}</span>
      <div class="feedback-content">
        <div class="feedback-title">${title}</div>
        <div class="feedback-detail">${detail}</div>
      </div>
    `;
  },

  enableNextButton() {
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.textContent = ExerciseEngine.currentIndex < ExerciseEngine.currentExercises.length - 1
      ? '繼續 →' : '完成！🎊';
    submitBtn.className = 'submit-btn next';
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.nextQuestion();
  },

  nextQuestion() {
    if (ExerciseEngine.next()) {
      this.renderNextExercise();
    } else {
      ExerciseEngine.finish();
    }
  },

  maybeShowDiamondPopup() {
    if (ExerciseEngine.correctCount % 3 === 0 && ExerciseEngine.correctCount > 0) {
      const popup = document.createElement('div');
      popup.className = 'diamond-popup';
      popup.innerHTML = `
        <span class="diamond-popup-emoji">💎</span>
        <div class="diamond-popup-text">+1 鑽石！</div>
        <div style="font-size:0.85rem;color:var(--gray-400);margin-top:4px">獎勵達成！</div>
      `;
      document.body.appendChild(popup);
      setTimeout(() => popup.remove(), 1800);
    }
  },

  // ── 完成畫面 ──
  showComplete(result) {
    const el = document.getElementById('complete-content');
    const isPerfect = result.perfect;

    el.innerHTML = `
      <span class="complete-emoji">${isPerfect ? '🏆' : result.accuracy >= 80 ? '⭐' : '💪'}</span>
      <div class="complete-title">${isPerfect ? '完美！' : result.accuracy >= 80 ? '太棒了！' : '繼續加油！'}</div>
      <div class="complete-subtitle">${result.correctCount}/${result.total} 題答對</div>

      ${isPerfect ? '<div class="perfect-badge">⭐ 完美分數！</div>' : ''}

      <div class="complete-stats">
        <div class="complete-stat xp-stat">
          <span class="stat-icon-lg">⚡</span>
          <div class="stat-num">+${result.xpEarned}</div>
          <div class="stat-label">XP 經驗值</div>
        </div>
        <div class="complete-stat diamonds-stat">
          <span class="stat-icon-lg">💎</span>
          <div class="stat-num">+${result.diamondsEarned}</div>
          <div class="stat-label">鑽石</div>
        </div>
        <div class="complete-stat accuracy-stat">
          <span class="stat-icon-lg">🎯</span>
          <div class="stat-num">${result.accuracy}%</div>
          <div class="stat-label">正確率</div>
        </div>
      </div>

      <div class="complete-actions">
        <button class="action-btn primary" onclick="UI.startExercise('${ExerciseEngine.currentLesson.id}')">
          🔄 再練習一次
        </button>
        <button class="action-btn secondary" onclick="UI.showScreen('lesson-select')">
          📚 回到課程
        </button>
        <button class="action-btn secondary" onclick="UI.showScreen('home'); UI.renderHome()">
          🏠 回到主畫面
        </button>
      </div>
    `;

    this.showScreen('complete');
    this.updateTopBar();
  },

  // ── 統計畫面 ──
  renderStats() {
    const el = document.getElementById('stats-content');
    el.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card" style="border-bottom-color: var(--yellow)">
          <span class="stat-card-icon">⚡</span>
          <div class="stat-card-val">${GameState.xp}</div>
          <div class="stat-card-label">總 XP 經驗值</div>
        </div>
        <div class="stat-card" style="border-bottom-color: var(--blue)">
          <span class="stat-card-icon">💎</span>
          <div class="stat-card-val">${GameState.diamonds}</div>
          <div class="stat-card-label">鑽石總數</div>
        </div>
        <div class="stat-card" style="border-bottom-color: var(--orange)">
          <span class="stat-card-icon">🔥</span>
          <div class="stat-card-val">${GameState.streak}</div>
          <div class="stat-card-label">連續天數</div>
        </div>
        <div class="stat-card" style="border-bottom-color: var(--green)">
          <span class="stat-card-icon">🎯</span>
          <div class="stat-card-val">${GameState.getAccuracy()}%</div>
          <div class="stat-card-label">答題正確率</div>
        </div>
        <div class="stat-card" style="border-bottom-color: var(--purple)">
          <span class="stat-card-icon">📚</span>
          <div class="stat-card-val">${GameState.completedLessons.length}</div>
          <div class="stat-card-label">完成課程數</div>
        </div>
        <div class="stat-card" style="border-bottom-color: var(--red)">
          <span class="stat-card-icon">✅</span>
          <div class="stat-card-val">${GameState.totalAnswered}</div>
          <div class="stat-card-label">答題總數</div>
        </div>
      </div>

      <div style="background:white;border-radius:var(--radius);padding:20px;box-shadow:var(--shadow-lg);margin-bottom:16px">
        <div style="font-weight:800;margin-bottom:12px;color:var(--gray-700)">🏆 學習進度</div>
        ${GAME_DATA.levels.map(level => {
          const unlocked = GameState.isLevelUnlocked(level);
          const completedCount = level.lessons.filter(l => GameState.completedLessons.includes(l.id)).length;
          const progress = level.lessons.length > 0 ? (completedCount / level.lessons.length) * 100 : 0;
          return `
            <div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                <span style="font-size:0.88rem;font-weight:700;color:var(--gray-700)">${level.icon} ${level.nameZH}</span>
                <span style="font-size:0.78rem;color:var(--gray-400);font-weight:600">${completedCount}/${level.lessons.length}</span>
              </div>
              <div style="height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden">
                <div style="height:100%;width:${progress}%;background:${unlocked ? level.color : 'var(--gray-300)'};border-radius:4px;transition:width 0.8s"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <button class="action-btn secondary" onclick="if(confirm('確定要重置所有進度嗎？'))UI.resetProgress()">
        🗑️ 重置進度
      </button>
    `;
  },

  resetProgress() {
    localStorage.removeItem('ptBRGame');
    location.reload();
  },

  // 顯示 Toast 訊息
  showToast(msg, color = 'green') {
    const colorMap = {
      green: ['var(--green-light)', 'var(--green-dark)', 'var(--green)'],
      orange: ['#FFF0E0', 'var(--orange-dark)', 'var(--orange)'],
      red: ['var(--red-light)', 'var(--red-dark)', 'var(--red)'],
      blue: ['var(--blue-light)', 'var(--blue-dark)', 'var(--blue)']
    };
    const [bg, text, border] = colorMap[color] || colorMap.green;

    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%);
      background: ${bg}; color: ${text}; border: 2px solid ${border};
      padding: 12px 24px; border-radius: 50px; font-weight: 800;
      font-family: var(--font-main); font-size: 0.95rem; z-index: 9999;
      box-shadow: var(--shadow-lg); white-space: nowrap;
      animation: fadeSlideIn 0.3s ease;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2800);
  },

  findLesson(lessonId) {
    for (const level of GAME_DATA.levels) {
      const lesson = level.lessons.find(l => l.id === lessonId);
      if (lesson) return lesson;
    }
    return null;
  }
};
