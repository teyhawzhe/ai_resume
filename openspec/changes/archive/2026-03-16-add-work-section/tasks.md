## 1. Work Data

- [x] 1.1 在 `src/data/resume.ts` 中新增工作經歷相關的 TypeScript 型別
- [x] 1.2 從 `resume.pdf` 整理並人工驗證工作經歷資料，寫入結構化履歷資料檔
- [x] 1.3 確認 Hero、Education 與新的工作資料共用同一份 resume data source

## 2. Work UI

- [x] 2.1 建立首頁工作經歷區塊元件，呈現公司、職稱、期間與重點摘要
- [x] 2.2 讓工作區塊延續現有 editorial 視覺語言，並在高資訊密度下維持 mobile 與 desktop 可讀性
- [x] 2.3 將工作區塊整合進首頁內容流，與既有 Hero、Education 形成清楚閱讀順序

## 3. Validation

- [x] 3.1 確認工作區塊只讀取結構化資料，不在 runtime 解析或請求 `resume.pdf`
- [x] 3.2 檢查工作區塊的語意結構、標題層級與版面節奏是否符合首頁風格
- [x] 3.3 執行專案本地檢查，確認新增工作資料與元件符合 strict TypeScript 與 build 流程
