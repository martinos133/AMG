"use client"

import { MapPin, Shield, Clock, Zap } from "lucide-react"

const highlights = [
  { icon: Zap, label: "Expresná rýchlosť" },
  { icon: Shield, label: "Overení partneri" },
  { icon: Clock, label: "Včasnosť dodávok" },
]

export function AboutSection() {
  return (
    <section id="o-nas" className="py-16 sm:py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl bg-card border border-border overflow-hidden shadow-xl">
            <div className="grid lg:grid-cols-2 gap-0 min-h-[420px] sm:min-h-[480px]">
              {/* Left: Map visual */}
              <div className="relative order-2 lg:order-1 min-h-[280px] lg:min-h-0 bg-secondary/80 p-6 sm:p-8 lg:p-10 flex items-center justify-center">
                <div className="absolute inset-0 opacity-30">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)
                      `,
                      backgroundSize: "24px 24px",
                    }}
                  />
                </div>
                {/* Simplified Europe / network map with hub dots */}
                <div className="relative w-full max-w-md aspect-[4/3] flex items-center justify-center">
                  <svg
                    viewBox="0 0 400 300"
                    className="w-full h-full text-muted-foreground/40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  >
                    {/* Connection lines - network feel */}
                    <line x1="80" y1="120" x2="200" y2="150" strokeOpacity="0.35" />
                    <line x1="200" y1="150" x2="320" y2="100" strokeOpacity="0.35" />
                    <line x1="200" y1="150" x2="280" y2="220" strokeOpacity="0.35" />
                    <line x1="120" y1="200" x2="200" y2="150" strokeOpacity="0.35" />
                    <line x1="200" y1="150" x2="320" y2="180" strokeOpacity="0.35" />
                    <line x1="80" y1="120" x2="120" y2="200" strokeOpacity="0.2" />
                    <line x1="320" y1="100" x2="320" y2="180" strokeOpacity="0.2" />
                    {/* Glow behind main hub */}
                    <circle cx="200" cy="150" r="28" className="text-primary fill-primary/20" stroke="none" />
                    <circle cx="200" cy="150" r="20" className="text-primary fill-primary/30" stroke="none" />
                    {/* Hub dots - coverage */}
                    <circle cx="200" cy="150" r="12" className="text-primary fill-primary animate-pulse" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
                    <circle cx="80" cy="120" r="6" className="text-primary fill-primary" stroke="none" opacity="0.85" />
                    <circle cx="320" cy="100" r="6" className="text-primary fill-primary" stroke="none" opacity="0.85" />
                    <circle cx="320" cy="180" r="6" className="text-primary fill-primary" stroke="none" opacity="0.85" />
                    <circle cx="280" cy="220" r="6" className="text-primary fill-primary" stroke="none" opacity="0.85" />
                    <circle cx="120" cy="200" r="6" className="text-primary fill-primary" stroke="none" opacity="0.85" />
                  </svg>
                </div>
                <div className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 flex flex-wrap justify-center gap-3 sm:gap-4">
                  {highlights.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background/60 backdrop-blur-sm border border-border text-xs sm:text-sm text-foreground"
                    >
                      <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Content */}
              <div className="order-1 lg:order-2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <span className="text-primary text-xs sm:text-sm font-medium uppercase tracking-wider mb-2">
                  O nás
                </span>
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Cestná preprava & rozvoz
                </h2>
                <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong className="text-foreground">AMG Express Cargo</strong> poskytuje profesionálnu cestnú prepravu tovaru v oblasti{" "}
                    <span className="text-primary font-medium text-foreground">medzinárodného a vnútroštátneho rozvozu</span>.
                  </p>
                  <p>
                    Naša <span className="text-primary font-medium text-foreground">flexibilita</span> a spoľahlivosť sú podporené spoluprácou s{" "}
                    <span className="text-primary font-medium text-foreground">overenými dopravnými spoločnosťami</span>, ktoré zabezpečujú plné splnenie požiadaviek našich zákazníkov.
                  </p>
                  <p>
                    Každý náš prepravný proces je starostlivo prispôsobený potrebám klienta, čím garantujeme{" "}
                    <span className="text-primary font-medium text-foreground">včasnosť a bezpečnosť</span> dodávok.
                  </p>
                </div>
                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Slovensko • EÚ • spoľahlivá sieť prepravy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
