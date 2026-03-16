import type { ResumeEducationEntry } from "../data/resume";

interface EducationSectionProps {
  education: ResumeEducationEntry[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section
      aria-labelledby="education-title"
      className="grid gap-5 lg:grid-cols-12 lg:gap-8"
    >
      <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/75 shadow-editorial lg:col-span-4">
        <div className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
          <div className="space-y-4">
            <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-rust">
              Education
            </p>
            <h2
              id="education-title"
              className="font-display text-4xl leading-none tracking-[-0.04em] text-ink sm:text-5xl"
            >
              學歷背景
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-7 text-ink/70 sm:text-base">
            從資訊管理系到資訊管理所，逐步建立系統分析、軟體開發與需求拆解的底蘊，成為後續跨團隊協作與規格制定的基礎。
          </p>
          <div className="rounded-[1.5rem] border border-ink/10 bg-parchment/70 p-4">
            <p className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-ink/45">
              Source Note
            </p>
            <p className="mt-3 font-body text-sm leading-6 text-ink/75">
              教育資料已依 `resume.pdf` 學歷頁手動校對，並與首頁其他履歷欄位共用同一份 structured resume data。
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:col-span-8">
        {education.map((entry, index) => (
          <article
            key={`${entry.school}-${entry.degree}-${entry.end}`}
            className={[
              "grid gap-4 rounded-[1.75rem] border p-5 shadow-editorial sm:p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(12rem,0.8fr)] lg:gap-6",
              index === 0
                ? "border-pine/20 bg-pine text-parchment"
                : "border-ink/10 bg-white/80 text-ink",
            ].join(" ")}
          >
            <div className="space-y-3">
              <p
                className={[
                  "font-body text-[0.72rem] uppercase tracking-[0.34em]",
                  index === 0 ? "text-parchment/60" : "text-rust",
                ].join(" ")}
              >
                {entry.degree}
              </p>
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                {entry.school}
              </h3>
              <p
                className={[
                  "font-body text-base leading-7",
                  index === 0 ? "text-parchment/85" : "text-ink/75",
                ].join(" ")}
              >
                {entry.department}
              </p>
            </div>

            <dl className="grid gap-4 rounded-[1.25rem] border border-current/10 bg-black/5 p-4">
              <div>
                <dt
                  className={[
                    "font-body text-[0.7rem] uppercase tracking-[0.3em]",
                    index === 0 ? "text-parchment/55" : "text-ink/45",
                  ].join(" ")}
                >
                  Duration
                </dt>
                <dd className="mt-2 font-body text-sm leading-6">
                  {entry.start} - {entry.end}
                </dd>
              </div>
              <div>
                <dt
                  className={[
                    "font-body text-[0.7rem] uppercase tracking-[0.3em]",
                    index === 0 ? "text-parchment/55" : "text-ink/45",
                  ].join(" ")}
                >
                  Focus
                </dt>
                <dd className="mt-2 font-body text-sm leading-6">
                  {entry.department}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
