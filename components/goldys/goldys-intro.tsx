"use client"
import { cn } from "@/lib/utils"

export default function GoldysIntro() {
  return (
    <section className="px-6 md:px-8 pb-6 md:pb-8">
      <div className="grid grid-cols-1 md:grid-cols-[220px,1fr] items-start gap-6 md:gap-8">
        {/* Farm landscape image */}
        <div className="rounded-lg overflow-hidden aspect-[3/4] md:h-[180px] w-full">
          <img 
            src="/images/farm-landscape.png" 
            alt="Emerald Triangle farm landscape with golden hour lighting and cannabis fields"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-red-600 mb-2">
            97% Of People Get This Wrong
          </p>
          <h1
            className={cn("text-balance", "text-2xl md:text-3xl font-extrabold", "text-gray-800")}
            style={{ letterSpacing: "0.5px" }}
          >
            Which Strain Fits Your Vibe?
          </h1>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-700 max-w-2xl mx-auto">
            Skip the hype. We'll match you with a flavor identity rooted in real Emerald Triangle terroir — then suggest
            the sun-grown strain that fits your ritual.
          </p>
        </div>
      </div>
    </section>
  )
}
