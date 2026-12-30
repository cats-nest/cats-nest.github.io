// 模擬資料：之後可替換為真實來源。img 為頭像、result 為性格測驗結果圖
window.NEST_DATA = {
  discordUrl: "https://discord.gg/7GKb2qHbgM",
  defaultAvatar: "assets/images/avatar-default.png",
  // 紀念印章（每場活動一枚）
  stamps: [
    {id:"anniv", label:"週年", name:"貓窩週年慶"},
    {id:"xmas",  label:"聖誕", name:"聖誕走秀活動"},
    {id:"moon",  label:"月球", name:"月球貓咪族拍攝"},
    {id:"mj",    label:"麻將", name:"新春麻將大賽"},
    {id:"swim",  label:"夏日", name:"夏日泳裝活動"},
    {id:"love",  label:"520",  name:"520 特別活動"}
  ],
  members: [
    {id:"azuki", name:"雞老大", charm:"話癆貓家裡的大將", bio:"貓窩老大，不是在睡覺，就是在高難的路上。", img:"assets/images/avatar-azuki.png", card:"assets/images/member-card-azuki.png", social:{threads:"https://www.threads.net/@sample_cat",plurk:"https://www.plurk.com/sample_cat",x:"https://x.com/sample_cat"}, join:"2025.09.19", stamps:["anniv","xmas","moon","mj","swim","love"]},
    {id:"mochi", social:{threads:"https://www.threads.net/@sample_mochi",x:"https://x.com/sample_mochi"}, name:"麻糬", charm:"溫柔的聆聽者", bio:"喜歡在深夜的語音頻道聊天，隨身帶著一本旅行手帳。", join:"2025.10.02", stamps:["anniv","xmas","moon"]},
    {id:"matcha", social:{plurk:"https://www.plurk.com/sample_matcha"}, name:"抹茶", charm:"安靜卻很可靠的存在", bio:"慢熱但很可靠，最愛窩在角落看大家聊天。", join:"2025.11.15", stamps:["anniv","love"]},
    {id:"kinako", social:{threads:"https://www.threads.net/@sample_kinako",plurk:"https://www.plurk.com/sample_kinako"}, name:"黃豆粉", charm:"走到哪都有笑聲", bio:"自稱貓窩的氣氛擔當，笑聲很有感染力。", join:"2025.12.01", stamps:["anniv","xmas","mj","swim"]},
    {id:"sumi", name:"墨墨", charm:"神祕又幽默的觀察者", bio:"安靜的觀察者，偶爾丟出一句讓大家笑翻的話。", join:"2026.01.20", stamps:["moon"]},
    {id:"momo", name:"桃桃", charm:"愛探索的紀念品收藏家", bio:"愛拍照、愛收集紀念品，抽屜裡全是印章與票根。", join:"2026.03.08", stamps:["anniv","xmas","moon","mj","love"]}
  ]
};
