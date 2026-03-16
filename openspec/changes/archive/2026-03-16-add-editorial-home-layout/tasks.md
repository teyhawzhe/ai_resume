## 1. Resume Data Foundation

- [x] 1.1 在 `src/data/` 中定義首頁所需履歷內容的嚴格 TypeScript 型別
- [x] 1.2 從 `resume.pdf` 萃取 Hero 所需內容，人工校對後提交為結構化履歷資料來源
- [x] 1.3 將首頁中任何寫死的履歷文案改為從結構化資料模組匯入

## 2. Editorial Homepage UI

- [x] 2.1 建立可重用的首頁 layout shell，使用僅透過 Tailwind breakpoints 控制的 mobile-first editorial grid
- [x] 2.2 實作首頁 Hero 元件，從 typed resume data 渲染 headline、summary 與 supporting highlights
- [x] 2.3 將 layout 與 hero 整合到首頁入口路由，同時保留正確語意 heading 結構與響應式可讀性

## 3. Validation

- [x] 3.1 確認首頁在 runtime 不會解析或請求 `resume.pdf`，而是只讀取結構化資料
- [x] 3.2 檢查版面在 mobile 與 desktop breakpoints 下是否維持雜誌式層級、間距與無溢出版面問題
- [x] 3.3 執行專案本地檢查，確認符合 strict TypeScript，且 Hero 必要欄位完整
