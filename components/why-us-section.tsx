"use client"

import Image from "next/image"
import { Check, Award, Users, Zap, HeartHandshake, Shield, Clock, Truck, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const coreStrengths = [
  {
    icon: Zap,
    title: "Expresná rýchlosť",
    description: "Vyzdvihnutie do 2 hodín od objednávky. Doručenie v najkratšom možnom čase po celom Slovensku aj do zahraničia.",
    highlight: "do 2h vyzdvihnutie",
  },
  {
    icon: Shield,
    title: "100% spoľahlivosť",
    description: "Dodržiavame dohodnuté termíny. Vaša zásielka je pre nás priorita číslo jedna.",
    highlight: "99.8% on-time delivery",
  },
  {
    icon: Award,
    title: "15+ rokov skúseností",
    description: "Na trhu dopravných služieb pôsobíme od roku 2009. Poznáme každú cestu a každú výzvu.",
    highlight: "od roku 2009",
  },
  {
    icon: Users,
    title: "Osobný prístup",
    description: "Každý klient je pre nás dôležitý. Máte priamy kontakt na dispečera a vodiča.",
    highlight: "24/7 podpora",
  },
]

const benefits = [
  "Konkurencieschopné a transparentné ceny",
  "Flexibilné termíny vyzdvihnutia - aj cez víkend",
  "Sledovanie zásielky v reálnom čase",
  "Kompletné poistenie nákladu",
  "Moderný a pravidelne servisovaný vozový park",
  "Profesionálni a vyškolení vodiči",
  "Medzinárodná preprava do celej EÚ",
  "Expresné služby same-day delivery",
]

const stats = [
  { icon: Truck, value: "12", label: "vozidiel vo flotile" },
  { icon: MapPin, value: "28", label: "krajín kam prepravujeme" },
  { icon: Clock, value: "24/7", label: "dostupnosť dispečingu" },
]

export function WhyUsSection() {
  return (
    <section id="preco-my" className="py-16 sm:py-20 lg:py-24 bg-background scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Prečo práve my
          </span>
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 px-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            V čom sme <span className="text-primary">výnimoční</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed px-2">
            AMG Express Cargo nie je len ďalšia prepravná firma. Sme partner, na ktorého sa môžete spoľahnúť.
          </p>
        </div>

        {/* Core Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14 sm:mb-16 lg:mb-20">
          {coreStrengths.map((strength, index) => (
            <div
              key={index}
              className="group relative p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-primary/20 transition-colors">
                  <strength.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                </div>
                
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3 sm:mb-4">
                  {strength.highlight}
                </span>
                
                <h3 
                  className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {strength.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {strength.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Left Column - Image & Stats */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
              <Image
                src="/images/team.jpg"
                alt="Náš profesionálny tím"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              {/* Floating Stats Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 bg-card/95 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-border">
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-1.5 sm:mb-2">
                        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div 
                        className="text-lg sm:text-2xl font-bold text-foreground"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Benefits */}
          <div className="order-1 lg:order-2">
            <h3 
              className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Kompletný servis pre vašu spokojnosť
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
              Naša filozofia je jednoduchá - staráme sa o vaše zásielky, akoby boli naše vlastné. 
              Každý deň pracujeme na tom, aby sme prekročili vaše očakávania.
            </p>

            {/* Benefits List */}
            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4 group">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/30 transition-colors">
                    <Check className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-primary" />
                  </div>
                  <span className="text-foreground text-sm sm:text-base">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button asChild size="lg" className="rounded-xl w-full sm:w-auto touch-manipulation min-h-[48px]">
                <Link href="#kontakt">
                  Kontaktujte nás
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl w-full sm:w-auto touch-manipulation min-h-[48px]">
                <Link href="tel:+421903123456" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +421 903 123 456
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
