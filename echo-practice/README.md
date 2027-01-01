# 聽力跟讀 Echo Practice

第四關 20 個單字的純練習版（沒有遊戲元素）：每個字三步驟「聽 → 說 → 句子」。
按麥克風跟讀，瀏覽器會錄音並用語音辨識自動評分（1–3 顆星）；錄音與成績保存在裝置上，家長可在「練習紀錄」查看與聆聽。

- `index.html`：練習本體
- `voices.json`：老師語音（Kokoro 神經語音，MP3 / base64）
- `lame.min.js`：瀏覽器端 MP3 編碼器（lamejs 1.2.1，LGPL-3.0，見 LICENSE-lamejs.txt），用來把跟讀錄音合成一個 MP3 匯出給家長、老師

需用 https 開啟並允許麥克風；語音評分支援 Safari（iOS 14.5+）與 Chrome。

## 單字、句型、課文清單

同資料夾的 `list.js`。加單字或改內容只改清單檔，不用改網頁。全部的對照表：https://github.com/imacipadtw-lang/teachers/blob/index.html/workbook/lists/README.md
