"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefón",
    value: "+421 905 123 456",
    href: "tel:+421905123456",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "office@amgexpresscargo.sk",
    href: "mailto:office@amgexpresscargo.sk",
  },
  {
    icon: MapPin,
    label: "Adresa",
    value: "Slovensko",
    href: null,
  },
  {
    icon: Clock,
    label: "Pracovná doba",
    value: "Po-Pia: 7:00 - 18:00",
    href: null,
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", message: "" })
    
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="kontakt" className="py-24 scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Kontakt</span>
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Potrebujete cenovú ponuku?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Kontaktujte nás a my vám pripravíme individuálnu ponuku na mieru vašim potrebám.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="p-8 rounded-2xl bg-card border border-border">
            <h3 
              className="text-xl font-semibold text-foreground mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Napíšte nám
            </h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Správa odoslaná!</h4>
                <p className="text-muted-foreground">Ozveme sa vám čo najskôr.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Input
                    type="text"
                    placeholder="Vaše meno"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-secondary border-border focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    type="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-secondary border-border focus:border-primary"
                  />
                  <Input
                    type="tel"
                    placeholder="Telefón"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-secondary border-border focus:border-primary"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Vaša správa alebo požiadavka na cenovú ponuku..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="bg-secondary border-border focus:border-primary resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Odosielam..." : "Odoslať správu"}
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h3 
              className="text-xl font-semibold text-foreground mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Kontaktné údaje
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                    {info.href ? (
                      <a 
                        href={info.href} 
                        className="text-foreground hover:text-primary transition-colors font-medium"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick CTA */}
            <div className="mt-10 p-6 rounded-2xl bg-primary/10 border border-primary/20">
              <p className="text-foreground font-medium mb-2">Potrebujete expresnú prepravu?</p>
              <p className="text-muted-foreground text-sm mb-4">
                Zavolajte nám priamo a vybavíme vašu požiadavku ihneď.
              </p>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href="tel:+421905123456">
                  <Phone className="mr-2 w-4 h-4" />
                  Zavolať teraz
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
