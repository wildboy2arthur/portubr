// 英文學習遊戲 - 資料庫
const GAME_DATA = {
  levels: [
    {
      id: 1,
      name: "Hello! Greetings",
      nameZH: "打招呼 · 問候語",
      icon: "👋",
      color: "#58CC02",
      requiredXP: 0,
      lessons: [
        {
          id: "1-1",
          name: "基礎問候",
          type: "vocabulary",
          words: [
            { en: "hello", zh: "你好", emoji: "👋", example: "Hello! How are you?" },
            { en: "good morning", zh: "早安", emoji: "🌅", example: "Good morning! Have a nice day!" },
            { en: "good afternoon", zh: "午安", emoji: "☀️", example: "Good afternoon! How is it going?" },
            { en: "good night", zh: "晚安", emoji: "🌙", example: "Good night! Sweet dreams!" },
            { en: "goodbye", zh: "再見", emoji: "👏", example: "Goodbye! See you tomorrow!" },
            { en: "thank you", zh: "謝謝", emoji: "🙏", example: "Thank you so much!" },
            { en: "please", zh: "請", emoji: "✨", example: "Please help me." },
            { en: "sorry", zh: "對不起", emoji: "😔", example: "I am sorry for that." }
          ]
        },
        {
          id: "1-2",
          name: "自我介紹",
          type: "vocabulary",
          words: [
            { en: "I", zh: "我", emoji: "🧑", example: "I am a student." },
            { en: "you", zh: "你/您", emoji: "👤", example: "You speak English well." },
            { en: "he", zh: "他", emoji: "👦", example: "He is my friend." },
            { en: "she", zh: "她", emoji: "👧", example: "She is very kind." },
            { en: "we", zh: "我們", emoji: "👫", example: "We are classmates." },
            { en: "name", zh: "名字", emoji: "📛", example: "My name is Arthur." },
            { en: "friend", zh: "朋友", emoji: "🤝", example: "He is my best friend." },
            { en: "nice to meet you", zh: "很高興認識你", emoji: "😊", example: "Nice to meet you!" }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Numbers & Colors",
      nameZH: "數字與顏色",
      icon: "🔢",
      color: "#FF4B4B",
      requiredXP: 50,
      lessons: [
        {
          id: "2-1",
          name: "數字 1–10",
          type: "vocabulary",
          words: [
            { en: "one", zh: "一", emoji: "1️⃣", example: "I have one brother." },
            { en: "two", zh: "二", emoji: "2️⃣", example: "Two cats are sleeping." },
            { en: "three", zh: "三", emoji: "3️⃣", example: "Three books on the desk." },
            { en: "four", zh: "四", emoji: "4️⃣", example: "Four friends arrived." },
            { en: "five", zh: "五", emoji: "5️⃣", example: "Five red apples." },
            { en: "six", zh: "六", emoji: "6️⃣", example: "Six beautiful flowers." },
            { en: "seven", zh: "七", emoji: "7️⃣", example: "Seven days in a week." },
            { en: "eight", zh: "八", emoji: "8️⃣", example: "Eight hours of sleep." },
            { en: "nine", zh: "九", emoji: "9️⃣", example: "Nine stars are shining." },
            { en: "ten", zh: "十", emoji: "🔟", example: "Ten fingers on my hands." }
          ]
        },
        {
          id: "2-2",
          name: "顏色",
          type: "vocabulary",
          words: [
            { en: "red", zh: "紅色", emoji: "🔴", example: "The car is red." },
            { en: "blue", zh: "藍色", emoji: "🔵", example: "The sky is blue." },
            { en: "green", zh: "綠色", emoji: "🟢", example: "The grass is green." },
            { en: "yellow", zh: "黃色", emoji: "🟡", example: "The sun is yellow." },
            { en: "white", zh: "白色", emoji: "⬜", example: "The snow is white." },
            { en: "black", zh: "黑色", emoji: "⬛", example: "The cat is black." },
            { en: "purple", zh: "紫色", emoji: "🟣", example: "The flower is purple." },
            { en: "orange", zh: "橘色", emoji: "🟠", example: "The orange is orange." }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "Family",
      nameZH: "家庭成員",
      icon: "👨‍👩‍👧‍👦",
      color: "#FF9600",
      requiredXP: 120,
      lessons: [
        {
          id: "3-1",
          name: "家人",
          type: "vocabulary",
          words: [
            { en: "father", zh: "爸爸", emoji: "👨", example: "My father is a doctor." },
            { en: "mother", zh: "媽媽", emoji: "👩", example: "My mother cooks well." },
            { en: "brother", zh: "兄弟", emoji: "👦", example: "My brother studies hard." },
            { en: "sister", zh: "姐妹", emoji: "👧", example: "My sister is pretty." },
            { en: "grandfather", zh: "爺爺/外公", emoji: "👴", example: "My grandfather is 70 years old." },
            { en: "grandmother", zh: "奶奶/外婆", emoji: "👵", example: "My grandmother bakes cakes." },
            { en: "son", zh: "兒子", emoji: "👶", example: "My son is clever." },
            { en: "daughter", zh: "女兒", emoji: "👼", example: "My daughter loves music." }
          ]
        }
      ]
    },
    {
      id: 4,
      name: "Food & Drinks",
      nameZH: "食物與飲料",
      icon: "🍽️",
      color: "#CE82FF",
      requiredXP: 200,
      lessons: [
        {
          id: "4-1",
          name: "食物",
          type: "vocabulary",
          words: [
            { en: "rice", zh: "米飯", emoji: "🍚", example: "I eat rice every day." },
            { en: "bread", zh: "麵包", emoji: "🍞", example: "Warm bread in the morning." },
            { en: "chicken", zh: "雞肉", emoji: "🍗", example: "Grilled chicken with salad." },
            { en: "fruit", zh: "水果", emoji: "🍎", example: "Eat more fruit!" },
            { en: "apple", zh: "蘋果", emoji: "🍎", example: "An apple a day." },
            { en: "banana", zh: "香蕉", emoji: "🍌", example: "The banana is yellow." },
            { en: "sandwich", zh: "三明治", emoji: "🥪", example: "A delicious sandwich." },
            { en: "noodles", zh: "麵條", emoji: "🍜", example: "I love noodles." }
          ]
        },
        {
          id: "4-2",
          name: "飲料",
          type: "vocabulary",
          words: [
            { en: "water", zh: "水", emoji: "💧", example: "Drink more water!" },
            { en: "juice", zh: "果汁", emoji: "🧃", example: "Orange juice is tasty." },
            { en: "coffee", zh: "咖啡", emoji: "☕", example: "A cup of coffee." },
            { en: "milk", zh: "牛奶", emoji: "🥛", example: "Cold milk is refreshing." },
            { en: "tea", zh: "茶", emoji: "🍵", example: "Green tea is healthy." },
            { en: "soda", zh: "汽水", emoji: "🥤", example: "Cold soda on a hot day." }
          ]
        }
      ]
    },
    {
      id: 5,
      name: "School & Objects",
      nameZH: "學校與物品",
      icon: "🎒",
      color: "#1CB0F6",
      requiredXP: 300,
      lessons: [
        {
          id: "5-1",
          name: "學校用品",
          type: "vocabulary",
          words: [
            { en: "book", zh: "書本", emoji: "📚", example: "The book is interesting." },
            { en: "notebook", zh: "筆記本", emoji: "📓", example: "My notebook is full." },
            { en: "pencil", zh: "鉛筆", emoji: "✏️", example: "A yellow pencil." },
            { en: "pen", zh: "原子筆", emoji: "🖊️", example: "The blue pen writes well." },
            { en: "eraser", zh: "橡皮擦", emoji: "🩹", example: "Can I borrow your eraser?" },
            { en: "backpack", zh: "背包", emoji: "🎒", example: "My backpack is red." },
            { en: "ruler", zh: "尺", emoji: "📏", example: "The ruler is 30 cm long." },
            { en: "scissors", zh: "剪刀", emoji: "✂️", example: "The scissors cut paper." }
          ]
        },
        {
          id: "5-2",
          name: "學校場所",
          type: "vocabulary",
          words: [
            { en: "school", zh: "學校", emoji: "🏫", example: "I go to school every day." },
            { en: "classroom", zh: "教室", emoji: "🏛️", example: "The classroom is big." },
            { en: "library", zh: "圖書館", emoji: "📖", example: "I study in the library." },
            { en: "playground", zh: "操場", emoji: "⛹️", example: "We play on the playground." },
            { en: "teacher", zh: "老師", emoji: "👩‍🏫", example: "The teacher explains well." },
            { en: "student", zh: "學生", emoji: "👨‍🎓", example: "The student studies hard." },
            { en: "homework", zh: "作業", emoji: "📝", example: "I finish my homework." },
            { en: "exam", zh: "考試", emoji: "📋", example: "The exam is tomorrow." }
          ]
        }
      ]
    },
    {
      id: 6,
      name: "Action Verbs",
      nameZH: "動作動詞",
      icon: "⚡",
      color: "#FF6B6B",
      requiredXP: 420,
      lessons: [
        {
          id: "6-1",
          name: "常用動詞",
          type: "vocabulary",
          words: [
            { en: "be", zh: "是/在", emoji: "✨", example: "I am happy today." },
            { en: "have", zh: "有", emoji: "💼", example: "I have two brothers." },
            { en: "do", zh: "做", emoji: "🔧", example: "I do my homework." },
            { en: "go", zh: "去", emoji: "🚶", example: "I go to school." },
            { en: "come", zh: "來", emoji: "🏃", example: "Come with me!" },
            { en: "speak", zh: "說話", emoji: "💬", example: "I speak English." },
            { en: "like", zh: "喜歡", emoji: "❤️", example: "I like music." },
            { en: "want", zh: "想要", emoji: "⭐", example: "I want some water." }
          ]
        },
        {
          id: "6-2",
          name: "日常動詞",
          type: "vocabulary",
          words: [
            { en: "eat", zh: "吃", emoji: "🍽️", example: "I eat rice every day." },
            { en: "drink", zh: "喝", emoji: "🥤", example: "I drink a lot of water." },
            { en: "sleep", zh: "睡覺", emoji: "😴", example: "I sleep eight hours." },
            { en: "study", zh: "學習", emoji: "📚", example: "I study English." },
            { en: "work", zh: "工作", emoji: "💼", example: "I work every day." },
            { en: "play", zh: "玩/打球", emoji: "⚽", example: "I play soccer." },
            { en: "listen", zh: "聽", emoji: "👂", example: "I listen to music." },
            { en: "watch", zh: "看", emoji: "👁️", example: "I watch TV." }
          ]
        }
      ]
    },
    {
      id: 7,
      name: "Daily Sentences",
      nameZH: "日常句型",
      icon: "💬",
      color: "#89C4E1",
      requiredXP: 560,
      lessons: [
        {
          id: "7-1",
          name: "問句句型",
          type: "sentences",
          sentences: [
            {
              en: "What is your name?",
              zh: "你叫什麼名字？",
              words: ["What", "is", "your", "name"],
              answer: "What is your name?"
            },
            {
              en: "How old are you?",
              zh: "你幾歲？",
              words: ["How", "old", "are", "you"],
              answer: "How old are you?"
            },
            {
              en: "Where are you from?",
              zh: "你從哪裡來？",
              words: ["Where", "are", "you", "from"],
              answer: "Where are you from?"
            },
            {
              en: "Where do you live?",
              zh: "你住在哪裡？",
              words: ["Where", "do", "you", "live"],
              answer: "Where do you live?"
            },
            {
              en: "Do you speak English?",
              zh: "你說英語嗎？",
              words: ["Do", "you", "speak", "English"],
              answer: "Do you speak English?"
            },
            {
              en: "What do you like to do?",
              zh: "你喜歡做什麼？",
              words: ["What", "do", "you", "like", "to", "do"],
              answer: "What do you like to do?"
            }
          ]
        }
      ]
    },
    {
      id: 8,
      name: "Time & Date",
      nameZH: "時間與日期",
      icon: "🗓️",
      color: "#FFD700",
      requiredXP: 700,
      lessons: [
        {
          id: "8-1",
          name: "星期",
          type: "vocabulary",
          words: [
            { en: "Monday", zh: "星期一", emoji: "1️⃣", example: "Monday is the start of the week." },
            { en: "Tuesday", zh: "星期二", emoji: "2️⃣", example: "I have class on Tuesday." },
            { en: "Wednesday", zh: "星期三", emoji: "3️⃣", example: "Wednesday is the middle of the week." },
            { en: "Thursday", zh: "星期四", emoji: "4️⃣", example: "I do sports on Thursday." },
            { en: "Friday", zh: "星期五", emoji: "5️⃣", example: "Friday is my favorite day!" },
            { en: "Saturday", zh: "星期六", emoji: "🎉", example: "Saturday is a leisure day." },
            { en: "Sunday", zh: "星期日", emoji: "😴", example: "I rest with family on Sunday." }
          ]
        },
        {
          id: "8-2",
          name: "時間表達",
          type: "vocabulary",
          words: [
            { en: "today", zh: "今天", emoji: "📅", example: "Today is a beautiful day." },
            { en: "tomorrow", zh: "明天", emoji: "🌅", example: "There is an exam tomorrow." },
            { en: "yesterday", zh: "昨天", emoji: "🔙", example: "Yesterday was fun." },
            { en: "morning", zh: "早上", emoji: "🌄", example: "I have coffee in the morning." },
            { en: "afternoon", zh: "下午", emoji: "🌞", example: "I go to the park in the afternoon." },
            { en: "evening", zh: "晚上", emoji: "🌃", example: "I study in the evening." },
            { en: "now", zh: "現在", emoji: "⏰", example: "Now is the time to study." },
            { en: "always", zh: "總是", emoji: "♾️", example: "I always brush my teeth." }
          ]
        }
      ]
    }
  ]
};

// 每日練習句子
const DAILY_PHRASES = [
  { en: "How are you?", zh: "你好嗎？" },
  { en: "I am fine!", zh: "我很好！" },
  { en: "See you later!", zh: "待會見！" },
  { en: "Excuse me.", zh: "打擾一下。" },
  { en: "I am sorry!", zh: "對不起！" },
  { en: "I don't understand.", zh: "我不明白。" },
  { en: "Can you repeat that?", zh: "可以再說一次嗎？" },
  { en: "I don't know.", zh: "我不知道。" },
  { en: "That's great!", zh: "太棒了！" },
  { en: "I miss you!", zh: "我想你！" }
];
