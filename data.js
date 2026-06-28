// 巴西葡萄牙語學習遊戲 - 資料庫
const GAME_DATA = {
  levels: [
    {
      id: 1,
      name: "Olá! Saudações",
      nameZH: "你好！問候語",
      icon: "👋",
      color: "#58CC02",
      requiredXP: 0,
      lessons: [
        {
          id: "1-1",
          name: "基礎問候",
          type: "vocabulary",
          words: [
            { pt: "olá", zh: "你好", emoji: "👋", example: "Olá! Como vai você?" },
            { pt: "bom dia", zh: "早安", emoji: "🌅", example: "Bom dia! Tudo bem?" },
            { pt: "boa tarde", zh: "午安", emoji: "☀️", example: "Boa tarde! Como está?" },
            { pt: "boa noite", zh: "晚安", emoji: "🌙", example: "Boa noite! Até amanhã." },
            { pt: "tchau", zh: "再見", emoji: "👏", example: "Tchau! Até logo!" },
            { pt: "obrigado", zh: "謝謝(男)", emoji: "🙏", example: "Muito obrigado!" },
            { pt: "obrigada", zh: "謝謝(女)", emoji: "🙏", example: "Muito obrigada!" },
            { pt: "por favor", zh: "請", emoji: "✨", example: "Por favor, me ajude." }
          ]
        },
        {
          id: "1-2",
          name: "自我介紹",
          type: "vocabulary",
          words: [
            { pt: "eu", zh: "我", emoji: "🧑", example: "Eu sou estudante." },
            { pt: "você", zh: "你/您", emoji: "👤", example: "Você fala português?" },
            { pt: "ele", zh: "他", emoji: "👦", example: "Ele é meu amigo." },
            { pt: "ela", zh: "她", emoji: "👧", example: "Ela é minha amiga." },
            { pt: "nós", zh: "我們", emoji: "👫", example: "Nós somos amigos." },
            { pt: "nome", zh: "名字", emoji: "📛", example: "Meu nome é João." },
            { pt: "amigo", zh: "朋友(男)", emoji: "🤝", example: "Ele é meu amigo." },
            { pt: "amiga", zh: "朋友(女)", emoji: "🤝", example: "Ela é minha amiga." }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Números e Cores",
      nameZH: "數字與顏色",
      icon: "🔢",
      color: "#FF4B4B",
      requiredXP: 50,
      lessons: [
        {
          id: "2-1",
          name: "數字 1-10",
          type: "vocabulary",
          words: [
            { pt: "um", zh: "一", emoji: "1️⃣", example: "Eu tenho um irmão." },
            { pt: "dois", zh: "二", emoji: "2️⃣", example: "Dois gatos dormem." },
            { pt: "três", zh: "三", emoji: "3️⃣", example: "Três livros na mesa." },
            { pt: "quatro", zh: "四", emoji: "4️⃣", example: "Quatro amigos chegaram." },
            { pt: "cinco", zh: "五", emoji: "5️⃣", example: "Cinco maçãs vermelhas." },
            { pt: "seis", zh: "六", emoji: "6️⃣", example: "Seis flores lindas." },
            { pt: "sete", zh: "七", emoji: "7️⃣", example: "Sete dias na semana." },
            { pt: "oito", zh: "八", emoji: "8️⃣", example: "Oito horas de sono." },
            { pt: "nove", zh: "九", emoji: "9️⃣", example: "Nove estrelas brilham." },
            { pt: "dez", zh: "十", emoji: "🔟", example: "Dez dedos nas mãos." }
          ]
        },
        {
          id: "2-2",
          name: "顏色",
          type: "vocabulary",
          words: [
            { pt: "vermelho", zh: "紅色", emoji: "🔴", example: "O carro é vermelho." },
            { pt: "azul", zh: "藍色", emoji: "🔵", example: "O céu é azul." },
            { pt: "verde", zh: "綠色", emoji: "🟢", example: "A grama é verde." },
            { pt: "amarelo", zh: "黃色", emoji: "🟡", example: "O sol é amarelo." },
            { pt: "branco", zh: "白色", emoji: "⬜", example: "A neve é branca." },
            { pt: "preto", zh: "黑色", emoji: "⬛", example: "O gato é preto." },
            { pt: "roxo", zh: "紫色", emoji: "🟣", example: "A flor é roxa." },
            { pt: "laranja", zh: "橘色", emoji: "🟠", example: "A laranja é laranja." }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "Família",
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
            { pt: "pai", zh: "爸爸", emoji: "👨", example: "Meu pai é médico." },
            { pt: "mãe", zh: "媽媽", emoji: "👩", example: "Minha mãe cozinha bem." },
            { pt: "irmão", zh: "兄弟", emoji: "👦", example: "Meu irmão estuda muito." },
            { pt: "irmã", zh: "姐妹", emoji: "👧", example: "Minha irmã é bonita." },
            { pt: "avô", zh: "爺爺/外公", emoji: "👴", example: "Meu avô tem 70 anos." },
            { pt: "avó", zh: "奶奶/外婆", emoji: "👵", example: "Minha avó faz bolos." },
            { pt: "filho", zh: "兒子", emoji: "👶", example: "Meu filho é inteligente." },
            { pt: "filha", zh: "女兒", emoji: "👼", example: "Minha filha adora música." }
          ]
        }
      ]
    },
    {
      id: 4,
      name: "Comida e Bebida",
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
            { pt: "arroz", zh: "米飯", emoji: "🍚", example: "Arroz com feijão é gostoso." },
            { pt: "feijão", zh: "黑豆", emoji: "🫘", example: "Feijão é muito nutritivo." },
            { pt: "frango", zh: "雞肉", emoji: "🍗", example: "Frango grelhado com salada." },
            { pt: "pão", zh: "麵包", emoji: "🍞", example: "Pão quentinho de manhã." },
            { pt: "fruta", zh: "水果", emoji: "🍎", example: "Coma mais fruta!" },
            { pt: "maçã", zh: "蘋果", emoji: "🍎", example: "Uma maçã por dia." },
            { pt: "banana", zh: "香蕉", emoji: "🍌", example: "A banana é amarela." },
            { pt: "sanduíche", zh: "三明治", emoji: "🥪", example: "Um sanduíche delicioso." }
          ]
        },
        {
          id: "4-2",
          name: "飲料",
          type: "vocabulary",
          words: [
            { pt: "água", zh: "水", emoji: "💧", example: "Beba mais água!" },
            { pt: "suco", zh: "果汁", emoji: "🧃", example: "Suco de laranja é saboroso." },
            { pt: "café", zh: "咖啡", emoji: "☕", example: "Um café com leite." },
            { pt: "leite", zh: "牛奶", emoji: "🥛", example: "Leite gelado é refrescante." },
            { pt: "chá", zh: "茶", emoji: "🍵", example: "Chá verde é saudável." },
            { pt: "refrigerante", zh: "汽水", emoji: "🥤", example: "Refrigerante gelado." }
          ]
        }
      ]
    },
    {
      id: 5,
      name: "Escola e Objetos",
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
            { pt: "livro", zh: "書本", emoji: "📚", example: "O livro é interessante." },
            { pt: "caderno", zh: "筆記本", emoji: "📓", example: "Meu caderno está cheio." },
            { pt: "lápis", zh: "鉛筆", emoji: "✏️", example: "Um lápis amarelo." },
            { pt: "caneta", zh: "原子筆", emoji: "🖊️", example: "A caneta azul escreve bem." },
            { pt: "borracha", zh: "橡皮擦", emoji: "🩹", example: "Emprestou a borracha?" },
            { pt: "mochila", zh: "背包", emoji: "🎒", example: "Minha mochila é vermelha." },
            { pt: "régua", zh: "尺", emoji: "📏", example: "A régua tem 30 cm." },
            { pt: "tesoura", zh: "剪刀", emoji: "✂️", example: "A tesoura corta papel." }
          ]
        },
        {
          id: "5-2",
          name: "學校場所",
          type: "vocabulary",
          words: [
            { pt: "escola", zh: "學校", emoji: "🏫", example: "Vou para a escola." },
            { pt: "sala de aula", zh: "教室", emoji: "🏛️", example: "A sala de aula é grande." },
            { pt: "biblioteca", zh: "圖書館", emoji: "📖", example: "Estudo na biblioteca." },
            { pt: "quadra", zh: "操場", emoji: "⛹️", example: "Jogo na quadra." },
            { pt: "professor", zh: "老師(男)", emoji: "👨‍🏫", example: "O professor explica bem." },
            { pt: "professora", zh: "老師(女)", emoji: "👩‍🏫", example: "A professora é legal." },
            { pt: "aluno", zh: "學生(男)", emoji: "👨‍🎓", example: "O aluno estuda muito." },
            { pt: "aluna", zh: "學生(女)", emoji: "👩‍🎓", example: "A aluna é dedicada." }
          ]
        }
      ]
    },
    {
      id: 6,
      name: "Verbos Essenciais",
      nameZH: "重要動詞",
      icon: "⚡",
      color: "#FF6B6B",
      requiredXP: 420,
      lessons: [
        {
          id: "6-1",
          name: "常用動詞",
          type: "vocabulary",
          words: [
            { pt: "ser", zh: "是（永久）", emoji: "✨", example: "Eu sou brasileiro." },
            { pt: "estar", zh: "是（暫時）", emoji: "🔄", example: "Estou cansado hoje." },
            { pt: "ter", zh: "有", emoji: "💼", example: "Tenho dois irmãos." },
            { pt: "fazer", zh: "做", emoji: "🔧", example: "Faço minha tarefa." },
            { pt: "ir", zh: "去", emoji: "🚶", example: "Vou para a escola." },
            { pt: "vir", zh: "來", emoji: "🏃", example: "Você vem comigo?" },
            { pt: "falar", zh: "說話", emoji: "💬", example: "Falo português." },
            { pt: "gostar", zh: "喜歡", emoji: "❤️", example: "Gosto de música." }
          ]
        },
        {
          id: "6-2",
          name: "日常動詞",
          type: "vocabulary",
          words: [
            { pt: "comer", zh: "吃", emoji: "🍽️", example: "Como arroz todo dia." },
            { pt: "beber", zh: "喝", emoji: "🥤", example: "Bebo muita água." },
            { pt: "dormir", zh: "睡覺", emoji: "😴", example: "Durmo oito horas." },
            { pt: "estudar", zh: "學習", emoji: "📚", example: "Estudo português." },
            { pt: "trabalhar", zh: "工作", emoji: "💼", example: "Trabalho todo dia." },
            { pt: "jogar", zh: "玩/踢球", emoji: "⚽", example: "Jogo futebol." },
            { pt: "ouvir", zh: "聽", emoji: "👂", example: "Ouço música." },
            { pt: "ver", zh: "看", emoji: "👁️", example: "Vejo televisão." }
          ]
        }
      ]
    },
    {
      id: 7,
      name: "Frases do Dia a Dia",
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
              pt: "Como você se chama?",
              zh: "你叫什麼名字？",
              words: ["Como", "você", "se", "chama"],
              answer: "Como você se chama?"
            },
            {
              pt: "Quantos anos você tem?",
              zh: "你幾歲？",
              words: ["Quantos", "anos", "você", "tem"],
              answer: "Quantos anos você tem?"
            },
            {
              pt: "De onde você é?",
              zh: "你從哪裡來？",
              words: ["De", "onde", "você", "é"],
              answer: "De onde você é?"
            },
            {
              pt: "Onde você mora?",
              zh: "你住在哪裡？",
              words: ["Onde", "você", "mora"],
              answer: "Onde você mora?"
            },
            {
              pt: "Você fala português?",
              zh: "你說葡萄牙語嗎？",
              words: ["Você", "fala", "português"],
              answer: "Você fala português?"
            },
            {
              pt: "O que você gosta de fazer?",
              zh: "你喜歡做什麼？",
              words: ["O", "que", "você", "gosta", "de", "fazer"],
              answer: "O que você gosta de fazer?"
            }
          ]
        }
      ]
    },
    {
      id: 8,
      name: "Tempo e Data",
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
            { pt: "segunda-feira", zh: "星期一", emoji: "1️⃣", example: "Segunda-feira é o começo da semana." },
            { pt: "terça-feira", zh: "星期二", emoji: "2️⃣", example: "Terça-feira tenho aula." },
            { pt: "quarta-feira", zh: "星期三", emoji: "3️⃣", example: "Quarta-feira é o meio da semana." },
            { pt: "quinta-feira", zh: "星期四", emoji: "4️⃣", example: "Quinta-feira faço esporte." },
            { pt: "sexta-feira", zh: "星期五", emoji: "5️⃣", example: "Sexta-feira é o dia favorito!" },
            { pt: "sábado", zh: "星期六", emoji: "🎉", example: "Sábado é dia de lazer." },
            { pt: "domingo", zh: "星期日", emoji: "😴", example: "Domingo descanso em família." }
          ]
        },
        {
          id: "8-2",
          name: "時間表達",
          type: "vocabulary",
          words: [
            { pt: "hoje", zh: "今天", emoji: "📅", example: "Hoje é um lindo dia." },
            { pt: "amanhã", zh: "明天", emoji: "🌅", example: "Amanhã tem prova." },
            { pt: "ontem", zh: "昨天", emoji: "🔙", example: "Ontem foi divertido." },
            { pt: "manhã", zh: "早上", emoji: "🌄", example: "De manhã tomo café." },
            { pt: "tarde", zh: "下午", emoji: "🌞", example: "À tarde vou ao parque." },
            { pt: "noite", zh: "晚上", emoji: "🌃", example: "À noite estudo." },
            { pt: "agora", zh: "現在", emoji: "⏰", example: "Agora é hora de estudar." },
            { pt: "sempre", zh: "總是", emoji: "♾️", example: "Sempre escovo os dentes." }
          ]
        }
      ]
    }
  ]
};

// 每日練習句子
const DAILY_PHRASES = [
  { pt: "Tudo bem?", zh: "一切都好嗎？" },
  { pt: "Tudo ótimo!", zh: "一切都很棒！" },
  { pt: "Até logo!", zh: "待會見！" },
  { pt: "Com licença.", zh: "打擾一下。" },
  { pt: "Desculpe!", zh: "對不起！" },
  { pt: "Não entendi.", zh: "我沒聽懂。" },
  { pt: "Pode repetir?", zh: "可以重複嗎？" },
  { pt: "Eu não sei.", zh: "我不知道。" },
  { pt: "Que legal!", zh: "太棒了！" },
  { pt: "Saudades!", zh: "好想念！" }
];
