"use client"

import { useState } from "react"
import { Truck, Package, Container, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const vehicleTypes = [
  {
    id: "small",
    name: "Nákladné auto",
    capacity: "do 1 tony",
    icon: Package,
    pricePerKm: 1.2,
  },
  {
    id: "medium",
    name: "Nákladné auto",
    capacity: "do 2,8 tony",
    icon: Truck,
    pricePerKm: 1.5,
  },
  {
    id: "large",
    name: "Veľké nákladné auto",
    capacity: "do 5 ton",
    icon: Truck,
    pricePerKm: 2.0,
  },
  {
    id: "lkw",
    name: "LKW",
    capacity: "do 24 ton",
    icon: Container,
    pricePerKm: 3.5,
  },
]

export function CalculatorSection() {
  const [selectedVehicle, setSelectedVehicle] = useState("small")
  const [pickup, setPickup] = useState("")
  const [delivery, setDelivery] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [estimatedPrice, setEstimatedPrice] = useState(0)

  const handleCalculate = () => {
    if (!pickup || !delivery) return
    
    // Simulate price calculation (in real app, you'd use a distance API)
    const basePrice = Math.random() * 100 + 50
    const vehicle = vehicleTypes.find(v => v.id === selectedVehicle)
    const price = basePrice * (vehicle?.pricePerKm || 1)
    setEstimatedPrice(Math.round(price))
    setShowResult(true)
  }

  return (
    <section id="kalkulator" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Vypočítajte si cenu dopravy
            </h2>
            <p className="text-xl md:text-2xl font-semibold text-primary">
              rýchlo a jednoducho!
            </p>
          </div>

          {/* Vehicle Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {vehicleTypes.map((vehicle) => {
              const Icon = vehicle.icon
              const isSelected = selectedVehicle === vehicle.id
              
              return (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle.id)}
                  className={`
                    relative p-6 rounded-xl border-2 transition-all duration-300
                    flex flex-col items-center justify-center text-center
                    min-h-[160px]
                    ${isSelected 
                      ? "bg-foreground text-background border-foreground shadow-lg scale-[1.02]" 
                      : "bg-card text-foreground border-border hover:border-muted-foreground"
                    }
                  `}
                >
                  <Icon className={`w-8 h-8 mb-3 ${isSelected ? "text-background" : "text-muted-foreground"}`} />
                  <h3 className="font-bold text-base md:text-lg leading-tight mb-2">
                    {vehicle.name}
                  </h3>
                  <p className={`text-sm ${isSelected ? "text-background/80" : "text-muted-foreground"}`}>
                    {vehicle.capacity}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Location Inputs */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Zadajte miesto vyzdvihnutia"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="pl-12 h-14 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Zadajte miesto doručenia"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                className="pl-12 h-14 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl"
              />
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center">
            <Button
              onClick={handleCalculate}
              disabled={!pickup || !delivery}
              size="lg"
              className="px-12 py-6 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Získajte svoju cenu
            </Button>
          </div>

          {/* Result */}
          {showResult && (
            <div className="mt-8 p-6 bg-card border border-border rounded-xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-muted-foreground mb-2">Odhadovaná cena prepravy</p>
              <p className="text-4xl font-bold text-primary mb-4">
                od {estimatedPrice} EUR
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Presná cena závisí od vzdialenosti a ďalších faktorov. Kontaktujte nás pre presný výpočet.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  const contactSection = document.getElementById('kontakt')
                  contactSection?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Požiadať o presnú cenu
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
