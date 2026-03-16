import type { ResumeWorkEntry } from "../data/resume";

interface WorkSectionProps {
  workExperience: ResumeWorkEntry[];
}

export function WorkSection({ workExperience }: WorkSectionProps) {
  const featuredEntry = workExperience[0];
  const supportingEntries = workExperience.slice(1);

  return (
    <section
      aria-labelledby="work-title"
      className="grid gap-5 lg:grid-cols-12 lg:gap-8"
    >
      <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/80 shadow-editorial lg:col-span-12">
        <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 lg:p-9">
          <div className="space-y-5 lg:col-span-4">
            <div className="space-y-4">
              <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-rust">
                Experience
              </p>
              <h2
                id="work-title"
                className="font-display text-4xl leading-none tracking-[-0.04em] text-ink sm:text-5xl"
              >
                工作經歷
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm leading-7 text-ink/70 sm:text-base">
              從後端實作走向系統分析與跨團隊協作，工作歷程逐步聚焦在需求釐清、規格制定、整合協調與穩定交付。
            </p>
            <div className="rounded-[1.5rem] border border-pine/20 bg-pine px-5 py-6 text-parchment">
              <p className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-parchment/55">
                Most Recent Role
              </p>
              <p className="mt-3 font-display text-3xl leading-tight">
                {featuredEntry.role}
              </p>
              <p className="mt-2 font-body text-sm leading-6 text-parchment/75">
                {featuredEntry.company}
              </p>
              <p className="mt-2 font-body text-sm leading-6 text-parchment/75">
                {featuredEntry.start} - {featuredEntry.end}
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-8">
            <article className="rounded-[1.75rem] border border-ink/10 bg-parchment/60 p-5 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(14rem,0.8fr)]">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-rust">
                      Featured Experience
                    </p>
                    <h3 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                      {featuredEntry.company}
                    </h3>
                    <p className="font-body text-base leading-7 text-ink/75">
                      {featuredEntry.summary}
                    </p>
                  </div>
                  <ul className="grid gap-3">
                    {featuredEntry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-[1rem] border border-ink/10 bg-white/70 px-4 py-3 font-body text-sm leading-6 text-ink/80"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <dl className="grid gap-4 rounded-[1.5rem] border border-ink/10 bg-white/70 p-4">
                  <div>
                    <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-ink/45">
                      Role
                    </dt>
                    <dd className="mt-2 font-body text-sm leading-6 text-ink/85">
                      {featuredEntry.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-ink/45">
                      Based In
                    </dt>
                    <dd className="mt-2 font-body text-sm leading-6 text-ink/85">
                      {featuredEntry.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-ink/45">
                      Period
                    </dt>
                    <dd className="mt-2 font-body text-sm leading-6 text-ink/85">
                      {featuredEntry.start} - {featuredEntry.end}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <div className="grid gap-4 md:grid-cols-2">
              {supportingEntries.map((entry) => (
                <article
                  key={`${entry.company}-${entry.start}`}
                  className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-editorial"
                >
                  <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-rust">
                    {entry.start} - {entry.end}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-ink">
                    {entry.company}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-6 text-ink/75">
                    {entry.role} / {entry.location}
                  </p>
                  <p className="mt-4 font-body text-sm leading-7 text-ink/72">
                    {entry.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
