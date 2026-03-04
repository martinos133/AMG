"use client"

import { Truck, Package, Clock, Globe, Recycle, Building2, ArrowUpRight } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Truck,
    title: "Expresná preprava",
    description: "Rýchle a spoľahlivé doručenie vašich zásielok v najkratšom možnom čase po celom Slovensku.",
    image: "/images/delivery.jpg",
    features: ["Do 24 hodín", "GPS sledovanie", "Poistenie"],
  },
  {
    icon: Package,
    title: "Paletová preprava",
    description: "Preprava paletového tovaru s maximálnou starostlivosťou a profesionálnym prístupom.",
    image: "/images/warehouse.jpg",
    features: ["Do 5 ton", "Hydraulické čelo", "Fixácia nákladu"],
  },
  {
    icon: Globe,
    title: "Medzinárodná doprava",
    description: "Zabezpečujeme prepravu tovaru do krajín Európskej únie a späť.",
    image: "/images/international.jpg",
    features: ["27 krajín EÚ", "Colné služby", "CMR dokumenty"],
  },
  {
    icon: Recycle,
    title: "Odvoz odpadu",
    description: "Profesionálny odvoz a likvidácia odpadu v súlade s environmentálnymi normami.",
    image: "/images/fleet.jpg",
    features: ["Certifikovaný", "Ekologický", "Dokumentácia"],
  },
  {
    icon: Building2,
    title: "B2B logistika",
    description: "Komplexné logistické riešenia pre firmy a e-commerce prevádzky.",
    image: "/images/team.jpg",
    features: ["Skladovanie", "Distribúcia", "Fulfillment"],
  },
  {
    icon: Clock,
    title: "Časovo kritické zásielky",
    description: "Špeciálne služby pre zásielky, ktoré vyžadujú okamžité doručenie.",
    image: "/images/hero-truck.jpg",
    features: ["24/7 služby", "Same-day", "Prioritná preprava"],
  },
]

export function ServicesSection() {
  return (
    <section id="sluzby" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Naše služby</span>
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 px-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Komplexné dopravné{" "}
            <span className="text-primary">riešenia</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg px-2">
            Ponúkame široké spektrum dopravných a logistických služieb prispôsobených vašim potrebám.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-xl sm:rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <h3 
                    className="text-lg sm:text-xl font-semibold text-foreground"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {service.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
