## Context

目前網站已經完成首頁 Hero 與基礎 editorial layout，並使用 `src/data/resume.ts` 作為唯一的履歷資料來源。不過教育背景目前只以 Hero highlight 的單行摘要出現，缺少獨立區塊來完整呈現學歷資訊，也尚未在資料模型中建立可重用的教育結構。

## Goals / Non-Goals

**Goals:**
- 在首頁新增一個獨立的教育背景區塊，呈現完整且有層次的學歷資訊。
- 擴充 `src/data/resume.ts` 的型別與內容，讓教育背景成為正式的 structured data。
- 讓教育區塊延續首頁現有的雜誌式版面語言，而不是退回制式列表樣式。
- 確保教育資料持續來自 `resume.pdf` 的離線萃取與人工驗證流程。

**Non-Goals:**
- 不在這次變更中加入其他新區塊，例如工作經歷、技能或自傳全文。
- 不建立新的資料來源機制或任何瀏覽器端 PDF 解析流程。
- 不重新設計整個首頁資訊架構，只調整足以容納教育區塊的版面節奏。

## Decisions

### Decision: 將教育背景建模為可排序的 `education` 陣列
教育資料應以陣列形式存在，並為每筆資料定義學校、科系、學位、起訖期間等欄位。這樣可以讓畫面根據履歷順序渲染，也能支援未來出現多筆以上學歷條目。

Alternative considered: 只新增單一教育摘要字串。這會讓首頁很快能顯示內容，但之後若要做獨立區塊或不同版型，會缺乏足夠資料結構。

### Decision: 教育區塊作為 Hero 後的獨立 editorial section
教育背景不應塞回 Hero 內部，而應作為首頁 Hero 之後的獨立 section。這樣可以保留首屏聚焦，同時讓教育內容有自己的閱讀節奏、版面層次與標題語意。

Alternative considered: 擴充 Hero highlights 卡片。這能減少版面變動，但會讓 Hero 承載過多資訊，削弱首屏主敘事。

### Decision: 延續現有雜誌式排版，但使用更安靜的資訊節奏
教育區塊應延續現有的 typography、卡片、邊框與留白語言，但在資訊密度上比 Hero 更克制，讓使用者能快速掃讀學校與學位資訊。

Alternative considered: 使用純表格或傳統時間軸。這雖然結構清楚，但視覺上容易偏向制式履歷模板，不符合目前網站的 editorial 方向。

## Risks / Trade-offs

- [教育資訊比 Hero 更短，區塊可能顯得空] -> Mitigation: 透過標題、欄位分組、留白與版面分欄建立視覺節奏，而不是單純堆文字。
- [資料模型擴充後可能影響既有元件型別] -> Mitigation: 以新增欄位為主，避免破壞現有 Hero contract。
- [教育區塊加入後首頁可能過長或失衡] -> Mitigation: 將教育區塊設計為內容精簡、掃讀友善的 section，避免過多裝飾與冗長文案。
