"use client"

import { useState } from "react"

import GoldysHeader from "./goldys-header"
import GoldysQuestionPanel from "./goldys-question-panel"
import GoldysGuidelines from "./goldys-guidelines"
import GoldysReveal from "./goldys-reveal"
import GoldysScoreBreakdown from "./goldys-score-breakdown"
import GoldysMatchExplainer from "./goldys-match-explainer"

type Persona = "Fruity Dreamer" | "Gas Lover" | "Earthy Sage" | "Golden OG"

type Option = {
  label: string
  persona: Persona
}

type Q = {
  id: string
  prompt: string
  options: Option[]
}

const QUESTIONS: Q[] = [
  {
    id: "vibe",
    prompt: "When you light up, what’s your ideal vibe?",
    options: [
      { label: "Sparking creativity", persona: "Fruity Dreamer" },
      { label: "Total chill-out mode", persona: "Earthy Sage" },
      { label: "Social, upbeat energy", persona: "Fruity Dreamer" },
      { label: "Deep relaxation before bed", persona: "Golden OG" },
    ],
  },
  {
    id: "flavor",
    prompt: "Pick a flavor that sounds most tempting:",
    options: [
      { label: "Sweet + fruity (berries, candy, citrus)", persona: "Fruity Dreamer" },
      { label: "Rich + gassy (fuel, skunky, loud)", persona: "Gas Lover" },
      { label: "Earthy + herbal (sage, pine, spice)", persona: "Earthy Sage" },
      { label: "Smooth + classic (OG, kushy, balanced)", persona: "Golden OG" },
    ],
  },
  {
    id: "time",
    prompt: "What’s your favorite time to enjoy cannabis?",
    options: [
      { label: "Mornings to kick off the day", persona: "Fruity Dreamer" },
      { label: "Afternoons for creativity/social energy", persona: "Fruity Dreamer" },
      { label: "Evenings to unwind", persona: "Earthy Sage" },
      { label: "Late nights for deep chill & sleep", persona: "Golden OG" },
    ],
  },
  {
    id: "wine",
    prompt: "If cannabis was wine, your taste would be:",
    options: [
      { label: "Crisp white (refreshing, light)", persona: "Fruity Dreamer" },
      { label: "Bold red (deep, complex, strong)", persona: "Gas Lover" },
      { label: "Rosé (balanced, social, fun)", persona: "Golden OG" },
      { label: "Whiskey neat (classic, timeless, strong finish)", persona: "Earthy Sage" },
    ],
  },
  {
    id: "ritual",
    prompt: "What’s your go-to smoke ritual?",
    options: [
      { label: "Roll a joint & enjoy slowly", persona: "Earthy Sage" },
      { label: "Quick bong rip or dab", persona: "Gas Lover" },
      { label: "Vape for flavor & smoothness", persona: "Fruity Dreamer" },
      { label: "Chill pre-roll at the end of the day", persona: "Golden OG" },
    ],
  },
  {
    id: "snack",
    prompt: "Which “session snack” do you vibe with most?",
    options: [
      { label: "Fresh fruit / sweet treats", persona: "Fruity Dreamer" },
      { label: "Spicy chips / bold flavors", persona: "Gas Lover" },
      { label: "Savory charcuterie / cheese board", persona: "Earthy Sage" },
      { label: "Comfort food (pizza, pasta, burgers)", persona: "Golden OG" },
    ],
  },
  {
    id: "feel",
    prompt: "How do you want your cannabis to feel?",
    options: [
      { label: "Clear-headed & creative", persona: "Fruity Dreamer" },
      { label: "Heavy-hitting & euphoric", persona: "Gas Lover" },
      { label: "Relaxed & grounded", persona: "Earthy Sage" },
      { label: "Balanced & smooth", persona: "Golden OG" },
    ],
  },
]

export default function GoldysQuizClient() {
  const [step, setStep] = useState<"intro" | "quiz" | "loading" | "guidelines" | "reveal">("intro")
  const [index, setIndex] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingStage, setLoadingStage] = useState(0)
  const [tally, setTally] = useState<Record<Persona, number>>({
    "Fruity Dreamer": 0,
    "Gas Lover": 0,
    "Earthy Sage": 0,
    "Golden OG": 0,
  })

  function select(opt: Option) {
    setTally((t) => ({ ...t, [opt.persona]: (t[opt.persona] ?? 0) + 1 }))
    if (index + 1 < QUESTIONS.length) {
      setIndex(index + 1)
    } else {
      setStep("loading")
      startLoadingSequence()
    }
  }

  function startLoadingSequence() {
    setLoadingProgress(0)
    setLoadingStage(0)
    
    const stages = [
      { progress: 35, delay: 1500, text: "Checking against our proprietary Strain Match™ system" },
      { progress: 70, delay: 1500, text: "Evaluation 35% Complete..." },
      { progress: 85, delay: 1500, text: "Evaluation 70% Complete..." },
      { progress: 100, delay: 1000, text: "Evaluation Completed!" },
      { progress: 100, delay: 2000, text: "Congratulations you're a match!" }
    ]

    let currentStage = 0
    const runStage = () => {
      if (currentStage < stages.length) {
        setLoadingStage(currentStage)
        setLoadingProgress(stages[currentStage].progress)
        setTimeout(() => {
          currentStage++
          runStage()
        }, stages[currentStage].delay)
      } else {
        setTimeout(() => {
          setStep("guidelines")
        }, 1000)
      }
    }
    runStage()
  }

  function start() {
    setStep("quiz")
    setIndex(0)
  }

  function agree() {
    setStep("reveal")
  }

  function reset() {
    setStep("intro")
    setIndex(0)
    setLoadingProgress(0)
    setLoadingStage(0)
    setTally({
      "Fruity Dreamer": 0,
      "Gas Lover": 0,
      "Earthy Sage": 0,
      "Golden OG": 0,
    })
  }

  const persona: Persona = (Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] as Persona) || "Golden OG"

  return (
    <>
      <GoldysHeader />
      
      {/* Static content section - hidden on reveal step */}
      {step !== "reveal" && (
        <section className="px-6 md:px-8 pb-6 md:pb-8">
          <div className="md:flex items-start gap-6 md:gap-8">
            {/* Farm landscape image - always visible on the left */}
            <div className="rounded-lg overflow-hidden md:w-[280px] md:h-[220px] w-full" style={{ height: 220 }}>
              <img 
                src="/images/farm-landscape.png" 
                alt="Emerald Triangle farm landscape with golden hour lighting and cannabis fields"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center md:text-left md:flex-1">
              {/* Static headline and subheadline - always visible */}
              <p className="text-sm font-bold text-red-600 mb-2">
                97% Of People Get This Wrong
              </p>
              <h1
                className="text-balance text-2xl md:text-3xl font-extrabold text-gray-800"
                style={{ letterSpacing: "0.5px" }}
              >
                Which Strain Fits Your Vibe?
              </h1>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-700 max-w-2xl md:max-w-none md:mx-0 mx-auto">
                Skip the hype. We'll match you with a flavor identity rooted in real Emerald Triangle terroir — then suggest
                the sun-grown strain that fits your ritual.
              </p>
            </div>
          </div>
        </section>
      )}

      {step === "intro" && (
        <div className="px-6 md:px-8 pb-8 flex justify-center">
          <button className="gold-btn text-lg md:text-xl px-8 py-4" onClick={start}>
            Start Quiz - Find Your Strain
          </button>
        </div>
      )}

      {step === "quiz" && (
        <GoldysQuestionPanel
          index={index}
          total={QUESTIONS.length}
          question={QUESTIONS[index].prompt}
          options={QUESTIONS[index].options}
          onSelect={select}
        />
      )}

      {step === "loading" && (
        <div className="px-6 md:px-8 py-12 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-12 h-12 text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75S7 8 17 8z"/>
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Thank you. We are evaluating your answers.
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {loadingStage === 0 && "Checking against our proprietary Strain Match™ system"}
                {loadingStage === 1 && "Evaluation 35% Complete..."}
                {loadingStage === 2 && "Evaluation 70% Complete..."}
                {loadingStage === 3 && "Evaluation Completed!"}
                {loadingStage === 4 && "Congratulations you're a match!"}
              </p>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            
            <div className="text-sm text-gray-500">
              Checking...
            </div>
          </div>
        </div>
      )}

      {step === "guidelines" && <GoldysGuidelines onAgree={agree} />}

      {step === "reveal" && (
        <>
          <GoldysReveal persona={persona} />
          <GoldysScoreBreakdown tally={tally} totalQuestions={QUESTIONS.length} />
          <GoldysMatchExplainer />
          <div className="px-6 md:px-8 pb-10 flex justify-center">
            <button className="gold-btn text-base md:text-lg px-6 py-3" onClick={reset} aria-label="Retake quiz">
              Retake Quiz
            </button>
          </div>
        </>
      )}
    </>
  )
}
