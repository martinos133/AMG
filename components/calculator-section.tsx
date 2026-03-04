"use client"

import { useState, useEffect } from "react"
import { Truck, Package, Container, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const API_KEY = "2ba9aa8dfda742a3a71cd8c422c57acd"

interface Vehicle {
  id: string
  name: string
  capacity: string
  icon: typeof Truck
  pricePerKm: number
}

const vehicleTypes: Vehicle[] = [
  { id: "small", name: "Nákladné auto", capacity: "do 1 tony", icon: Package, pricePerKm: 0.9 },
  { id: "medium", name: "Nákladné auto", capacity: "do 2,8 tony", icon: Truck, pricePerKm: 1.5 },
  { id: "large", name: "Veľké nákladné auto", capacity: "do 5 ton", icon: Truck, pricePerKm: 1.8 },
  { id: "lkw", name: "LKW", capacity: "do 24 ton", icon: Container, pricePerKm: 2 },
]

interface LocationFeature {
  geometry: { coordinates: [number, number] }
  properties: { formatted: string }
}

export function CalculatorSection() {
  const [selectedVehicle, setSelectedVehicle] = useState(vehicleTypes[0])
  const [pickup, setPickup] = useState("")
  const [pickupCoords, setPickupCoords] = useState<[number, number] | null>(null)
  const [delivery, setDelivery] = useState("")
  const [deliveryCoords, setDeliveryCoords] = useState<[number, number] | null>(null)
  const [distance, setDistance] = useState<number | null>(null)
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null)
  const [suggestions, setSuggestions] = useState<LocationFeature[]>([])
  const [activeField, setActiveField] = useState<"pickup" | "delivery" | null>(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    if (pickup.length > 2 && activeField === "pickup") {
      fetchLocations(pickup)
    } else if (activeField !== "pickup") {
      setSuggestions([])
    }
  }, [pickup, activeField])

  useEffect(() => {
    if (delivery.length > 2 && activeField === "delivery") {
      fetchLocations(delivery)
    } else if (activeField !== "delivery") {
      setSuggestions([])
    }
  }, [delivery, activeField])

  const fetchLocations = async (text: string) => {
    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(text)}&apiKey=${API_KEY}`
    try {
      const response = await fetch(url)
      const data = await response.json()
      if (data.features?.length > 0) {
        setSuggestions(data.features)
      } else {
        setSuggestions([])
      }
    } catch {
      setSuggestions([])
    }
  }

  const handleSelectLocation = (
    place: LocationFeature,
    setState: (v: string) => void,
    setCoords: (c: [number, number]) => void
  ) => {
    setState(place.properties?.formatted ?? "")
    setCoords(place.geometry.coordinates)
    setSuggestions([])
    setActiveField(null)
    setErrorMessage("")
  }

  const calculateDistance = async () => {
    setIsLoading(true)
    setShowResult(false)
    setErrorMessage("")
    setDistance(null)
    setEstimatedPrice(null)

    if (!pickupCoords || !deliveryCoords) {
      setErrorMessage("Prosím, vyberte platné miesta z návrhov (kliknutím na výsledok).")
      setIsLoading(false)
      return
    }

    const lat1 = pickupCoords[1]
    const lon1 = pickupCoords[0]
    const lat2 = deliveryCoords[1]
    const lon2 = deliveryCoords[0]
    const waypoints = `${lat1},${lon1}|${lat2},${lon2}`
    const url = `https://api.geoapify.com/v1/routing?waypoints=${waypoints}&mode=drive&apiKey=${API_KEY}`

    try {
      const response = await fetch(url)
      const data = await response.json()

      if (data.features?.length > 0) {
        const route = data.features[0]
        const km = (route.properties?.distance ?? 0) / 1000
        const price = km * selectedVehicle.pricePerKm
        setDistance(km)
        setEstimatedPrice(price)
        setShowResult(true)
      } else if (data.routes?.length > 0) {
        const km = (data.routes[0].distance ?? 0) / 1000
        const price = km * selectedVehicle.pricePerKm
        setDistance(km)
        setEstimatedPrice(price)
        setShowResult(true)
      } else {
        setErrorMessage("Nepodarilo sa vypočítať trasu. Skontrolujte zadané adresy.")
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Chyba pri výpočte trasy.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="kalkulator" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2 px-1">
              Vypočítajte si cenu dopravy
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary">
              rýchlo a jednoducho!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {vehicleTypes.map((vehicle) => {
              const Icon = vehicle.icon
              const isSelected = selectedVehicle.id === vehicle.id
              return (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`
                    relative p-4 sm:p-5 md:p-6 rounded-xl border-2 transition-all duration-300
                    flex flex-col items-center justify-center text-center
                    min-h-[130px] sm:min-h-[150px] md:min-h-[160px]
                    touch-manipulation
                    ${isSelected
                      ? "bg-foreground text-background border-foreground shadow-lg scale-[1.02]"
                      : "bg-card text-foreground border-border hover:border-muted-foreground"
                    }
                  `}
                >
                  <Icon className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mb-2 sm:mb-3 ${isSelected ? "text-background" : "text-muted-foreground"}`} />
                  <h3 className="font-bold text-xs sm:text-sm md:text-base lg:text-lg leading-tight mb-1 sm:mb-2 line-clamp-2">
                    {vehicle.name}
                  </h3>
                  <p className={`text-[10px] sm:text-xs md:text-sm ${isSelected ? "text-background/80" : "text-muted-foreground"}`}>
                    {vehicle.capacity}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 sm:mb-8">
            <div className="relative">
              <MapPin className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground z-10" />
              <Input
                type="text"
                placeholder="Zadajte miesto vyzdvihnutia"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                onFocus={() => setActiveField("pickup")}
                onBlur={() => setTimeout(() => setActiveField(null), 200)}
                className="pl-10 sm:pl-12 h-12 sm:h-14 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl text-base"
              />
              {activeField === "pickup" && suggestions.length > 0 && (
                <ul className="absolute left-0 right-0 top-full mt-1 z-20 bg-card border border-border rounded-xl shadow-lg max-h-40 sm:max-h-48 overflow-auto">
                  {suggestions.map((place, index) => (
                    <li
                      key={index}
                      onMouseDown={() => handleSelectLocation(place, setPickup, setPickupCoords)}
                      className="px-3 sm:px-4 py-2.5 sm:py-3 cursor-pointer hover:bg-muted active:bg-muted text-foreground text-xs sm:text-sm border-b border-border last:border-0 touch-manipulation"
                    >
                      {place.properties?.formatted ?? ""}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground z-10" />
              <Input
                type="text"
                placeholder="Zadajte miesto doručenia"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                onFocus={() => setActiveField("delivery")}
                onBlur={() => setTimeout(() => setActiveField(null), 200)}
                className="pl-10 sm:pl-12 h-12 sm:h-14 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl text-base"
              />
              {activeField === "delivery" && suggestions.length > 0 && (
                <ul className="absolute left-0 right-0 top-full mt-1 z-20 bg-card border border-border rounded-xl shadow-lg max-h-40 sm:max-h-48 overflow-auto">
                  {suggestions.map((place, index) => (
                    <li
                      key={index}
                      onMouseDown={() => handleSelectLocation(place, setDelivery, setDeliveryCoords)}
                      className="px-3 sm:px-4 py-2.5 sm:py-3 cursor-pointer hover:bg-muted active:bg-muted text-foreground text-xs sm:text-sm border-b border-border last:border-0 touch-manipulation"
                    >
                      {place.properties?.formatted ?? ""}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={calculateDistance}
              disabled={isLoading}
              size="lg"
              className="w-full sm:w-auto px-8 sm:px-12 py-5 sm:py-6 text-base sm:text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-h-[48px]"
            >
              {isLoading ? "Načítavam..." : "Získajte svoju cenu"}
            </Button>
          </div>

          {errorMessage && (
            <p className="mt-4 text-center text-destructive font-medium text-sm sm:text-base px-2">
              {errorMessage}
            </p>
          )}

          {showResult && distance != null && estimatedPrice != null && (
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-card border border-border rounded-xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-muted-foreground mb-2 text-sm sm:text-base">Vzdialenosť</p>
              <p className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
                {distance.toFixed(2)} km
              </p>
              <p className="text-muted-foreground mb-2 text-sm sm:text-base">Odhadovaná cena prepravy</p>
              <p className="text-3xl sm:text-4xl font-bold text-primary mb-3 sm:mb-4">
                {estimatedPrice.toFixed(2)} EUR
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mb-4">
                Presná cena závisí od ďalších faktorov. Kontaktujte nás pre presný výpočet.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  const contactSection = document.getElementById("kontakt")
                  contactSection?.scrollIntoView({ behavior: "smooth" })
                }}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto touch-manipulation min-h-[44px]"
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
