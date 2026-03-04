"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "/images/hero-truck.jpg",
    alt: "Nákladné auto na ceste",
    title: "Expresná preprava",
    description: "Naše vozidlá sú pripravené 24/7",
  },
  {
    src: "/images/fleet.jpg",
    alt: "Flotila vozidiel",
    title: "Moderná flotila",
    description: "Vozový park s kapacitou do 24 ton",
  },
  {
    src: "/images/warehouse.jpg",
    alt: "Skladové priestory",
    title: "Logistické centrum",
    description: "Profesionálne skladovanie tovaru",
  },
  {
    src: "/images/delivery.jpg",
    alt: "Doručenie zásielky",
    title: "Spoľahlivé doručenie",
    description: "Osobný prístup ku každému klientovi",
  },
  {
    src: "/images/international.jpg",
    alt: "Medzinárodná preprava",
    title: "Medzinárodná doprava",
    description: "Preprava po celej Európe",
  },
  {
    src: "/images/team.jpg",
    alt: "Náš tím",
    title: "Profesionálny tím",
    description: "Skúsení vodiči a dispečeri",
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section className="py-20 bg-background" id="galeria">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Naša práca
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 font-[family-name:var(--font-display)]">
            Galéria <span className="text-primary">AMG Express Cargo</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Pozrite sa na našu flotilu, tím a každodennú prácu, ktorou zabezpečujeme spoľahlivú prepravu pre stovky klientov.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                <p className="text-white/80 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {image.description}
                </p>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-primary rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
            aria-label="Zatvoriť"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div 
            className="relative max-w-5xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-white font-semibold text-xl">
                {galleryImages[selectedImage].title}
              </h3>
              <p className="text-white/80 mt-1">
                {galleryImages[selectedImage].description}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(index)
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === selectedImage
                    ? "bg-primary w-8"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Zobraziť obrázok ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
