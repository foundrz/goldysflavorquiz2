"use client"

export default function GoldysGuidelines({ onAgree }: { onAgree: () => void }) {
  return (
    <section
      style={{ backgroundColor: "var(--brand-content-box)" }}
      className="px-6 md:px-8 py-6 md:py-10"
    >
      <h3 className="text-xl md:text-2xl font-extrabold text-pretty text-gray-800">
        Congratulations! Before we reveal your flavor match, please agree to these quick guidelines:
      </h3>

      <ol className="mt-6 space-y-5">
        <li className="flex items-start gap-3">
          <span className="badge-round shrink-0">1</span>
          <p className="leading-relaxed text-gray-700">
            Keep this discovery private. Our Strain Match™ system comes from decades of Emerald Triangle knowledge —
            share only with friends who'll appreciate the difference.
          </p>
        </li>
        <li className="flex items-start gap-3">
          <span className="badge-round shrink-0">2</span>
          <p className="leading-relaxed text-gray-700">
            Use responsibly. Our sun-grown THCa flower is smoother and tastier than mass-produced cannabis — please
            enjoy responsibly.
          </p>
        </li>
        <li className="flex items-start gap-3">
          <span className="badge-round shrink-0">3</span>
          <p className="leading-relaxed text-gray-700">
            Limited access. We work with small family farms, so availability is limited and may sell out.
          </p>
        </li>
      </ol>

      <div className="mt-8 flex justify-center">
        <button className="gold-btn text-lg md:text-xl px-8 py-4" onClick={onAgree}>
          I AGREE — SHOW ME MY MATCH
        </button>
      </div>
    </section>
  )
}
