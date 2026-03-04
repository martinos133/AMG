"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Send, Clock, CheckCircle2 } from "lucide-react"

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6466.259643298482!2d17.165425!3d48.216149!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c8e15732c6a57%3A0x7510b926dba7fd7b!2sKarpatsk%C3%A9%20n%C3%A1mestie%2010%20A%2C%20831%2006%20Bratislava!5e1!3m2!1ssk!2ssk!4v1772665527652!5m2!1ssk!2ssk"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefón",
    value: "+421 905 583 407",
    href: "tel:+421905583407",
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
    value: "Karpatské námestie 10 A, 831 06 Bratislava",
    href: "https://www.google.com/maps/place/Karpatsk%C3%A9+n%C3%A1mestie+10+A,+831+06+Bratislava",
  },
  {
    icon: Clock,
    label: "Pracovná doba",
    value: "Po–Pia: 7:00 – 18:00",
    href: null,
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="kontakt" className="py-12 sm:py-16 lg:py-24 scroll-mt-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">
            Kontakt
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 px-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Potrebujete cenovú ponuku?
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base px-2">
            Kontaktujte nás a my vám pripravíme individuálnu ponuku na mieru
            vašim potrebám.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 xl:gap-16 max-w-6xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          {/* Contact Form */}
          <div className="p-5 sm:p-6 md:p-8 lg:p-10 rounded-2xl bg-card border border-border shadow-sm">
            <h3
              className="text-lg sm:text-xl font-semibold text-foreground mb-5 sm:mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Napíšte nám
            </h3>

            {submitted ? (
              <div className="text-center py-12 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  Správa odoslaná!
                </h4>
                <p className="text-muted-foreground">
                  Ozveme sa vám čo najskôr.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-foreground">
                    Meno *
                  </Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Vaše meno"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="h-11 sm:h-12 bg-background/50 border-border focus-visible:ring-2 focus-visible:ring-primary/20 rounded-xl text-base"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-foreground">
                      E-mail *
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="vas@email.sk"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="h-11 sm:h-12 bg-background/50 border-border focus-visible:ring-2 focus-visible:ring-primary/20 rounded-xl text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-phone" className="text-foreground">
                      Telefón
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="+421 ..."
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="h-11 sm:h-12 bg-background/50 border-border focus-visible:ring-2 focus-visible:ring-primary/20 rounded-xl text-base"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-subject" className="text-foreground">
                    Predmet
                  </Label>
                  <Input
                    id="contact-subject"
                    type="text"
                    placeholder="Napr. cenová ponuka, expresná preprava"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="h-11 sm:h-12 bg-background/50 border-border focus-visible:ring-2 focus-visible:ring-primary/20 rounded-xl text-base"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-foreground">
                    Správa *
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Vaša správa alebo požiadavka na cenovú ponuku..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={5}
                    className="bg-background/50 border-border focus-visible:ring-2 focus-visible:ring-primary/20 rounded-xl resize-none min-h-[120px] text-base py-3"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-11 sm:h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-sm touch-manipulation"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Odosielam..."
                  ) : (
                    <>
                      Odoslať správu
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info + CTA */}
          <div className="flex flex-col">
            <h3
              className="text-lg sm:text-xl font-semibold text-foreground mb-6 sm:mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Kontaktné údaje
            </h3>
            <div className="space-y-5 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-foreground hover:text-primary transition-colors font-medium break-words text-sm sm:text-base"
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
            <div className="mt-8 sm:mt-10 p-4 sm:p-6 rounded-2xl bg-primary/10 border border-primary/20">
              <p className="text-foreground font-medium mb-2 text-sm sm:text-base">
                Potrebujete expresnú prepravu?
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4">
                Zavolajte nám priamo a vybavíme vašu požiadavku ihneď.
              </p>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-xl border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto touch-manipulation min-h-[44px]"
              >
                <a href="tel:+421905583407">
                  <Phone className="mr-2 w-4 h-4" />
                  Zavolať teraz
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="max-w-6xl mx-auto">
          <h3
            className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Kde nás nájdete
          </h3>
          <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-border shadow-sm bg-card -mx-4 sm:mx-0">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Poloha AMG – Karpatské námestie 10 A, Bratislava"
              className="w-full min-h-[260px] sm:min-h-[320px] md:min-h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
