export const CURRENT_USER = "bibnaq"

export const ROLES = {
  admin:    { label: "Администратор", badges: [{ grad: "from-indigo-500 to-violet-600", glow: "rgba(99,102,241,.8)", sym: "A" }] },
  dev:      { label: "Разработчик",   badges: [{ grad: "from-blue-500 to-blue-700", glow: "rgba(59,130,246,.8)", sym: "✓" }, { grad: "from-green-400 to-green-700", glow: "rgba(34,197,94,.8)", sym: "✓" }] },
  verified: { label: "Верифицирован", badges: [{ grad: "from-blue-500 to-blue-700", glow: "rgba(59,130,246,.8)", sym: "✓" }, { grad: "from-green-400 to-green-700", glow: "rgba(34,197,94,.8)", sym: "✓" }] },
  user:     { label: "Пользователь",  badges: [] },
}

export const INIT_USERS = {
  bibnaq:       { name: "bibnaq",            role: "admin",    avatar: "🅱️", bio: "Основатель ИТД+",       followers: 1024, following: 42 },
  AviasMemes:   { name: "Авиасейлс Memes",   role: "dev",      avatar: "✈️", bio: "Мемы про авиацию 24/7", followers: 198,  following: 87 },
  Rentaro:      { name: "Rentaro",            role: "user",     avatar: "🎮", bio: "Геймер",                followers: 56,   following: 120 },
  SOUNDOVERLOAD:{ name: "SOUNDOVERLOAd_o",   role: "verified", avatar: "🎵", bio: "Музыкант | Продюсер",   followers: 3400, following: 210 },
  devMike:      { name: "DevMike",            role: "dev",      avatar: "💻", bio: "Full-stack разраб",     followers: 780,  following: 65 },
}

export const INIT_POSTS = [
  { id:"1", author:"bibnaq",        time:"1 ч.",   tags:["#Анонс"],          content:"ИТД+ v2.5.0 теперь доступен! Новый дизайн и панель администратора 🎉", likes:88,  comments:12, reposts:20, views:998, hidden:false, pinned:true  },
  { id:"2", author:"AviasMemes",    time:"1 мин.", tags:["#Мем","#ЧПЧ"],     content:"Подпишись, немного осталось до 200 сабов! 🚀",                           likes:0,   comments:0,  reposts:0,  views:9,   hidden:false, pinned:false },
  { id:"3", author:"SOUNDOVERLOAD", time:"5 мин.", tags:["#Музыка"],         content:"Новый трек вышел! Слушайте на всех платформах 🎵",                        likes:12,  comments:3,  reposts:2,  views:145, hidden:false, pinned:false },
  { id:"4", author:"Rentaro",       time:"10 мин.",tags:[],                  content:"Всем привет! Сегодня стримлю в 20:00 🔥",                                 likes:1,   comments:0,  reposts:0,  views:27,  hidden:false, pinned:false },
  { id:"5", author:"devMike",       time:"30 мин.",tags:["#Dev"],            content:"Next.js + Vercel — deploy за 30 секунд. Магия ✨",                         likes:34,  comments:8,  reposts:5,  views:312, hidden:false, pinned:false },
]
