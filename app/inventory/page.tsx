"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import CarCard from "@/components/car-card"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const allCars = [
  {
    id: "1",
    name: "2023 Mercedes-Benz S-Class",
    year: 2023,
    make: "Mercedes-Benz",
    model: "S-Class",
    price: 95000,
    mileage: 12500,
    image: "/2023-mercedes-benz-s-class-luxury-sedan.jpg",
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
  {
    id: "7",
    name: "2022 Range Rover Sport",
    year: 2022,
    make: "Range Rover",
    model: "Sport",
    price: 85000,
    mileage: 28000,
    image: "/2022-range-rover-sport-luxury-suv.jpg",
  },
  {
    id: "8",
    name: "2023 Ferrari F8 Tributo",
    year: 2023,
    make: "Ferrari",
    model: "F8 Tributo",
    price: 280000,
    mileage: 3000,
    image: "/2023-ferrari-f8-tributo-sports-car.jpg",
  },
  {
    id: "9",
    name: "2022 Rolls-Royce Ghost",
    year: 2022,
    make: "Rolls-Royce",
    model: "Ghost",
    price: 350000,
    mileage: 15000,
    image: "/2022-rolls-royce-ghost-luxury-sedan.jpg",
  },
]

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [sortBy, setSortBy] = useState("featured")

  const filteredCars = allCars.filter((car) => {
    const matchesSearch =
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMinPrice = minPrice === "" || car.price >= Number.parseInt(minPrice)
    const matchesMaxPrice = maxPrice === "" || car.price <= Number.parseInt(maxPrice)
    return matchesSearch && matchesMinPrice && matchesMaxPrice
  })

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "newest") return b.year - a.year
    return 0
  })

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Our Inventory</h1>

          {/* Filters */}
          <div className="bg-card rounded-lg p-6 mb-8 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Search</label>
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                    size={20}
                  />
                  <Input
                    type="text"
                    placeholder="Make, model, or name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Min Price</label>
                <Input type="number" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Max Price</label>
                <Input type="number" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-6">
            <p className="text-muted-foreground">Showing {sortedCars.length} vehicles</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {sortedCars.length > 0 ? (
              sortedCars.map((car) => <CarCard key={car.id} {...car} />)
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground text-lg">No vehicles match your search criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
