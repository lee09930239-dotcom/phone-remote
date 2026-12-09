# AI 交接說明（phone-remote）

> 給任何接手的 AI 或人類：先讀這份，再動手。最後更新：2026-12-09。

## 這是什麼
手機遙控 Windows 筆電（Python＋cloudflared）

## 結構與狀態
- `phone_remote.py`：筆電端（aiohttp，只聽 127.0.0.1:8777）；`啟動.bat` 每次啟動會自動下載最新版；其他 bat 管電源設定；步驟在 `手機連線步驟.txt`。
- PIN 存在本機設定檔，不上傳。

## 這個 repo 的注意事項
- 這個工具能操作電腦，安全第一：不要放寬 PIN 或對外開放的範圍。預設分支不是 main，開 PR 前先確認基底分支。

## 共用規則（Claude／Gemini／ChatGPT 都一樣）
- 只改這次任務需要的地方，不要重排或重新格式化沒動到的程式碼；輸出太長會被截斷，只給「改動的函式或區塊」，不要整份重寫。
- 不寫死人名（用角色或工作類別）、公司內部資料、客戶資料或金鑰。金鑰放 GAS「指令碼屬性」，不進 repo。
- 程式放 GitHub，GAS 只貼 Loader，改 GitHub 就生效；不要叫使用者「下載後覆蓋」。
- 改了畫面或行為：版本號加一，畫面要顯示版本並有「更新版本」按鈕。
- 手機優先（iPhone）：`viewport-fit=cover`、`env(safe-area-inset-*)`、按鈕至少 44px、不要橫向溢出。
- 不改 `.github/` 底下的檔案。
- 一般變更不自動發布：回報改了什麼，等專案擁有者說「發」才發。壞掉到無法使用才例外。
- 協作流程：專案擁有者或 Claude 寫 Issue →（程式類）Gemini 以 `/gemini` 實作 → 開 PR → Claude 審查 → 專案擁有者合併。
- PR 說明要有三行白話：改了什麼／可能影響什麼／怎麼確認沒壞。
- 語言：對話與說明用繁體中文。
- 要交接給別人時，這份文件就是起點；改了架構或狀態，順手更新本檔。

## 其他規則檔
- `GEMINI.md`（若存在）：給 Gemini 的精簡版規則，內容與本檔一致；衝突時以本檔為準。


## 固定入口（v1.16）
- 筆電取得 trycloudflare 網址後，若 config 有 relay_url / relay_token，會 POST 到使用者自己的 GAS（`gas/Relay.gs`）；手機開 GAS 網址 ?k=READ_KEY 會跳轉到目前網址。金鑰只在 GAS 指令碼屬性與本機 config，不進 repo。
