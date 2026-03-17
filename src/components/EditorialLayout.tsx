import type { PropsWithChildren } from "react";

export function EditorialLayout({ children }: PropsWithChildren) {
  return (
    <main
      aria-label="鄭希寓履歷首頁"
      className="relative overflow-hidden bg-grain text-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(90deg,transparent,rgba(141,62,31,0.15),transparent)]"
      />
      <div className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 sm:py-8 md:px-10 lg:px-12 lg:py-12">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
          <aside className="border-b border-ink/15 pb-4 font-body text-[0.7rem] uppercase tracking-[0.32em] text-ink/60 lg:col-span-2 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
            <p className="mb-2">Systems Analyst Portfolio</p>
            <p>Profile, education, and experience</p>
          </aside>
          <section aria-label="鄭希寓履歷內容" className="lg:col-span-10">
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}
