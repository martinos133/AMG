import Link from "next/link"
import { Truck } from "lucide-react"

const footerLinks = {
  sluzby: [
    { label: "Expresná preprava", href: "#sluzby" },
    { label: "Paletová preprava", href: "#sluzby" },
    { label: "Medzinárodná doprava", href: "#sluzby" },
    { label: "Odvoz odpadu", href: "#sluzby" },
  ],
  spolocnost: [
    { label: "O nás", href: "#preco-my" },
    { label: "Kontakt", href: "#kontakt" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg sm:text-xl text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
                AMG Express Cargo
              </span>
            </Link>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
              Váš partner pre expresnú a bezpečnú prepravu tovaru. 
              Rýchla a spoľahlivá doprava kamkoľvek potrebujete.
            </p>
            <p className="text-sm text-muted-foreground">
              IČO: 57459240
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Služby
            </h4>
            <ul className="space-y-3">
              {footerLinks.sluzby.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Spoločnosť
            </h4>
            <ul className="space-y-3">
              {footerLinks.spolocnost.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs sm:text-sm text-muted-foreground order-2 md:order-1">
            © {new Date().getFullYear()} AMG Express Cargo. Všetky práva vyhradené.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 sm:gap-6 order-1 md:order-2">
            <Link href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors touch-manipulation py-1">
              Ochrana osobných údajov
            </Link>
            <Link href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors touch-manipulation py-1">
              Obchodné podmienky
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
