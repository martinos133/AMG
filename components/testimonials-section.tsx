"use client"

import { useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight, Quote, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Martin Kováč",
    company: "STEEL-MONT s.r.o.",
    role: "Konateľ",
    rating: 5,
    text: "S AMG Express Cargo spolupracujeme už 3 roky a nikdy nás nesklamali. Expresná preprava našich kovových konštrukcií prebieha vždy načas a bez problémov. Odporúčam každému, kto potrebuje spoľahlivého partnera v logistike.",
  },
  {
    id: 2,
    name: "Zuzana Horváthová",
    company: "E-SHOP ELECTRONICS",
    role: "Vedúca logistiky",
    rating: 5,
    text: "Pre náš e-shop je rýchle doručenie kľúčové. AMG Express Cargo nám zabezpečuje expresné doručenie do 24 hodín po celom Slovensku. Zákazníci sú spokojní a my tiež. Komunikácia je na výbornej úrovni.",
  },
  {
    id: 3,
    name: "Peter Novák",
    company: "BAUMAX Stavebniny",
    role: "Majiteľ",
    rating: 5,
    text: "Potrebovali sme urýchlene prepraviť 5 ton stavebného materiálu na druhý koniec Slovenska. AMG Express Cargo to zvládli za jeden deň. Profesionálny prístup, férové ceny a spoľahlivosť na 100%.",
  },
  {
    id: 4,
    name: "Mária Tóthová",
    company: "FRESH FOOD Distribution",
    role: "Operations Manager",
    rating: 5,
    text: "V potravinárstve je čas kritický. AMG Express Cargo to chápe a vždy dodržia dohodnuté termíny. Ich vozidlá sú v perfektnom stave a vodiči sú profesionáli. Najlepšia voľba pre expresnú prepravu.",
  },
  {
    id: 5,
    name: "Ján Szabó",
    company: "AUTO-DIELY SK",
    role: "Obchodný riaditeľ",
    rating: 5,
    text: "Autodielne potrebujú rýchle dodávky - zákazníci čakajú na opravu. AMG Express Cargo nám garantuje dodanie do 4 hodín v rámci regiónu. Takúto službu inde nenájdete.",
  },
  {
    id: 6,
    name: "Eva Kučerová",
    company: "GASTRO SUPPLIES",
    role: "Konateľka",
    rating: 5,
    text: "Už 2 roky využívame služby AMG Express Cargo pre rozvoz gastro zariadení. Spoľahlivosť, presnosť a profesionálny prístup. Jednoznačne odporúčam.",
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-secondary/30" id="recenzie">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Referencie
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Čo o nás hovoria <span className="text-primary">naši klienti</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Spokojnosť našich zákazníkov je pre nás prvoradá. Prečítajte si, čo o nás hovoria firmy, ktoré nám dôverujú.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="max-w-6xl mx-auto">
          {/* Main Featured Testimonial */}
          <div className="relative bg-card rounded-3xl border border-border overflow-hidden mb-8">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative p-8 lg:p-12">
              {/* Quote Icon */}
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary/30">
                <Quote className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-xl lg:text-2xl text-foreground leading-relaxed mb-10 max-w-4xl">
                &ldquo;{testimonials[activeIndex].text}&rdquo;
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 
                    className="font-bold text-foreground text-lg"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-muted-foreground">
                    {testimonials[activeIndex].role}, <span className="text-primary">{testimonials[activeIndex].company}</span>
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-border">
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setIsAutoPlaying(false)
                        setActiveIndex(index)
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "bg-primary w-10"
                          : "bg-muted-foreground/30 hover:bg-muted-foreground/50 w-2"
                      }`}
                      aria-label={`Prejsť na recenziu ${index + 1}`}
                    />
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    className="w-12 h-12 rounded-xl border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    className="w-12 h-12 rounded-xl border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Mini testimonial cards */}
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials
              .filter((_, i) => i !== activeIndex)
              .slice(0, 3)
              .map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => {
                    setIsAutoPlaying(false)
                    setActiveIndex(testimonials.findIndex(t => t.id === testimonial.id))
                  }}
                  className="text-left p-6 bg-card/50 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary/60 text-primary/60" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-primary/70" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </button>
              ))}
          </div>
        </div>

        {/* Trust Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-12 lg:gap-20">
          {[
            { value: "500+", label: "Spokojných klientov" },
            { value: "4.9/5", label: "Priemerné hodnotenie" },
            { value: "98%", label: "Odporúča naše služby" },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div 
                className="text-4xl md:text-5xl font-bold text-primary mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.value}
              </div>
              <div className="text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
