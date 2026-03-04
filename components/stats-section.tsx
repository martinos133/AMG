"use client"

import { useEffect, useState, useRef } from "react"
import { Users, Truck, Calendar, Clock } from "lucide-react"

const stats = [
  { value: 500, suffix: "+", label: "Spokojných klientov", icon: Users },
  { value: 10000, suffix: "+", label: "Úspešných prepráv", icon: Truck },
  { value: 15, suffix: "", label: "Rokov skúseností", icon: Calendar },
  { value: 24, suffix: "/7", label: "Dostupnosť služieb", icon: Clock },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div ref={ref} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
      {count.toLocaleString()}<span className="text-primary">{suffix}</span>
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-secondary/30">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Naše čísla</span>
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-3 sm:mt-4 px-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Prečo nám dôverujú <span className="text-primary">stovky firiem</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="relative text-center p-5 sm:p-6 lg:p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 sm:mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
              </div>
              
              {/* Counter */}
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              
              {/* Label */}
              <p className="text-muted-foreground mt-2 sm:mt-3 font-medium text-xs sm:text-sm lg:text-base">{stat.label}</p>
              
              {/* Decorative line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
