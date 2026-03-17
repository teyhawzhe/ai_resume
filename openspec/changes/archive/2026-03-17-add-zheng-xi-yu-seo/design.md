## Context

目前網站是以 React + Vite 建成的單頁履歷站，首頁內容來自 `src/data/resume.ts` 的 typed data module，並由 `App.tsx` 直接渲染 Hero、Education 與 Work 區塊。現況已具備語意化內容基礎，但缺少搜尋引擎辨識個人實體與頁面主題所需的 SEO metadata、結構化資料與搜尋爬蟲導引資產。

此變更需要在不大幅改動現有版面與元件結構的前提下，提升「鄭希寓」這個個人品牌名稱的可搜尋性，並讓搜尋引擎能更穩定理解此頁是候選人的履歷/個人介紹頁。

## Goals / Non-Goals

**Goals:**
- 為首頁建立一致的 title、description、canonical、Open Graph 與 Twitter metadata。
- 讓履歷資料模組能提供 SEO 所需的額外欄位，例如關鍵字、個人簡介、別名與站點 URL。
- 以 JSON-LD 輸出 `Person` 與 `ProfilePage` 相關結構化資料。
- 補齊 `robots.txt`、`sitemap.xml` 與首頁語意結構，提升搜尋引擎發現能力。

**Non-Goals:**
- 不導入 SSR、SSG framework 或改寫成多頁架構。
- 不涵蓋搜尋排名策略、外部反向連結經營或內容行銷規劃。
- 不新增後台 CMS 或自動化 SEO 管理介面。

## Decisions

### Decision: SEO 設定以履歷資料模組集中管理
將個人名稱、英文名、職稱、摘要、關鍵字、站點 URL 與社群/分享描述統一放在 `resume.ts` 內的擴充欄位中，避免 metadata 與畫面文案分散在多處而失真。

Alternatives considered:
- 將 SEO 常數直接寫在 `App.tsx` 或 HTML template 中：實作較快，但容易與履歷內容脫鉤。
- 另建獨立 `seo.ts`：可行，但對目前單頁履歷網站而言會增加維護分散度。

### Decision: 使用 React side effect 更新 document head
在現有 Vite SPA 架構下，以輕量方式於啟動時更新 `document.title`、canonical 與 meta tags，而非導入新的 head 管理框架。

Alternatives considered:
- 導入 `react-helmet-async`：可提供較完整 head 管理，但目前頁面數量單純，額外依賴收益有限。
- 僅修改 `index.html` 靜態 meta：無法從履歷資料一致地產生 JSON-LD 與 canonical。

### Decision: 結構化資料以 `Person` 為主、`ProfilePage` 為輔
頁面主體是個人履歷，因此使用 `Person` 描述候選人實體，並用 `ProfilePage` 指出該頁面是個人介紹頁，讓搜尋引擎更容易建立人名與頁面主題的對應。

Alternatives considered:
- 僅輸出 `WebPage`：資訊不足，對個人品牌辨識幫助較有限。
- 使用 `Resume` 專用 schema：主流支援較不一致，風險較高。

### Decision: 搜尋爬蟲資產採靜態檔加上可配置站點網址
`robots.txt` 與 `sitemap.xml` 以 Vite public asset 形式提供，並以單一 site URL 設定生成 canonical 與 sitemap 內容，降低部署環境差異造成的 URL 不一致問題。

Alternatives considered:
- 手動硬編碼正式網址：簡單，但不利未來切換網域或預覽環境。
- 依執行環境動態推算網址：容易產生錯誤 canonical，不利 SEO 穩定性。

## Risks / Trade-offs

- [正式站點網址尚未最終確定] -> 以單一可配置 `siteUrl` 欄位管理，未提供時阻擋 sitemap/canonical 正式發佈。
- [SPA 對搜尋引擎索引效果仍受限於爬蟲執行 JavaScript 能力] -> 優先補齊靜態 metadata、語意 HTML 與搜尋資產，後續若有需要再評估 SSG。
- [SEO 關鍵字若與履歷文案不一致，會降低可信度] -> metadata 文案直接取自同一份 structured content，避免多來源內容不一致。

## Migration Plan

先擴充履歷資料模型與 SEO 欄位，再加入 head metadata 與 JSON-LD 輸出，最後補上 `robots.txt`、`sitemap.xml` 等公開資產並檢查 build 輸出。若需回滾，可移除新增 metadata 注入邏輯與 public assets，而不影響原有履歷畫面渲染。

## Open Questions

- 正式部署網域是否已確定，是否需要同時支援自訂子路徑？
- 是否要在首頁加入額外可見文案，例如「鄭希寓履歷」或「鄭希寓 系統分析師」，以進一步強化人名搜尋訊號？
