import type { ResumeHero, ResumeProfile } from "../data/resume";

interface HeroSectionProps {
  hero: ResumeHero;
  profile: ResumeProfile;
}

export function HeroSection({ hero, profile }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid gap-5 lg:grid-cols-12 lg:gap-8"
    >
      <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/80 shadow-editorial backdrop-blur lg:col-span-8">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.85fr)] lg:p-10">
          <div className="space-y-6">
            <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-rust">
              {hero.kicker}
            </p>
            <div className="space-y-4">
              <h1
                id="hero-title"
                className="max-w-3xl font-display text-5xl leading-none tracking-[-0.04em] text-ink sm:text-6xl lg:text-7xl"
              >
                {profile.name}
              </h1>
              <p className="max-w-2xl font-display text-2xl italic leading-tight text-ink/80 sm:text-3xl">
                {profile.title}
              </p>
            </div>
            <blockquote className="max-w-2xl border-l-2 border-ochre pl-4 font-display text-xl leading-relaxed text-ink/85 sm:text-2xl">
              “{hero.quote}”
            </blockquote>
            <p className="max-w-2xl font-body text-base leading-8 text-ink/80 sm:text-lg">
              {hero.summary}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {hero.strengths.map((strength) => (
                <li
                  key={strength}
                  className="rounded-full border border-ink/10 bg-parchment/70 px-4 py-3 font-body text-sm text-ink/80"
                >
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] bg-ink px-5 py-6 text-parchment">
            <div className="space-y-4">
              <p className="font-body text-[0.72rem] uppercase tracking-[0.34em] text-parchment/60">
                Profile Notes
              </p>
              <div className="space-y-3">
                <p className="font-display text-3xl leading-none">
                  {profile.englishName}
                </p>
                <p className="font-body text-sm uppercase tracking-[0.28em] text-parchment/65">
                  Systems Thinking
                </p>
              </div>
            </div>

            <dl className="space-y-5 border-y border-parchment/15 py-5">
              <div>
                <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-parchment/55">
                  Based In
                </dt>
                <dd className="mt-2 font-body text-sm leading-6 text-parchment/90">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-parchment/55">
                  Experience
                </dt>
                <dd className="mt-2 font-body text-sm leading-6 text-parchment/90">
                  {profile.experience}
                </dd>
              </div>
              <div>
                <dt className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-parchment/55">
                  Contact
                </dt>
                <dd className="mt-2 font-body text-sm leading-6 text-parchment/90">
                  {profile.email}
                </dd>
              </div>
            </dl>

            <p className="font-body text-sm leading-7 text-parchment/80">
              {profile.nationality}，{profile.availability}
            </p>
          </div>
        </div>
      </div>

      <aside className="grid gap-4 lg:col-span-4 lg:grid-rows-[auto_auto_1fr]">
        {hero.highlights.map((highlight, index) => (
          <article
            key={highlight.label}
            className={[
              "rounded-[1.5rem] border p-5 shadow-editorial",
              index % 2 === 0
                ? "border-ink/10 bg-white/75"
                : "border-pine/25 bg-pine text-parchment",
            ].join(" ")}
          >
            <p
              className={[
                "font-body text-[0.7rem] uppercase tracking-[0.3em]",
                index % 2 === 0 ? "text-ink/45" : "text-parchment/55",
              ].join(" ")}
            >
              {highlight.label}
            </p>
            <p className="mt-3 font-display text-2xl leading-tight">
              {highlight.value}
            </p>
          </article>
        ))}
      </aside>
    </section>
  );
}
