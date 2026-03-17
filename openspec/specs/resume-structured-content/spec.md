## MODIFIED Requirements

### Requirement: 履歷資料以 typed structured content 儲存
系統 SHALL 將來自 `resume.pdf` 的履歷內容儲存在結構化的 TypeScript data module 中，並為首頁 Hero、教育背景區塊、工作經歷區塊與 SEO 所需欄位提供明確型別。

#### Scenario: 存在首頁區塊與 SEO 所需的型別化欄位
- **WHEN** 開發者檢查 runtime 使用的履歷資料來源
- **THEN** 可以找到明確的 TypeScript types 與 exported data，涵蓋 name、title、summary、highlight metadata、education entries、work experience entries，以及 SEO metadata、keywords、site URL 與個人實體描述等欄位

#### Scenario: 不需要瀏覽器端 PDF 解析
- **WHEN** 首頁渲染履歷內容
- **THEN** 它會從結構化資料模組讀取資料，而不是在瀏覽器中 import、fetch 或 parse `resume.pdf`
