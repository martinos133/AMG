"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Aké typy prepravy ponúkate?",
    answer: "Ponúkame expresnú prepravu malých zásielok, paletovú prepravu, medzinárodnú dopravu v rámci EÚ, odvoz odpadu a B2B logistické riešenia. Disponujeme vozidlami od dodávok po veľké nákladné autá do 24 ton.",
  },
  {
    question: "Ako rýchlo dokážete prepraviť zásielku?",
    answer: "Pri expresnej preprave ponúkame doručenie do 24 hodín po celom Slovensku. V prípade urgentných zásielok vieme zabezpečiť aj prepravu v ten istý deň. Medzinárodné prepravy realizujeme zvyčajne do 48-72 hodín.",
  },
  {
    question: "Je môj náklad poistený?",
    answer: "Áno, všetky prepravy sú štandardne poistené. V prípade potreby vieme zabezpečiť aj nadštandardné poistenie pre cennejší tovar. Poistenie kryje škody vzniknuté počas prepravy.",
  },
  {
    question: "Ako získam cenovú ponuku?",
    answer: "Cenovú ponuku môžete získať pomocou nášho online kalkulátora na stránke, telefonicky alebo vyplnením kontaktného formulára. Do niekoľkých minút vám pošleme nezáväznú cenovú ponuku.",
  },
  {
    question: "Prepravujete aj v sobotu a nedeľu?",
    answer: "Áno, ponúkame prepravu 7 dní v týždni. Víkendové prepravy sú dostupné po dohode a za príplatok. Pre urgentné zásielky sme k dispozícii 24/7.",
  },
  {
    question: "Môžem sledovať svoju zásielku?",
    answer: "Áno, poskytujeme sledovanie zásielky v reálnom čase. Po odoslaní zásielky dostanete sledovacie číslo a prístup do nášho systému, kde môžete sledovať aktuálnu polohu vášho nákladu.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Header */}
          <div className="lg:sticky lg:top-32">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">FAQ</span>
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Často kladené{" "}
              <span className="text-primary">otázky</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              Máte otázky? Tu nájdete odpovede na najčastejšie otázky o našich službách.
              Ak nenájdete odpoveď, neváhajte nás kontaktovať.
            </p>
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold text-foreground mb-2">Stále máte otázky?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Náš tím je tu pre vás. Kontaktujte nás a radi vám pomôžeme.
              </p>
              <a 
                href="tel:+421902123456" 
                className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors"
              >
                +421 902 123 456
              </a>
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
