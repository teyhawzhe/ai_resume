# 專案脈絡 (Project Context)
這是一個作為數位互動履歷的個人網站。
主要的資料來源是使用者的 `resume.pdf`。
視覺風格：雜誌/編輯排版風格 (Magazine/Editorial UI，高度重視字體排版、CSS Grid 網格結構、醒目的標題與乾淨的留白)。

# 技術棧 (Tech Stack)
- 前端框架：React 18 (透過 Vite 初始化)
- 開發語言：TypeScript (必須開啟 Strict mode)
- 樣式工具：Tailwind CSS
- 響應式設計 (RWD)：嚴格採取 Mobile-first 策略，只能使用 Tailwind 的斷點前綴 (sm:, md:, lg:, xl:)。

# 架構與慣例 (Architecture & Conventions)
- **資料架構 (Data Architecture)**：絕對不要在瀏覽器端動態解析 PDF。所有來自 `resume.pdf` 的內容必須事前被萃取成結構化的 TypeScript/JSON 資料檔（例如 `src/data/resume.ts`），作為唯一的資料來源 (Single source of truth)。
- **型別安全 (Type Safety)**：嚴格強制使用 TypeScript。必須為所有履歷資料結構（如 `Experience`, `Education`, `Skills`）定義明確的 `interface` 或 `type`。
- **目錄結構**：
  - `src/components/`：可重複使用的 UI 元件（如雜誌風格的文章區塊、側邊欄）。
  - `src/data/`：存放解析後的履歷靜態資料檔。
  - `src/assets/`：字型與靜態圖片。

# 絕對禁忌 (Anti-Patterns - STRICTLY PROHIBITED)
- **NEVER use the `any` type.** 如果型別未知，請使用 `unknown` 或定義合適的 generic/interface。
- **DO NOT write inline CSS (`style={{...}}`).** 所有的樣式都必須透過 Tailwind utility classes 來實作。
- **DO NOT introduce heavy global state management libraries** (如 Redux, Zustand, 或 MobX)。這是一個靜態展示網站，除非絕對必要，否則請使用單純的 React Props 或 Context API。
- **DO NOT install backend or Node.js specific libraries** (如 `fs`, `pdf-parse`) 到這個前端 React 應用程式中。
- **DO NOT create standard boring corporate layouts.** 嚴格遵守雜誌風格 (Magazine/Editorial) 的 UI/UX 設計準則。