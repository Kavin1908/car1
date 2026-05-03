import Header from "@/components/header"
import Footer from "@/components/footer"
import CarCard from "@/components/car-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const featuredCars = [
  {
    id: "1",
    name: "2023 Mercedes-Benz S-Class",
    year: 2023,
    make: "Mercedes-Benz",
    model: "S-Class",
    price: 95000,
    mileage: 12500,
    image: "/2023-mercedes-benz-s-class-luxury-sedan-exterior.jpg",
  },
  {
    id: "2",
    name: "2022 BMW M440i xDrive",
    year: 2022,
    make: "BMW",
    model: "M440i xDrive",
    price: 75000,
    mileage: 24000,
    image: "/2022-bmw-m440i-performance-sedan.jpg",
  },
  {
    id: "3",
    name: "2024 Porsche 911 Carrera",
    year: 2024,
    make: "Porsche",
    model: "911 Carrera",
    price: 120000,
    mileage: 5000,
    image: "/2024-porsche-911-carrera-sports-car.jpg",
  },
  {
    id: "4",
    name: "2023 Audi A6 Allroad",
    year: 2023,
    make: "Audi",
    model: "A6 Allroad",
    price: 68000,
    mileage: 18500,
    image: "/2023-audi-a6-allroad-wagon.jpg",
  },
  {
    id: "5",
    name: "2022 Tesla Model S Plaid",
    year: 2022,
    make: "Tesla",
    model: "Model S Plaid",
    price: 105000,
    mileage: 32000,
    image: "/2022-tesla-model-s-plaid-electric-sedan.jpg",
  },
  {
    id: "6",
    name: "2023 Lamborghini Urus",
    year: 2023,
    make: "Lamborghini",
    model: "Urus",
    price: 210000,
    mileage: 8000,
    image: "/2023-lamborghini-urus-luxury-suv.jpg",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-96 sm:h-screen overflow-hidden">
          <Image src="/luxury-car-showroom-premium-automotive-environment.jpg" alt="Luxury car showroom" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white mb-4 text-balance">
              Discover Your Perfect Drive
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl text-pretty">
              Premium vehicles handpicked for quality, performance, and luxury
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/inventory">Explore Inventory</Link>
            </Button>
          </div>
        </section>

        {/* Featured Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Featured Vehicles</h2>
            <p className="text-muted-foreground text-lg">Hand-selected luxury and performance cars</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/inventory">View All Vehicles</Link>
            </Button>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Expert Inspection",
                  description: "Every vehicle undergoes rigorous testing and inspection",
                  icon: "🔍",
                },
                {
                  title: "Financing Options",
                  description: "Flexible payment plans and financing available",
                  icon: "💳",
                },
                {
                  title: "Extended Warranty",
                  description: "Comprehensive warranty coverage on all vehicles",
                  icon: "✓",
                },
              ].map((service, idx) => (
                <div key={idx} className="bg-card rounded-lg p-8 text-center">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-12 text-center">
            <h2 className="font-serif text-4xl font-bold text-primary-foreground mb-4">
              Ready to Find Your Next Vehicle?
            </h2>
            <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Browse our collection of premium vehicles or contact us for a personalized consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/inventory">Shop Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
