## Why

目前履歷首頁已能呈現鄭希寓的專業經歷，但缺少搜尋引擎易於理解與收錄的 SEO 訊號，例如頁面 metadata、可辨識的個人實體資訊與搜尋爬蟲導引資產。若希望使用者直接搜尋「鄭希寓」或相關職稱時更容易找到這個網站，現在需要補齊這些基礎能力。

## What Changes

- 為首頁加入以「鄭希寓」為核心的 title、meta description、canonical 與社群分享 metadata。
- 為履歷資料補齊 SEO 所需欄位，讓頁面能輸出更完整的一致性人名、英文名、職稱、摘要與關鍵字資訊。
- 新增 `Person` / `ProfilePage` 類型的 structured data，讓搜尋引擎能更清楚辨識此頁為個人履歷頁。
- 補上 sitemap、robots 與可索引的頁面語意結構，提升搜尋引擎發現與理解內容的能力。

## Capabilities

### New Capabilities
- `personal-seo-metadata`: 定義個人履歷首頁的搜尋引擎與社群 metadata、canonical 與 JSON-LD 輸出要求。
- `search-discovery-assets`: 定義 sitemap、robots 與首頁可被搜尋引擎穩定發現的導引資產要求。

### Modified Capabilities
- `resume-structured-content`: 擴充結構化履歷資料，使其能提供 SEO metadata、關鍵字與個人實體描述所需欄位。

## Impact

- Affected code: `src/App.tsx`, `src/main.tsx`, `src/data/resume.ts`, Vite public assets
- Affected systems: browser-rendered homepage, search engine indexing, link previews
- Dependencies: 現有 React + Vite 專案結構，不預期新增大型框架依賴
