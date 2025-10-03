import GoldysQuizClient from "@/components/goldys/goldys-quiz-client"

export default function Page() {
  return (
    <main className="min-h-dvh py-6 md:py-10" style={{ backgroundColor: 'var(--brand-cream)' }}>
      <div className="mx-auto max-w-4xl rounded-2xl bg-background shadow-2xl ring-1 ring-black/5 overflow-hidden">
        <GoldysQuizClient />
      </div>
      <footer className="mt-6 text-center text-xs text-gray-600">
        <p>© 2014 - {new Date().getFullYear()}</p>
        <p className="mt-1">
          <a className="underline hover:no-underline" href="#">
            Privacy
          </a>{" "}
          |{" "}
          <a className="underline hover:no-underline" href="#">
            Terms
          </a>{" "}
          |{" "}
          <a className="underline hover:no-underline" href="#">
            Earnings
          </a>{" "}
          |{" "}
          <a className="underline hover:no-underline" href="#">
            Contact
          </a>
        </p>
      </footer>
    </main>
  )
}
