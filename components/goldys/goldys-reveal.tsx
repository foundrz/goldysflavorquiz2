"use client"

const personaCopy: Record<
  "Fruity Dreamer" | "Gas Lover" | "Earthy Sage" | "Golden OG",
  { blurb: string; cta: string }
> = {
  "Fruity Dreamer": {
    blurb:
      "Sun-kissed citrus and berry-forward terpenes with a smooth, uplifting finish. Perfect for creativity and bright, easy sessions.",
    cta: "Taste your match — Fruity sample pack",
  },
  "Gas Lover": {
    blurb:
      "Classic skunky gas with rich depth and a loud, satisfying exhale. A bold, heritage profile for seasoned palates.",
    cta: "Grab the Gas Lover set",
  },
  "Earthy Sage": {
    blurb:
      "Pine, spice, and herbal depth — grounded, serene, and timeless. Ideal for evening rituals and deep relaxation.",
    cta: "Explore Earthy Sage picks",
  },
  "Golden OG": {
    blurb: "Balanced, smooth, and unmistakably OG — a nod to the golden era with modern craft polish.",
    cta: "Shop Golden OG classics",
  },
}

export default function GoldysReveal({
  persona,
}: {
  persona: keyof typeof personaCopy
}) {
  const { blurb, cta } = personaCopy[persona]
  return (
    <section className="px-6 md:px-8 py-8">
      <div className="text-center">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">
          Matched by our Proprietary Strain Match™ system
        </p>
        <h3 className="text-[color:var(--brand-brown)] text-2xl md:text-3xl font-extrabold">
          Your Flavor Identity: {persona}
        </h3>
        <p className="mt-3 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{blurb}</p>

        <div className="mt-8">
          <a
            href="https://www.goldysflower.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block gold-btn text-base md:text-lg px-8 py-4"
            aria-label={cta}
          >
            {cta} — Ships to 39+ states
          </a>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">Farm Bill compliant THCa. Availability varies by state.</p>
      </div>
    </section>
  )
}
