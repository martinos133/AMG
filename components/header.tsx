"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Truck } from "lucide-react"

const navLinks = [
  { href: "#o-nas", label: "O nás" },
  { href: "#kalkulator", label: "Kalkulátor" },
  { href: "#sluzby", label: "Služby" },
  { href: "#preco-amg", label: "Prečo AMG" },
  { href: "#recenzie", label: "Recenzie" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-base sm:text-lg text-foreground tracking-tight truncate" style={{ fontFamily: 'var(--font-display)' }}>
                AMG Express Cargo
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground -mt-0.5 sm:-mt-1 hidden sm:block">Doprava & Logistika</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="#kontakt">Kontaktovať nás</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 -mr-2 text-foreground touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-3 px-1 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors touch-manipulation"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="mt-3 w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground touch-manipulation min-h-[44px]">
                <Link href="#kontakt" onClick={() => setMobileMenuOpen(false)}>
                  Kontaktovať nás
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
