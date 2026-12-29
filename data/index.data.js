// 模擬資料：之後可替換為真實來源
window.NEST_DATA = {
  defaultAvatar:"assets/images/avatar-default.png", // 尚未提供頭像的成員使用
  // 首頁橫幅輪播：最多 5 張，替換 src / alt 即可
  heroSlides: [
    {src:"assets/images/hero-moon.png", alt:"貓窩成員一起坐在月球上望著地球"},
    {src:"assets/images/hero-02.png", alt:"貓窩橫幅圖 2"},
    {src:"assets/images/hero-03.png", alt:"貓窩橫幅圖 3"},
    {src:"assets/images/hero-04.png", alt:"貓窩橫幅圖 4"}
  ],
  // 性格維度（參考貓咪性格測驗的四個面向，1～5 分）
  traitDims: [["親密","獨立","依戀"],["活動","觀察","活躍"],["主導","順從","主導"],["冒險","室內","戶外"]],
  discordUrl: "https://discord.com",
  announcements: [
    {date:"2026.09.01", title:"活動公告-長輩圖製作活動", body:"米娜桑❤️<br>時間已經進入九月份了<br>相信大家應該是該上課上課 該上班上班 該生活生活吧<br>......."},
    {date:"2026.08.31", title:"活動公告-月貓族拍攝", body:"伺服器的頻道圖示與歡迎訊息換上冬季版本了，感謝幫忙整理頻道的幾位貓貓，今年也請多多照顧這個小窩。"},
    {date:"2026.08.04", title:"貓窩tag募集", body:"原定年底結束的紀念印章蒐集延長到 1 月中旬。還沒蓋完章的貓貓，慢慢來，不用趕。"},
    {date:"2026.07.25", title:"龍x貓-夏日泳裝活動", body:"本月有七位新朋友加入貓窩。歡迎來到這裡，記得到自我介紹頻道留下你的小檔案，讓大家認識你。"},
    {date:"2026.05.20", title:"520特別活動", body:"我們微調了語音頻道禮儀與頻道分類，詳細內容放在「關於貓窩」。核心不變：友善、尊重、輕鬆相處。"}
  ],
  members: [
    {id:"mochi", breed:"布偶貓", traits:[4, 2, 2, 2], charm:"溫柔的聆聽者", name:"麻糬", bio:"喜歡在深夜的語音頻道聊天，隨身帶著一本旅行手帳。", fur:"#F1E3CC", ear:"#D9B98F"},
    {id:"azuki", breed:"暹羅貓", traits:[2, 2, 5, 4], charm:"話癆貓家裡的大將", result:"assets/images/personality-siamese.png", featured:true, name:"雞老大", bio:"貓窩老大，不是在睡覺就是在高難的路上。", img:"assets/images/avatar-azuki.png", fur:"#C9A27E", ear:"#9B7552"},
    {id:"matcha", breed:"藍貓", traits:[3, 1, 2, 1], charm:"安靜卻很可靠的存在", name:"抹茶", bio:"慢熱但很可靠，最愛窩在角落看大家聊天。", fur:"#C9D3BE", ear:"#8C9B85"},
    {id:"kinako", breed:"橘貓", traits:[5, 5, 3, 3], charm:"走到哪都有笑聲", name:"黃豆粉", bio:"自稱貓窩的氣氛擔當，笑聲很有感染力。", fur:"#EBCB93", ear:"#C79A52"},
    {id:"sumi", breed:"黑貓", traits:[2, 1, 3, 2], charm:"神祕又幽默的觀察者", name:"墨墨", bio:"安靜的觀察者，偶爾丟出一句讓大家笑翻的話。", fur:"#6E625A", ear:"#4A403A"},
    {id:"momo", breed:"三花貓", traits:[4, 4, 2, 5], charm:"愛探索的紀念品收藏家", name:"桃桃", bio:"愛拍照、愛收集紀念品，抽屜裡全是印章與票根。", fur:"#EBD0C6", ear:"#C99D8F"}
  ],
  events: [
    {title:"新春麻將大賽", date:"2027.02.05（五）", time:"", img:"assets/images/event-mahjong.png", alt:"新春麻將大賽", desc:"過年期間，一起來拚拚手氣，拿拿獎勵吧!", detail:"過年期間，一起來拚拚手氣，拿拿獎勵吧！詳細時間與規則請見 Discord 活動公告。"}
  ],
  memories: [
    {date:"2026.12.18", title:"龍x貓聖誕節走秀活動", desc:"繁中服迎來一週年🎉<br>各位也在艾奧傑亞生活了一段日子<br>相信大家都是真的很喜歡在艾奧傑亞的時光❤️<br>這次龍群跟貓群一起辦一個年終聖誕活動🎄", img:"assets/images/memory-xmas.png", alt:"龍x貓聖誕節走秀活動"},
    {date:"2026.09.19", title:"月球貓咪族拍攝", desc:"一起來製作進版圖大合照!", img:"assets/images/memory-moon.png", alt:"月球貓咪族拍攝"}
  ]
};
