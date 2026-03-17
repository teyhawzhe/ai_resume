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

export interface ResumeWorkEntry {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
}

export interface ResumeMetadata {
  sourceFile: string;
  extractionMethod: string;
  verificationStatus: string;
}

export interface ResumeSeo {
  siteUrl: string;
  title: string;
  description: string;
  keywords: string[];
  aliases: string[];
  locale: string;
  inLanguage: string;
}

export interface ResumeData {
  metadata: ResumeMetadata;
  profile: ResumeProfile;
  hero: ResumeHero;
  education: ResumeEducationEntry[];
  workExperience: ResumeWorkEntry[];
  seo: ResumeSeo;
}

const profile: ResumeProfile = {
  name: "鄭希寓",
  englishName: "Lovius",
  title: "技術型系統分析師",
  location: "新北市淡水區，台灣",
  experience: "9-10 年系統開發與需求分析經驗",
  nationality: "馬來西亞，已取得台灣永久居留",
  availability: "錄取後一週可上班",
  email: "loviusc@gmail.com",
};

const hero: ResumeHero = {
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
};

const education: ResumeEducationEntry[] = [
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
];

const workExperience: ResumeWorkEntry[] = [
  {
    company: "Shoalter Technology Ltd. 台灣分公司",
    role: "系統分析師 / 後端組長",
    location: "台北市松山區",
    start: "2023/9",
    end: "2025/11",
    summary:
      "以技術型系統分析師身分串接 PM、使用單位、QA 與外部合作夥伴，主導需求分析、規格文件化與跨系統整合協調。",
    highlights: [
      "帶領後端小組進行任務拆解、人日評估與交付節奏控管",
      "以 OpenAPI、Jira 與 Design-First 流程降低前後端認知落差",
      "參與 mFood、CTM 等跨國整合專案，定義 API 規格與邊界條件",
    ],
  },
  {
    company: "中國信託商業銀行股份有限公司",
    role: "軟體工程師",
    location: "台北市南港區",
    start: "2021/8",
    end: "2023/5",
    summary:
      "負責 market data 系統維護與開發，串接第三方市場資料，並與使用單位協作釐清需求後推進實作。",
    highlights: [
      "維護與開發 market data 系統，處理第三方資料介接",
      "使用 Angular CLI 與 PrimeNG 建構前端操作畫面",
      "與使用者直接討論需求並支援系統測試",
    ],
  },
  {
    company: "NEC 台灣恩益禧股份有限公司",
    role: "後端工程師（組長）",
    location: "台北市中正區",
    start: "2020/8",
    end: "2021/6",
    summary:
      "參與勞保局重構案與政府系統維護，負責 Spring Boot 後端開發、共用機制設計與團隊帶領。",
    highlights: [
      "開發對外申辦功能、身份驗證 filter 與 log 外掛",
      "建立 checkstyle 與開發格式規範，協助新人快速上手",
      "技術棧涵蓋 Spring Boot、MyBatis、Oracle 與 JBoss EAP",
    ],
  },
  {
    company: "凌網全球科技股份有限公司",
    role: "軟體工程師",
    location: "台北市中正區",
    start: "2019/4",
    end: "2020/7",
    summary:
      "參與 CRM 系統專案，負責前後端架構與批次流程開發，將會員與點數系統邏輯落成可維護的服務。",
    highlights: [
      "以 Spring Boot、Spring Security、JPA 與 JWT 建立 RESTful 服務",
      "以前端 Vue CLI 3 串接後端並推動 git 開發流程",
      "部署到 Nginx / Tomcat，並支援 batch 與 API 文件自動化",
    ],
  },
  {
    company: "聯經數位股份有限公司",
    role: "Internet 程式設計師",
    location: "新北市汐止區",
    start: "2018/3",
    end: "2018/5",
    summary:
      "參與聯合報系內部 OA 系統重構，將既有內部系統改造成符合 RWD 的 SPA 架構。",
    highlights: [
      "使用 Spring Boot 建立後台 RESTful Web Service",
      "以前端 Vue.js 搭配 Bootstrap 4 建構操作畫面",
      "導入 Git 與 Jenkins 支援版本控管與部署流程",
    ],
  },
  {
    company: "關貿網路股份有限公司",
    role: "副工程師 / Internet 程式設計師",
    location: "台北市大同區",
    start: "2015/5",
    end: "2017/10",
    summary:
      "駐點關務署參與系統建置案，負責人事薪資與差勤系統的開發、維護與需求討論。",
    highlights: [
      "與客戶直接討論需求並依需求單、QA 單進行開發與除錯",
      "使用 JSP、Struts2 與 iReport 建構作業與報表",
      "以 RTC 進行版本控管，支援政府專案交付節奏",
    ],
  },
  {
    company: "淡江大學",
    role: "專題開發助教",
    location: "新北市淡水區",
    start: "2014/7",
    end: "2014/9",
    summary:
      "指導資管系大三學生畢業專題製作，提供除錯、系統架構與功能規劃上的技術協助。",
    highlights: [
      "協助學生拆解專題需求與系統架構",
      "支援除錯與功能設計討論",
    ],
  },
  {
    company: "磐石金融服務集團",
    role: "程式設計實習生",
    location: "台北市松山區",
    start: "2013/7",
    end: "2013/8",
    summary:
      "負責 ASP.NET 相關開發，將 XML 資料轉換成網頁畫面，累積早期實務開發經驗。",
    highlights: [
      "參與 XML 資料轉頁面流程",
      "支援 ASP.NET 專案開發實作",
    ],
  },
  {
    company: "淡江大學",
    role: "助教",
    location: "新北市淡水區",
    start: "2012/9",
    end: "2013/1",
    summary:
      "協助大學部 Java 物件導向課程教學、監考與批改作業，並獲得優良教學助理肯定。",
    highlights: [
      "教學支援 Java 物件導向課程",
      "負責監考與作業、考卷批改",
    ],
  },
];

const seo: ResumeSeo = {
  siteUrl: "https://teyhawzhe.github.io/ai_resume/",
  title: `${profile.name} | ${profile.title}`,
  description: `${profile.name}，${profile.title}。${hero.summary}`,
  keywords: [
    profile.name,
    `${profile.name} 履歷`,
    `${profile.name} 系統分析師`,
    profile.englishName,
    profile.title,
    "系統分析師履歷",
    "API 設計",
    "需求分析",
  ],
  aliases: [profile.englishName],
  locale: "zh_TW",
  inLanguage: "zh-Hant",
};

export const resumeData: ResumeData = {
  metadata: {
    sourceFile: "resume.pdf",
    extractionMethod: "使用 macOS PDFKit 離線讀取 PDF 文字層後，人工整理為 TypeScript 資料檔",
    verificationStatus:
      "已根據 `resume.pdf` 首頁、學歷頁與工作經歷頁面整理 Hero、Education 與 Work 所需欄位",
  },
  profile,
  hero,
  education,
  workExperience,
  seo,
};
