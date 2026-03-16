## Context

這個變更會建立履歷網站第一個真正可見的切面，也就是首頁外框與 Hero。專案目前已經明確限制了編輯式視覺方向、嚴格 TypeScript 型別、只能使用 Tailwind 樣式，以及禁止在瀏覽器端解析 PDF。由於 Hero 必須呈現真實履歷內容，因此版面設計與資料讀取方式需要一起規劃。

## Goals / Non-Goals

**Goals:**
- 建立首頁基礎版面，讓大螢幕看起來像雜誌跨頁，同時在 mobile-first 斷點下仍然保持良好可讀性。
- 定義從 `resume.pdf` 萃取而來的 typed 資料模型與檔案結構。
- 確保首頁 Hero 從結構化履歷資料渲染，而不是重複寫死字串。
- 明確定義 PDF 到資料檔的流程，讓後續區塊都能共用同一份資料來源。

**Non-Goals:**
- 不在這次變更中完成 Hero 與基礎首頁之外的整個履歷網站。
- 不建立瀏覽器端自動 PDF 解析，也不在 runtime 直接讀取 PDF。
- 不在這次就定稿所有下游區塊，例如 timeline、projects、contact 等完整設計。

## Decisions

### Decision: Split homepage UI into layout and hero components
首頁應拆成一個小型 layout shell 與一個專注於首屏內容的 hero 區塊。這樣可以讓編輯式版面骨架在之後其他首頁區塊中重複使用，也能避免 grid 結構與 hero 內容彼此綁死。

Alternative considered: 把所有內容都放在單一 page component 中。這樣一開始會比較快，但後續要擴充更多編輯式區塊時會更難組合與維護。

### Decision: Use a typed `src/data/resume.ts` module as the runtime source of truth
應用程式應從 TypeScript 模組匯入履歷內容，例如輸出 profile、highlights、hero metadata 等強型別資料結構。這符合專案既有規則，也就是 PDF 內容必須在 runtime 之前完成萃取，同時能讓頁面在編譯期就得到型別驗證。

Alternative considered: 只使用 JSON。JSON 當然可行，但對這種小型靜態網站來說，TypeScript 可以提供更安全的編寫體驗、更容易重構，也能把型別定義和資料放在一起。

### Decision: Treat `resume.pdf` as an offline source document with manual verification
系統不應在瀏覽器中解析 PDF。正確做法是先離線萃取內容，再映射成 typed data module，並在提交前逐欄人工對照 `resume.pdf` 驗證正確性。這樣可以避免前端執行時的複雜度，也讓網站輸出保持可預期。

Alternative considered: 在前端專案中加入 Node-based PDF parsing dependency。這不符合目前專案限制，對於一次性內容來源來說也會帶來過於脆弱的萃取流程。

### Decision: Build the layout with Tailwind utilities and breakpoint-led grid changes
首頁版面應以單欄 mobile flow 為起點，再透過 Tailwind 的 breakpoint 逐步擴展成多欄的 editorial grid。這符合 mobile-first 規範，也能透過間距、跨欄與字體對比建立雜誌式層級，而不需要依賴 inline style。

Alternative considered: 針對 grid 撰寫 custom CSS modules。雖然自由度更高，但會削弱團隊已明確設定的 Tailwind 慣例，也會讓初始切面的樣式維護面積變大。

## Risks / Trade-offs

- [PDF 文字不一定容易乾淨地萃取] -> Mitigation: 要求所有寫進 `src/data/resume.ts` 的欄位都人工驗證，並讓第一版資料結構保持精簡且明確。
- [編輯式版面可能視覺很強，但語意結構不足] -> Mitigation: 使用清楚的 landmarks、正確 heading order，以及以內容為先的文字結構來承接視覺設計。
- [Hero 所需資料可能隨著後續區塊增加而改變] -> Mitigation: 先定義可重用的頂層履歷型別，未來以擴充欄位的方式演進，不破壞 hero 既有契約。
- [大膽的桌面版面可能在小螢幕退化] -> Mitigation: 以 mobile 作為基準，只在 breakpoint 上逐步加入增強樣式。
