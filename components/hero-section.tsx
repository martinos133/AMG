"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MapPin, Clock, Shield, Play } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[100dvh] min-h-screen flex items-center justify-center overflow-hidden pt-14 sm:pt-16 lg:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-truck.jpg"
          alt="AMG Express Cargo - Expresná doprava"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[80px] animate-pulse delay-1000" />
        
        {/* Floating elements */}
        <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-primary/30 rounded-full animate-float" />
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-primary/20 rounded-full animate-float delay-500" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-card/80 backdrop-blur-sm border border-border mb-6 sm:mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground font-medium text-center">Expresná doprava po celom Slovensku a EÚ</span>
          </div>

          {/* Main Heading */}
          <h1 
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight text-balance px-1 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Rýchla a spoľahlivá{" "}
            <span className="relative">
              <span className="text-primary">doprava</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M0 4C50 4 50 7 100 7C150 7 150 1 200 1" stroke="currentColor" strokeWidth="2" className="text-primary/40" />
              </svg>
            </span>{" "}
            kamkoľvek potrebujete
          </h1>

          {/* Subheading */}
          <p 
            className={`text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed text-pretty px-2 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Váš partner pre expresnú a bezpečnú prepravu tovaru. 
            Zabezpečíme dodanie vášho nákladu včas a v perfektnom stave.
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Button 
              asChild 
              size="lg" 
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-5 sm:px-8 sm:py-6 text-base group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all min-h-[48px] touch-manipulation"
            >
              <Link href="#kontakt">
                Získať cenovú ponuku
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto border-border bg-card/50 backdrop-blur-sm text-foreground hover:bg-card px-6 py-5 sm:px-8 sm:py-6 text-base min-h-[48px] touch-manipulation"
            >
              <Link href="#kalkulator">
                <Play className="mr-2 w-4 h-4 fill-current" />
                Kalkulátor ceny
              </Link>
            </Button>
          </div>

          {/* Quick Info Cards */}
          <div 
            className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto px-2 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {[
              { icon: MapPin, text: "Celé Slovensko & EÚ" },
              { icon: Clock, text: "Expresné dodanie 24h" },
              { icon: Shield, text: "100% Poistený náklad" },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-center gap-2 sm:gap-3 p-4 sm:p-5 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-40 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Scroll indicator - visible from sm */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 sm:gap-2">
        <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Scroll</span>
        <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 sm:w-1.5 sm:h-2.5 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
