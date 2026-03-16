## ADDED Requirements

### Requirement: 履歷資料以 typed structured content 儲存
系統 SHALL 將來自 `resume.pdf` 的履歷內容儲存在結構化的 TypeScript data module 中，並為首頁 Hero 所需欄位提供明確型別。

#### Scenario: 存在 Hero 所需的型別化欄位
- **WHEN** 開發者檢查 runtime 使用的履歷資料來源
- **THEN** 可以找到明確的 TypeScript types 與 exported data，涵蓋 name、title、summary 與 highlight metadata 等 Hero 欄位

#### Scenario: 不需要瀏覽器端 PDF 解析
- **WHEN** 首頁渲染履歷內容
- **THEN** 它會從結構化資料模組讀取資料，而不是在瀏覽器中 import、fetch 或 parse `resume.pdf`

### Requirement: 結構化內容準確反映來源 PDF
系統 MUST 確保結構化履歷資料確實源自 `resume.pdf`，並在用於首頁之前完成人工驗證。

#### Scenario: 履歷內容來源可追溯
- **WHEN** 維護者更新結構化履歷資料
- **THEN** 變更流程會清楚說明 `resume.pdf` 是用來推導目前提交內容的來源文件

#### Scenario: Hero 內容與提交資料一致
- **WHEN** 首頁 Hero 渲染
- **THEN** 畫面上所有履歷文字與 metadata 都直接來自結構化資料來源，而不是寫在 presentation components 裡的重複字串

### Requirement: 結構化履歷內容可安全支援未完整萃取的情況
系統 SHALL 允許首頁第一版範圍外的欄位暫時缺省，同時維持 Hero 必要欄位完整且型別安全。

#### Scenario: 未來區塊未建模不阻塞首頁
- **WHEN** 後續區塊所需的履歷資料尚未建模
- **THEN** typed data module 仍能提供合法的首頁 Hero payload，且不使用 `any` type

#### Scenario: 缺少必要 Hero 欄位時會在開發期被發現
- **WHEN** 結構化履歷資料遺漏必要的 Hero 欄位
- **THEN** TypeScript compilation 或本地開發檢查會在首頁帶著不完整核心內容上線前先失敗
