"use client"

type Option = {
  label: string
  persona: "Fruity Dreamer" | "Gas Lover" | "Earthy Sage" | "Golden OG"
}

export default function GoldysQuestionPanel({
  index,
  total,
  question,
  options,
  onSelect,
}: {
  index: number
  total: number
  question: string
  options: Option[]
  onSelect: (opt: Option) => void
}) {
  return (
    <section className="w-full" aria-labelledby="question-heading" style={{ backgroundColor: "var(--brand-content-box)" }}>
      <div className="px-6 md:px-8 py-6 md:py-8 text-center">
        <p className="font-extrabold tracking-wide text-gray-700">
          QUESTION {index + 1} of {total}
        </p>
        <h2 id="question-heading" className="mt-2 text-lg md:text-2xl font-semibold text-pretty text-gray-800">
          {question}
        </h2>

        <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {options.map((o) => (
            <button
              key={o.label}
              className="gold-btn text-base md:text-xl py-4 md:py-5"
              onClick={() => onSelect(o)}
              aria-label={o.label}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
