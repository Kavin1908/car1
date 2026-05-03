"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Heart, Check } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

const carDetails = {
  "1": {
    id: "1",
    year: 2023,
    make: "Mercedes-Benz",
    model: "S-Class",
    price: 95000,
    mileage: 12500,
    condition: "Excellent",
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "3.0L Turbocharged V6",
    horsepower: 429,
    images: [
      "/2023-mercedes-benz-s-class-exterior-front-view.jpg",
      "/2023-mercedes-benz-s-class-interior-leather-seats.jpg",
      "/2023-mercedes-benz-s-class-side-profile.jpg",
      "/2023-mercedes-benz-s-class-engine-detail.jpg",
    ],
    features: [
      "Panoramic Sunroof",
      "Premium Audio System",
      "Adaptive Cruise Control",
      "Lane Keeping Assist",
      "Blind Spot Monitoring",
      "Navigation System",
      "Heated Leather Seats",
      "Power Tailgate",
    ],
    description:
      "Exceptional 2023 Mercedes-Benz S-Class with low mileage. One owner, meticulously maintained, complete service history. Luxury at its finest.",
  },
  "2": {
    id: "2",
    year: 2022,
    make: "BMW",
    model: "M440i xDrive",
    price: 75000,
    mileage: 24000,
    condition: "Very Good",
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "3.0L Turbocharged Inline 6",
    horsepower: 382,
    images: [
      "/placeholder.svg?height=600&width=900",
      "/placeholder.svg?height=600&width=900",
      "/placeholder.svg?height=600&width=900",
      "/placeholder.svg?height=600&width=900",
    ],
    features: [
      '20" M Light Alloy Wheels',
      "Adaptive M Suspension",
      "M Sport Braking System",
      "iDrive 8",
      "Gesture Control",
      "Advanced Safety",
      "Ambient Lighting",
      "Premium Package",
    ],
    description:
      "Outstanding BMW M440i xDrive in pristine condition. All-wheel drive performance combined with luxury comfort.",
  },
  "3": {
    id: "3",
    year: 2024,
    make: "Porsche",
    model: "911 Carrera",
    price: 120000,
    mileage: 5000,
    condition: "Like New",
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "3.0L Twin-Turbo Flat-6",
    horsepower: 479,
    images: [
      "/2024-porsche-911-carrera-sports-car.jpg",
      "/placeholder.svg?height=600&width=900",
      "/placeholder.svg?height=600&width=900",
      "/placeholder.svg?height=600&width=900",
    ],
    features: [
      "Carbon Ceramic Brakes",
      "Sport Chrono Package",
      "Adaptive Suspension",
      "Multi-Function Steering",
      "BOSE Audio",
      "LED Headlights",
      "Sports Exhaust",
      "Premium Interior",
    ],
    description:
      "Stunning 2024 Porsche 911 Carrera with minimal mileage. Performance, luxury, and engineering excellence combined.",
  },
}

export default function CarDetailsPage() {
  const params = useParams()
  const carId = params.id as string
  const car = carDetails[carId as keyof typeof carDetails]
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">Vehicle Not Found</h1>
            <Button asChild>
              <Link href="/inventory">Back to Inventory</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link href="/inventory" className="text-primary hover:text-primary/80 transition mb-8 inline-block">
            ← Back to Inventory
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <div className="relative h-96 sm:h-full mb-4 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={car.images[selectedImageIndex] || "/placeholder.svg"}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {car.images.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition ${
                      selectedImageIndex === idx ? "border-primary" : "border-border"
                    }`}
                  >
                    <Image src={image || "/placeholder.svg"} alt={`View ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
                    {car.year} {car.make} {car.model}
                  </h1>
                  <p className="text-muted-foreground">
                    {car.condition} condition · {car.mileage.toLocaleString()} miles
                  </p>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-3 bg-card hover:bg-muted rounded-full transition"
                >
                  <Heart
                    size={24}
                    fill={isFavorite ? "currentColor" : "none"}
                    className={isFavorite ? "text-primary" : "text-foreground"}
                  />
                </button>
              </div>

              <div className="bg-primary text-primary-foreground rounded-lg p-6 mb-8">
                <p className="text-sm font-semibold opacity-90">PRICE</p>
                <p className="font-serif text-5xl font-bold">${car.price.toLocaleString()}</p>
              </div>

              {/* Key Details */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-card rounded-lg p-4 border border-border">
                  <p className="text-muted-foreground text-sm mb-1">Engine</p>
                  <p className="font-semibold text-foreground">{car.engine}</p>
                </div>
                <div className="bg-card rounded-lg p-4 border border-border">
                  <p className="text-muted-foreground text-sm mb-1">Horsepower</p>
                  <p className="font-semibold text-foreground">{car.horsepower} hp</p>
                </div>
                <div className="bg-card rounded-lg p-4 border border-border">
                  <p className="text-muted-foreground text-sm mb-1">Transmission</p>
                  <p className="font-semibold text-foreground">{car.transmission}</p>
                </div>
                <div className="bg-card rounded-lg p-4 border border-border">
                  <p className="text-muted-foreground text-sm mb-1">Fuel Type</p>
                  <p className="font-semibold text-foreground">{car.fuel}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">Features</h3>
                <div className="grid grid-cols-2 gap-3">
                  {car.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check size={20} className="text-primary" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{car.description}</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90">
                  Schedule Test Drive
                </Button>
                <Button size="lg" variant="outline" className="flex-1 bg-transparent">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
