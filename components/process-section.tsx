"use client"

import { ClipboardList, Calculator, Truck, CheckCircle2 } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Zadajte požiadavku",
    description: "Vyplňte jednoduchý formulár alebo nám zavolajte s detailmi vašej prepravy.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Získajte ponuku",
    description: "Do niekoľkých minút vám pošleme presnú cenovú ponuku bez skrytých poplatkov.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Preprava tovaru",
    description: "Náš profesionálny tím vyzdvihne a bezpečne prepraví váš tovar.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Doručenie",
    description: "Váš náklad je doručený načas a v perfektnom stave. Jednoduché.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Ako to funguje</span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            4 jednoduché kroky k{" "}
            <span className="text-primary">úspešnej preprave</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Objednanie prepravy u nás je rýchle a jednoduché. Celý proces trvá len pár minút.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-border">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-border rotate-45" />
                </div>
              )}

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Step Number & Icon */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full bg-card border-2 border-border flex items-center justify-center group-hover:border-primary transition-colors duration-300">
                    <step.icon className="w-12 h-12 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 
                  className="text-xl font-semibold text-foreground mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
