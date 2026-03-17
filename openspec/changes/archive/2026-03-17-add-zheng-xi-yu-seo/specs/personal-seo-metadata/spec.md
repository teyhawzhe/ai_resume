## ADDED Requirements

### Requirement: 首頁提供以鄭希寓為核心的 SEO metadata
系統 SHALL 為首頁輸出一致且可索引的 SEO metadata，內容必須明確包含「鄭希寓」姓名、主要職稱、頁面摘要與 canonical URL，並可用於搜尋結果與社群分享預覽。

#### Scenario: 首頁載入時可取得完整 metadata
- **WHEN** 使用者或搜尋引擎載入首頁
- **THEN** 文件標題、meta description、canonical、Open Graph 與 Twitter metadata 會反映鄭希寓的姓名與專業定位

#### Scenario: metadata 與頁面內容維持一致
- **WHEN** 開發者更新履歷資料中的姓名、職稱或摘要
- **THEN** 首頁輸出的 SEO metadata 會同步反映更新後的內容，而不需要在多個檔案分別修改

### Requirement: 首頁提供個人履歷的結構化資料
系統 SHALL 在首頁輸出符合 schema.org 的結構化資料，至少描述候選人個體與頁面類型，讓搜尋引擎能辨識此頁面是鄭希寓的個人履歷或個人介紹頁。

#### Scenario: 頁面包含 Person 實體資訊
- **WHEN** 搜尋引擎解析首頁結構化資料
- **THEN** 可以取得鄭希寓的姓名、英文名或別名、職稱、所在地與網站 URL 等 `Person` 屬性

#### Scenario: 頁面標示為個人介紹頁
- **WHEN** 搜尋引擎解析首頁結構化資料
- **THEN** 可以取得對應 `ProfilePage` 或等效頁面型別，並關聯到同頁面的 `Person` 實體
