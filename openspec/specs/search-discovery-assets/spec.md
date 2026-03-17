## ADDED Requirements

### Requirement: 網站提供搜尋引擎導引資產
系統 SHALL 提供可供搜尋引擎讀取的 `robots.txt` 與 `sitemap.xml`，使搜尋爬蟲能發現並索引首頁 URL。

#### Scenario: robots 指向 sitemap
- **WHEN** 搜尋引擎請求 `robots.txt`
- **THEN** 內容會允許公開首頁被抓取，並提供 `sitemap.xml` 的完整網址

#### Scenario: sitemap 列出首頁 canonical URL
- **WHEN** 搜尋引擎請求 `sitemap.xml`
- **THEN** 文件至少列出首頁的 canonical URL，且 URL 與頁面 metadata 使用相同站點網址

### Requirement: 首頁內容使用可理解的語意結構
首頁 SHALL 以有意義的 heading、section 與內容分組呈現履歷資訊，讓搜尋引擎與輔助技術能辨識頁面主題與主要段落。

#### Scenario: 頁面具有單一主要標題
- **WHEN** 搜尋引擎或輔助技術解析首頁內容
- **THEN** 可以找到代表頁面主題的單一主要標題，且內容包含鄭希寓姓名

#### Scenario: 履歷內容以段落區塊分組
- **WHEN** 搜尋引擎或輔助技術解析首頁內容
- **THEN** 可以辨識 Hero、學歷與工作經歷等主要段落，而不是只有純視覺容器
