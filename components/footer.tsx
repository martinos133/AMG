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
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
                AMG Express Cargo
              </span>
            </Link>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-6">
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
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AMG Express Cargo. Všetky práva vyhradené.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Ochrana osobných údajov
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Obchodné podmienky
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
