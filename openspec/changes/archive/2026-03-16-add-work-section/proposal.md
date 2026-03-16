## Why

目前首頁只有 Hero 與教育背景，仍無法完整呈現最重要的職涯脈絡與近期角色經驗。新增工作區塊可以把履歷核心內容補齊，讓網站從個人摘要延伸到具體工作歷程。

## What Changes

- 在首頁新增工作經歷區塊，呈現公司、職稱、任職期間與代表性工作重點。
- 擴充結構化履歷資料模型，將 `resume.pdf` 中的工作經驗整理為 typed data，供前端直接渲染。
- 延續既有 editorial 視覺語言，讓工作區塊與 Hero、Education 形成一致但可區分的閱讀節奏。
- 定義工作經驗資料的整理與驗證方式，確保畫面內容與 `resume.pdf` 一致。

## Capabilities

### New Capabilities
- `work-section`: 提供首頁工作經歷區塊的內容呈現、版面層次與摘要方式。

### Modified Capabilities
- `resume-structured-content`: 擴充既有履歷資料結構，讓工作經歷成為可型別化讀取的內容來源。

## Impact

受影響範圍包含 `src/data/` 中的履歷型別與資料檔、首頁區塊組合方式、工作經歷專用 UI 元件，以及首頁內容長度與版面節奏。此次不引入新的後端服務、資料來源機制或瀏覽器端 PDF 解析。
