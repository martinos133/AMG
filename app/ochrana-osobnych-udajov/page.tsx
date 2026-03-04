import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Ochrana osobných údajov | AMG Express Cargo",
  description: "Zásady ochrany osobných údajov spoločnosti AMG Express Cargo. Informácie o spracovaní vašich údajov v súlade s GDPR.",
}

export default function OchranaOsobnychUdajovPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <article className="pt-14 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Späť na hlavnú stránku
          </Link>

          <header className="mb-10">
            <h1
              className="text-3xl sm:text-4xl font-bold text-foreground mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ochrana osobných údajov
            </h1>
            <p className="text-muted-foreground text-sm">
              Platnosť od 1. januára 2025 • AMG Express Cargo, IČO: 57459240
            </p>
          </header>

          <div className="prose prose-invert prose-muted max-w-none space-y-8 text-foreground text-sm sm:text-base leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                1. Úvod
              </h2>
              <p className="text-muted-foreground">
                Spoločnosť AMG Express Cargo (ďalej len „my“ alebo „správca“) rešpektuje vaše súkromie a zaväzuje sa chrániť vaše osobné údaje. Tieto zásady ochrany osobných údajov vysvetľujú, aké údaje zbierame, na aký účel a aké máte práva v súlade s nariadením GDPR (EU 2016/679) a zákonom č. 18/2018 Z. z. o ochrane osobných údajov.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                2. Správca údajov
              </h2>
              <p className="text-muted-foreground">
                Správcom vašich osobných údajov je AMG Express Cargo, so sídlom Karpatské námestie 10 A, 831 06 Bratislava, IČO: 57459240. S nami môžete nadviazať kontakt e-mailom office@amgexpresscargo.sk alebo telefónom +421 905 583 407.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                3. Aké údaje zbierame
              </h2>
              <p className="text-muted-foreground mb-3">
                Môžeme spracovávať tieto kategórie osobných údajov:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Identifikačné údaje</strong> – meno, priezvisko</li>
                <li><strong className="text-foreground">Kontaktné údaje</strong> – e-mailová adresa, telefónne číslo</li>
                <li><strong className="text-foreground">Údaje z kalkulátora a kontaktného formulára</strong> – adresy vyzdvihnutia a doručenia, predmet dopytu, obsah správy</li>
                <li><strong className="text-foreground">Technické údaje</strong> – IP adresa, údaje z cookies a podobných technológií pri návšteve webu (ak sú použité)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                4. Účel a právny základ spracovania
              </h2>
              <p className="text-muted-foreground mb-3">
                Vaše údaje spracúvame na tieto účely:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Poskytovanie služieb a komunikácia</strong> – vybavenie objednávok, cenové ponuky, odpovede na dotazy (právny základ: plnenie zmluvy resp. oprávnený záujem)</li>
                <li><strong className="text-foreground">Marketing a newsletter</strong> – len so súhlasom (právny základ: súhlas)</li>
                <li><strong className="text-foreground">Zlepšovanie webu a štatistiky</strong> – anonymizované údaje o návštevnosti (ak používame analytiku)</li>
                <li><strong className="text-foreground">Právne povinnosti</strong> – účtovné a daňové doklady (právny základ: právna povinnosť)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                5. Doba uchovávania
              </h2>
              <p className="text-muted-foreground">
                Osobné údaje uchovávame len po dobu potrebnú na splnenie účelu: pri obchodnej komunikácii zvyčajne po dobu trvania spolupráce a potom podľa zákonných lehôt (napr. účtovné doklady 10 rokov). Údaje z kontaktného formulára bez uzatvorenia zmluvy môžeme vymazať po vybavení dopytu alebo po uplynutí 2 rokov, ak nie je potrebná ďalšia komunikácia.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                6. Zdieľanie údajov
              </h2>
              <p className="text-muted-foreground">
                Vaše údaje nepredávame tretím stranám. Môžeme ich zveriť spracovateľom (hosting, e-mailové služby, analytika), ktorí sú zmluvne viazaní na rovnakú úroveň ochrany a spracúvajú údaje len podľa našich pokynov.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                7. Vaše práva
              </h2>
              <p className="text-muted-foreground mb-3">
                V súlade s GDPR máte právo:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>na prístup k svojim osobným údajom,</li>
                <li>na ich opravu alebo doplnenie,</li>
                <li>na vymazanie („právo byť zabudnutý“), ak nie sú potrebné na právne účely,</li>
                <li>na obmedzenie spracovania,</li>
                <li>na prenosnosť údajov,</li>
                <li>namietať proti spracovaniu založenému na oprávnenom záujme,</li>
                <li>odvolať súhlas kedykoľvek (bez vplyvu na zákonnosť spracovania pred odvolaním).</li>
              </ul>
              <p className="text-muted-foreground mt-3">
                Tieto práva môžete uplatniť písomne alebo e-mailom na našu kontaktnú adresu. Máte tiež právo podať sťažnosť na Úrad na ochranu osobných údajov SR (www.dataprotection.gov.sk).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                8. Cookies a technológie
              </h2>
              <p className="text-muted-foreground">
                Naša webová stránka môže používať cookies a podobné technológie na zabezpečenie funkčnosti, analýzu návštevnosti alebo personalizáciu obsahu. Nevyhnutné cookies sú potrebné na chod stránky; ostatné môžete v nastaveniach prehliadača odmietnuť alebo upraviť.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                9. Zmeny
              </h2>
              <p className="text-muted-foreground">
                Tieto zásady môžeme aktualizovať. O podstatných zmenách vás informujeme zverejnením novej verzie na tejto stránke s uvedením dátumu platnosti.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3 mt-8">
                10. Kontakt
              </h2>
              <p className="text-muted-foreground">
                Pri otázkach k ochrane osobných údajov nás kontaktujte: AMG Express Cargo, Karpatské námestie 10 A, 831 06 Bratislava, e-mail office@amgexpresscargo.sk, tel. +421 905 583 407.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/90 font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Späť na hlavnú stránku
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
