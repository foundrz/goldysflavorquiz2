"use client"

export default function GoldysHeader() {
  return (
    <header className="px-6 md:px-8 pt-6 md:pt-8">
      <div className="flex items-center gap-4">
        <img src="/images/goldys-logo.png" alt="Goldy's Flower logo" className="h-12 w-auto md:h-14" />
        <div className="flex-1" />
        <div className="hidden md:block text-right">
          <p className="text-xs font-medium text-muted-foreground">Premium, sun-grown flower</p>
          <p className="text-xs text-muted-foreground">Emerald Triangle • Ships to 39+ states</p>
        </div>
      </div>
    </header>
  )
}
