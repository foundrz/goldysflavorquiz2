"use client"

export default function GoldysMatchExplainer() {
  return (
    <section className="px-6 md:px-8 pb-10">
      <div className="mx-auto max-w-4xl rounded-xl ring-1 ring-black/5 bg-background shadow-sm overflow-hidden">
        <div
          className="px-6 md:px-8 py-6 md:py-8"
          style={{ backgroundColor: "var(--brand-primary)", color: "var(--brand-foreground)" }}
        >
          <h4 className="text-xl md:text-2xl font-extrabold text-pretty">Our Proprietary Strain Match™ System</h4>
          <p className="mt-2 text-sm md:text-base opacity-95">
            A simple quiz on the surface — under the hood it maps your preferences to real farm-driven flavor profiles.
          </p>
        </div>

        <div className="px-6 md:px-8 py-6 md:py-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <article className="p-6 rounded-lg" style={{ backgroundColor: "var(--brand-content-box)" }}>
            <div className="badge-round" aria-hidden>
              1
            </div>
            <h5 className="mt-3 font-extrabold text-[color:var(--brand-brown)]">Terpene-first modeling</h5>
            <p className="mt-2 text-sm leading-relaxed">
              We interpret answers through dominant terpene families (citrus/fruit, gas/diesel, pine/herbal, classic OG)
              to pinpoint your sensory lane.
            </p>
          </article>

          <article className="p-6 rounded-lg" style={{ backgroundColor: "var(--brand-content-box)" }}>
            <div className="badge-round" aria-hidden>
              2
            </div>
            <h5 className="mt-3 font-extrabold text-[color:var(--brand-brown)]">Ritual & vibe weighting</h5>
            <p className="mt-2 text-sm leading-relaxed">
              Context matters. Daytime creativity vs. evening unwind shifts how we rank the same flavor notes.
            </p>
          </article>

          <article className="p-6 rounded-lg" style={{ backgroundColor: "var(--brand-content-box)" }}>
            <div className="badge-round" aria-hidden>
              3
            </div>
            <h5 className="mt-3 font-extrabold text-[color:var(--brand-brown)]">Emerald Triangle craft</h5>
            <p className="mt-2 text-sm leading-relaxed">
              Small family farms and sun-grown practices inform smoother finishes and nuanced, true-to-place flavors.
            </p>
          </article>
        </div>

        <div className="px-6 md:px-8 pb-8">
          <p className="text-xs text-muted-foreground">
            We use anonymous answer patterns only. No accounts, no tracking — just taste-driven matching.
          </p>
        </div>
      </div>
    </section>
  )
}
