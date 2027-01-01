/* 《健康小隊長 Health Hero》的清單：單字、句型、課文、題目都在這裡。
   要加或改內容，只改這個檔，網頁不用動。照上面一筆的格式複製一行來改。
   這個網頁有配好的錄音：新加的英文要另外配音。 */
const DATA = [
 {id:46,en:"My hands are clean.",zh:"我的手很乾淨。",w:"hands",wz:"手",st:"cafe",v:"G",why:"手洗乾淨了，可以安心去餐廳吃午餐。"},
 {id:47,en:"My nose is stuffy.",zh:"我的鼻子塞住了。",w:"nose",wz:"鼻子",st:"tissue",v:"G",why:"鼻子塞住了，先拿衛生紙輕輕擤一擤。"},
 {id:48,en:"My throat hurts.",zh:"我的喉嚨痛。",w:"throat",wz:"喉嚨",st:"nurse",part:"throat",v:"G",why:"喉嚨痛要告訴健康中心的護理師，也記得多喝溫開水。"},
 {id:49,en:"My foot is sore.",zh:"我的腳痛。",w:"foot",wz:"腳",st:"nurse",part:"foot",v:"G",why:"腳痛不要硬撐，請護理師看一看。"},
 {id:50,en:"My eyes are tired.",zh:"我的眼睛累了。",w:"eyes",wz:"眼睛",st:"rest",v:"G",why:"眼睛累了，到休息區坐一下，看看遠方的綠色植物。"},
 {id:51,en:"I brush my teeth.",zh:"我刷牙。",w:"teeth",wz:"牙齒",st:"sink",v:"G",why:"吃完午餐到洗手台刷牙，保護牙齒。"},
 {id:52,en:"My ears are ringing.",zh:"我的耳朵在響。",w:"ears",wz:"耳朵",st:"nurse",part:"ears",v:"G",why:"耳朵一直嗡嗡響，要請護理師檢查。"},
 {id:53,en:"My arm is strong.",zh:"我的手臂很強壯。",w:"arm",wz:"手臂",st:"play",v:"G",why:"手臂很有力氣，到操場一起拔河、運動吧！"},
 {id:54,en:"My back hurts.",zh:"我的背部痛。",w:"back",wz:"背部",st:"nurse",part:"back",v:"G",why:"背痛了，請護理師幫忙看看。"},
 {id:55,en:"My feet are cold.",zh:"我的腳很冷。",w:"feet",wz:"腳",st:"locker",v:"G",why:"腳很冷，到置物櫃拿襪子穿上。"},
 {id:56,en:"My leg is tired.",zh:"我的腿累了。",w:"leg",wz:"腿",st:"rest",v:"G",why:"腿走累了，到休息區坐下來休息。"},
 {id:57,en:"I am thirsty.",zh:"我口渴。",w:"thirsty",wz:"渴",st:"water",v:"G",why:"口渴了，到飲水機喝水。"},
 {id:58,en:"I have a stomachache.",zh:"我胃痛。",w:"stomachache",wz:"胃痛",st:"nurse",part:"stomach",v:"G",why:"肚子（胃）痛，要馬上告訴護理師。"},
 {id:59,en:"I am hungry.",zh:"我餓了。",w:"hungry",wz:"餓",st:"cafe",v:"G",why:"肚子餓了，到餐廳吃飯。"},
 {id:60,en:"I feel sick.",zh:"我感覺不舒服。",w:"sick",wz:"生病",st:"nurse",temp:true,v:"G",why:"覺得不舒服，護理師會先幫你量體溫。"},
 {id:61,en:"My throat is sore.",zh:"我的喉嚨痛。",w:"sore",wz:"痛",st:"nurse",part:"throat",v:"G",why:"sore 也是「痛」的意思。喉嚨痛要找護理師。"},
 {id:62,en:"My nose is runny.",zh:"我流鼻涕。",w:"runny",wz:"流鼻涕的",st:"tissue",v:"G",why:"流鼻涕了，用衛生紙擦乾淨，再去洗手。"},
 {id:63,en:"I have a headache.",zh:"我頭痛。",w:"headache",wz:"頭痛",st:"nurse",part:"head",v:"G",why:"頭痛要告訴護理師。"},
 {id:64,en:"I have a toothache.",zh:"我牙痛了。",w:"toothache",wz:"牙痛",st:"nurse",part:"mouth",v:"G",why:"牙齒痛，先請護理師看看，回家再去看牙醫。"},
 {id:65,en:"Touch your head.",zh:"摸摸你的頭。",w:"head",wz:"頭",cmd:"head"},
 {id:66,en:"Open your mouth.",zh:"張開你的嘴巴。",w:"mouth",wz:"嘴巴",cmd:"mouth"}
];

const BONUS_POOL = [
 {key:"s47",part:"nose"},{key:"s50",part:"eyes"},{key:"s51",part:"mouth"},{key:"s52",part:"ears"},
 {key:"s53",part:"arm"},{key:"s55",part:"foot"},{key:"s56",part:"leg"},{key:"s48",part:"throat"},
 {key:"s54",part:"back"},{key:"s58",part:"stomach"},{key:"s49",part:"foot"},{key:"s61",part:"throat"},
 {key:"s62",part:"nose"},{key:"s63",part:"head"},{key:"s64",part:"mouth"}
];

const PART_NAME = {head:["head","頭"],eyes:["eyes","眼睛"],ears:["ears","耳朵"],nose:["nose","鼻子"],mouth:["mouth","嘴巴"],throat:["throat","喉嚨"],arm:["arm","手臂"],hands:["hands","手"],stomach:["stomach","胃／肚子"],leg:["leg","腿"],foot:["foot","腳"],back:["back","背"],chest:["chest","胸口"]};

const STATIONS = [
 {id:"nurse", x:60, y:36, w:240,h:150,col:"#e24f4f",icon:"🏥",item:"🩹",en:"Nurse's Office",zh:"健康中心",snd:"st_nurse"},
 {id:"cafe",  x:330,y:36, w:220,h:150,col:"#f0962e",icon:"🍱",item:"🍱",en:"Cafeteria",zh:"餐廳",snd:"st_cafe"},
 {id:"sink",  x:580,y:36, w:180,h:150,col:"#3d8fd6",icon:"🪥",item:"🪥",en:"Sink",zh:"洗手台",snd:"st_sink"},
 {id:"water", x:790,y:36, w:170,h:150,col:"#22b3a6",icon:"🚰",item:"💧",en:"Water Fountain",zh:"飲水機",snd:"st_water"},
 {id:"tissue",x:36, y:262,w:160,h:150,col:"#d9609f",icon:"🧻",item:"🧻",en:"Tissues",zh:"衛生紙",snd:"st_tissue"},
 {id:"locker",x:36, y:470,w:160,h:150,col:"#7d64cf",icon:"🧦",item:"🧦",en:"Lockers",zh:"置物櫃",snd:"st_locker"},
 {id:"rest",  x:930,y:262,w:150,h:150,col:"#a47442",icon:"🪑",item:"🪑",en:"Rest Area",zh:"休息區",snd:"st_rest"},
 {id:"play",  x:690,y:540,w:390,h:200,col:"#3fa34d",icon:"⚽",item:"⚽",en:"Playground",zh:"操場",snd:"st_play",field:true}
];
