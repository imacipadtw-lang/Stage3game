/* 《小幫手的一天 Helper's Day》的清單：單字、句型、課文、題目都在這裡。
   要加或改內容，只改這個檔，網頁不用動。照上面一筆的格式複製一行來改。
   這個網頁有配好的錄音：新加的英文要另外配音。 */
const DATA = [
 {id:67,en:"We reuse bags.",zh:"我們重複使用袋子。",w:"reuse",wz:"再利用",pic:"bags",who:"we",sc:"town",pz:"把袋子再用一次，愛地球。"},
 {id:68,en:"I rest after lunch.",zh:"我午飯後休息。",w:"rest",wz:"休息",pic:"bed",who:"I",sc:"home",pz:"吃完午餐休息一下。"},
 {id:69,en:"He repeats the words.",zh:"他重複那些詞。",w:"repeat",wz:"重複",pic:"speak",who:"he",sc:"school",pz:"跟著再說一次。"},
 {id:70,en:"She runs fast.",zh:"她跑得很快。",w:"run",wz:"跑",pic:"run",who:"she",sc:"school",pz:"跑步很快。"},
 {id:71,en:"I put it here.",zh:"我把它放在這裡。",w:"put",wz:"放",pic:"box",who:"I",sc:"home",pz:"把東西放好。"},
 {id:72,en:"We prepare food.",zh:"我們準備食物。",w:"prepare",wz:"準備",pic:"cook",who:"we",sc:"home",pz:"一起準備吃的。"},
 {id:73,en:"They pick flowers.",zh:"他們摘花。",w:"pick",wz:"挑選",pic:"flowers",who:"they",sc:"town",pz:"摘花。"},
 {id:74,en:"He pays for the book.",zh:"他付書錢。",w:"pay",wz:"付",pic:"card",who:"he",sc:"town",pz:"付錢買書。"},
 {id:75,en:"I write a story.",zh:"我寫故事。",w:"write",wz:"寫",pic:"write",who:"I",sc:"school",pz:"寫一個故事。"},
 {id:76,en:"She cleans the room.",zh:"她清潔房間。",w:"clean",wz:"清潔",pic:"broom",who:"she",sc:"home",pz:"打掃房間。"},
 {id:77,en:"We find the key.",zh:"我們找到鑰匙。",w:"find",wz:"找到",pic:"key",who:"we",sc:"town",pz:"找到鑰匙了。"},
 {id:78,en:"Don't hurt yourself.",zh:"不要傷害自己。",w:"hurt",wz:"傷害",pic:"bandage",who:"you",sc:"town",pz:"小心，別受傷。"},
 {id:79,en:"He helps his mom.",zh:"他幫助媽媽。",w:"help",wz:"幫助",pic:"help",who:"he",sc:"home",pz:"幫媽媽的忙。"},
 {id:80,en:"I miss my friend.",zh:"我想念我的朋友。",w:"miss",wz:"想念",pic:"letter",who:"I",sc:"school",pz:"想念朋友。"},
 {id:81,en:"She needs a pen.",zh:"她需要一支筆。",w:"need",wz:"需要",pic:"pen",who:"she",sc:"school",pz:"需要一支筆。"},
 {id:82,en:"I want to play.",zh:"我想玩。",w:"want to",wz:"想要",pic:"ball",who:"I",sc:"school",pz:"想要去玩。"},
 {id:83,en:"Try again.",zh:"再試一次。",w:"try",wz:"嘗試",pic:"repeat",who:"you",sc:"school",pz:"再試一次！"},
 {id:84,en:"I have to go.",zh:"我必須走了。",w:"have to",wz:"必須",pic:"door",who:"I",sc:"town",pz:"該走了。"},
 {id:85,en:"We wash our hands.",zh:"我們洗手。",w:"wash hands",wz:"洗手",pic:"soap",who:"we",sc:"home",pz:"洗手。"},
 {id:86,en:"Wear a mask, please.",zh:"請戴口罩。",w:"wear a mask",wz:"戴口罩",pic:"mask",who:"you",sc:"home",pz:"戴上口罩。"}
];

const SCENES = {
 home:{zh:"早上在家",en:"Morning at Home",img:"home",bg:"#fff1d6",dot:"#ffe3b3"},
 school:{zh:"在學校",en:"At School",img:"school",bg:"#e3f2ff",dot:"#c9e4ff"},
 town:{zh:"下午在小鎮",en:"Afternoon in Town",img:"town",bg:"#e6f7e9",dot:"#c6ecd0"}
};

const WHO = [["I","我"],["he","他"],["she","她"],["we","我們"],["they","他們"],["you","你"]];

const WHO_EN = {I:"I",he:"He",she:"She",we:"We",they:"They",you:"You"};

const ROUND_META = [
 {tag:"Round 1 · Listen & Do",sc:"home",zh:"聽了就做",en:"Tap what you hear. The helper will do it!"},
 {tag:"Round 2 · Who?",sc:"school",zh:"誰在做？",en:"Who is doing it?"},
 {tag:"Round 3 · Build it",sc:"town",zh:"排排句",en:"Tap the words in order."}
];
