export interface ResumeProfile {
  name: string;
  englishName: string;
  title: string;
  location: string;
  experience: string;
  nationality: string;
  availability: string;
  email: string;
}

export interface ResumeHighlight {
  label: string;
  value: string;
}

export interface ResumeHero {
  kicker: string;
  quote: string;
  summary: string;
  strengths: string[];
  highlights: ResumeHighlight[];
}

export interface ResumeEducationEntry {
  school: string;
  department: string;
  degree: string;
  start: string;
  end: string;
}

export interface ResumeMetadata {
  sourceFile: string;
  extractionMethod: string;
  verificationStatus: string;
}

export interface ResumeData {
  metadata: ResumeMetadata;
  profile: ResumeProfile;
  hero: ResumeHero;
  education: ResumeEducationEntry[];
}

export const resumeData: ResumeData = {
  metadata: {
    sourceFile: "resume.pdf",
    extractionMethod: "使用 macOS PDFKit 離線讀取 PDF 文字層後，人工整理為 TypeScript 資料檔",
    verificationStatus:
      "已根據 `resume.pdf` 首頁、學歷頁與工作經歷頁面整理 Hero 與 Education 所需欄位",
  },
  profile: {
    name: "鄭希寓",
    englishName: "Lovius",
    title: "技術型系統分析師",
    location: "新北市淡水區，台灣",
    experience: "9-10 年系統開發與需求分析經驗",
    nationality: "馬來西亞，已取得台灣永久居留",
    availability: "錄取後一週可上班",
    email: "loviusc@gmail.com",
  },
  hero: {
    kicker: "KISS Principle-driven Systems Analyst",
    quote:
      "歷經 10 年系統開發與重構，深信能將複雜系統與流程簡化、讓團隊易於理解與維護，才是真正的專業。",
    summary:
      "長期同時承擔技術實作、需求釐清與跨團隊協作，近年專注於系統分析、API 架構設計與 Design-First 文件流程，能穩定銜接業務端與技術端。",
    strengths: [
      "需求訪談與邊界條件分析",
      "OpenAPI / Swagger 規格文件化",
      "跨部門與第三方整合協調",
      "Code Review 與開發規範建立",
    ],
    highlights: [
      {
        label: "Current Focus",
        value: "系統分析、API 設計、跨團隊協作",
      },
      {
        label: "Recent Role",
        value: "Shoalter Technology Ltd. 後端組長 / 系統分析師",
      },
      {
        label: "Education",
        value: "淡江大學資訊管理所碩士",
      },
      {
        label: "Availability",
        value: "無須工作證，可於錄取後一週內到職",
      },
    ],
  },
  education: [
    {
      school: "私立淡江大學",
      department: "資訊管理所",
      degree: "碩士",
      start: "2012/9",
      end: "2015/1",
    },
    {
      school: "私立淡江大學",
      department: "資訊管理系",
      degree: "學士",
      start: "2008/9",
      end: "2012/6",
    },
  ],
};
