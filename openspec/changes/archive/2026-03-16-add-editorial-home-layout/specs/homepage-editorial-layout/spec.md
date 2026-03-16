## ADDED Requirements

### Requirement: 首頁提供雜誌風格基礎版面
首頁 SHALL 以 mobile-first 的 editorial layout 進行渲染，建立清楚的字體層級、刻意安排的留白，以及適合雜誌式呈現的 grid 組成。

#### Scenario: 手機版維持單欄閱讀基線
- **WHEN** 首頁在 `md` 斷點以下的小螢幕渲染
- **THEN** 內容以單欄閱讀流呈現，具有良好間距，且不出現水平溢出

#### Scenario: 桌面版呈現編輯式跨欄版面
- **WHEN** 首頁在 `lg` 斷點以上的視窗渲染
- **THEN** 版面使用多欄 grid 或非對稱構圖，明確區分 headline、supporting copy 與次要資訊

### Requirement: 首頁 Hero 作為頁面敘事核心
首頁 SHALL 包含一個 Hero 區塊，作為網站的主要入口，呈現候選人的身份、目前角色或專注方向、摘要文案與支撐亮點。

#### Scenario: Hero 在進站首屏即可看見
- **WHEN** 訪客開啟首頁
- **THEN** Hero 區塊在首屏即可看見，不需要切換路由或額外互動才能顯示主要內容

#### Scenario: Hero 同時呈現主要與次要資訊
- **WHEN** Hero 區塊渲染
- **THEN** 它會顯示醒目的 headline，並至少包含一個次要資訊區塊，用於呈現地點、專長、年資或代表性 highlights 等內容

### Requirement: 首頁在編輯式風格下仍維持可及性
首頁 SHALL 在採用 editorial styling 的同時，保留語意化結構與足夠可讀的對比。

#### Scenario: 維持語意化標題階層
- **WHEN** 輔助技術讀取首頁
- **THEN** 頁面會提供有意義的 heading order，並以 Hero headline 作為主要頁面標題

#### Scenario: 裝飾性視覺不阻礙內容理解
- **WHEN** 首頁使用 oversized typography、layered blocks 或 decorative separators
- **THEN** 內容仍然保持可閱讀與可理解，不依賴純視覺效果才能傳達資訊
