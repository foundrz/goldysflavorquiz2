"use client"

type Persona = "Fruity Dreamer" | "Gas Lover" | "Earthy Sage" | "Golden OG"

export default function GoldysScoreBreakdown({
  tally,
  totalQuestions,
}: {
  tally: Record<Persona, number>
  totalQuestions: number
}) {
  const entries = (Object.entries(tally) as Array<[Persona, number]>).sort((a, b) => b[1] - a[1])
  return (
    <section className="px-6 md:px-8 py-6 md:py-8">
      <div className="mx-auto max-w-3xl rounded-xl border bg-card shadow-sm">
        <div className="px-6 md:px-8 py-6 border-b">
          <h4 className="text-xl md:text-2xl font-extrabold text-[color:var(--brand-brown)] text-pretty">
            Your Strain Match™ Breakdown
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">Based on your answers to {totalQuestions} questions</p>
        </div>

        <div className="px-6 md:px-8 py-6 space-y-5">
          {entries.map(([label, count]) => {
            const pct = totalQuestions > 0 ? Math.round((count / totalQuestions) * 100) : 0
            return (
              <div key={label} className="grid grid-cols-[1fr,auto] items-center gap-4">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{label}</p>
                    <p className="text-sm text-muted-foreground" aria-label={`${label} score ${pct}%`}>
                      {pct}%
                    </p>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-muted" role="img" aria-label={`${label} progress bar`}>
                    <div
                      className="h-3 rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: "var(--brand-primary)" }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
