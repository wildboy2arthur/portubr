// 練習引擎 - 負責所有題型的生成與判斷
const ExerciseEngine = {
  currentLesson: null,
  currentExercises: [],
  currentIndex: 0,
  correctCount: 0,
  hearts: 3,
  xpEarned: 0,
  diamondsEarned: 0,
  onComplete: null,

  // 初始化課程
  initLesson(lesson, onComplete) {
    this.currentLesson = lesson;
    this.onComplete = onComplete;
    this.currentIndex = 0;
    this.correctCount = 0;
    this.hearts = 3;
    this.xpEarned = 0;
    this.diamondsEarned = 0;

    if (lesson.type === 'vocabulary') {
      this.currentExercises = this.generateVocabExercises(lesson.words);
    } else if (lesson.type === 'sentences') {
      this.currentExercises = this.generateSentenceExercises(lesson.sentences);
    }
  },

  // 生成單字練習（混合多種題型）
  generateVocabExercises(words) {
    const exercises = [];
    const shuffled = Utils.shuffle(words);

    shuffled.forEach((word, i) => {
      // 題型 1: 選擇中文對應的葡文圖卡
      exercises.push({
        type: 'word-select',
        question: `哪個是「${word.zh}」的英文？`,
        target: word,
        choices: this.getWrongChoices(words, word, 3),
        answer: word
      });

      // 題型 2: 聽音選字
      if (i % 2 === 0) {
        exercises.push({
          type: 'listen-select',
          question: '聽聽看，選出你聽到的英文單字！',
          audio: word.en,
          target: word,
          choices: this.getWrongChoices(words, word, 3),
          answer: word
        });
      }

      // 題型 3: 填字（拼音組合）
      if (i % 3 === 0 && word.en.length <= 8) {
        exercises.push({
          type: 'tap-word',
          question: `${word.emoji} 「${word.zh}」 用英文怎麼說？`,
          target: word,
          answer: word.en,
          letters: this.generateLetterBanks(word.en)
        });
      }
    });

    return Utils.shuffle(exercises).slice(0, Math.min(exercises.length, 10));
  },

  // 生成句型練習
  generateSentenceExercises(sentences) {
    const exercises = [];
    const shuffled = Utils.shuffle(sentences);

    shuffled.forEach(sentence => {
      // 題型: 排列句子
      exercises.push({
        type: 'arrange-sentence',
        question: `把句子排列出來：「${sentence.zh}」`,
        target: sentence,
        answer: sentence.en,
        wordBanks: Utils.shuffle(sentence.words)
      });
    });

    return exercises.slice(0, 6);
  },

  // 取得錯誤選項
  getWrongChoices(allWords, correct, count) {
    const others = allWords.filter(w => w.en !== correct.en);
    return [correct, ...Utils.sample(others, Math.min(count, others.length))];
  },

  // 產生字母選項（包含多餘的字母）
  generateLetterBanks(word) {
    const letters = word.split('');
    // 加入一些干擾字母
    const extras = 'aeiourstln'.split('').filter(c => !letters.includes(c));
    const distractors = Utils.sample(extras, Math.min(3, extras.length));
    return Utils.shuffle([...letters, ...distractors]);
  },

  // 取得當前題目
  getCurrent() {
    return this.currentExercises[this.currentIndex];
  },

  // 回答正確
  handleCorrect() {
    this.correctCount++;
    this.xpEarned += 10;
    GameState.totalCorrect++;
    GameState.totalAnswered++;
    SoundManager.playSound('correct');

    // 每答對3題獎勵鑽石
    if (this.correctCount % 3 === 0) {
      this.diamondsEarned++;
      GameState.addDiamonds(1);
      SoundManager.playSound('diamond');
    }
  },

  // 回答錯誤
  handleWrong() {
    this.hearts = Math.max(0, this.hearts - 1);
    GameState.totalAnswered++;
    SoundManager.playSound('wrong');
  },

  // 前進到下一題
  next() {
    this.currentIndex++;
    return this.currentIndex < this.currentExercises.length;
  },

  // 完成課程
  finish() {
    const accuracy = this.correctCount / this.currentExercises.length;
    let bonusXP = 0;
    let bonusDiamonds = 0;

    // 完美分數獎勵
    if (accuracy === 1) {
      bonusXP = 20;
      bonusDiamonds = 3;
      SoundManager.playSound('levelup');
    } else if (accuracy >= 0.8) {
      bonusXP = 10;
      bonusDiamonds = 1;
    }

    this.xpEarned += bonusXP;
    this.diamondsEarned += bonusDiamonds;

    GameState.addXP(this.xpEarned);
    GameState.addDiamonds(bonusDiamonds);
    GameState.completeLesson(this.currentLesson.id);
    GameState.updateStreak();

    if (this.onComplete) {
      this.onComplete({
        correctCount: this.correctCount,
        total: this.currentExercises.length,
        xpEarned: this.xpEarned,
        diamondsEarned: this.diamondsEarned,
        accuracy: Math.round(accuracy * 100),
        perfect: accuracy === 1
      });
    }
  }
};
