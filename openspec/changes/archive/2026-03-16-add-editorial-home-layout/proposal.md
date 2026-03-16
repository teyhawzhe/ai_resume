## Why

這個專案需要一個有辨識度的首頁體驗，整體感受應更接近雜誌編排而不是制式企業網站，同時又必須建立在真實履歷內容之上。現在先完成基礎版面與 Hero 區塊，可以同時打好後續視覺語言與資料結構的基礎。

## What Changes

- 新增首頁的雜誌風格基礎版面，採用 mobile-first 的 CSS Grid 組織方式，並能在大螢幕延展成更有編輯感的版面。
- 新增首頁 Hero 區塊，以醒目的字體層級與留白呈現候選人的姓名、角色、簡介與關鍵履歷資訊。
- 建立由 `resume.pdf` 萃取而來的 TypeScript 結構化履歷資料來源，讓首頁直接讀取資料而非寫死文案。
- 定義一套可重複執行的離線流程，用來萃取與驗證履歷內容，再提交到前端資料層。

## Capabilities

### New Capabilities
- `homepage-editorial-layout`: 提供首頁基礎版面與 Hero 呈現，整體視覺採雜誌／編輯式風格。
- `resume-structured-content`: 提供從 `resume.pdf` 萃取出的 typed、structured 履歷資料來源，供前端畫面使用。

### Modified Capabilities

None.

## Impact

受影響範圍包含 Vite React 的首頁進入點、`src/components/` 之下可重用的 layout 與 hero 元件、`src/data/` 之下的 typed 內容模型與資料檔，以及將 `resume.pdf` 映射為可維護前端資料的流程。本次不會引入後端系統，也不會加入瀏覽器端 PDF 解析。
