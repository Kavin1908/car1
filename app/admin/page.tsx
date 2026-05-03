"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Edit2, Plus } from "lucide-react"

interface Car {
  id: string
  year: number
  make: string
  model: string
  price: number
  mileage: number
}

const initialCars: Car[] = [
  { id: "1", year: 2023, make: "Mercedes-Benz", model: "S-Class", price: 95000, mileage: 12500 },
  { id: "2", year: 2022, make: "BMW", model: "M440i xDrive", price: 75000, mileage: 24000 },
  { id: "3", year: 2024, make: "Porsche", model: "911 Carrera", price: 120000, mileage: 5000 },
]

export default function AdminPage() {
  const [cars, setCars] = useState<Car[]>(initialCars)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    year: "",
    make: "",
    model: "",
    price: "",
    mileage: "",
  })

  const handleAddCar = () => {
    if (!formData.year || !formData.make || !formData.model || !formData.price || !formData.mileage) return

    const newCar: Car = {
      id: Date.now().toString(),
      year: Number.parseInt(formData.year),
      make: formData.make,
      model: formData.model,
      price: Number.parseInt(formData.price),
      mileage: Number.parseInt(formData.mileage),
    }

    setCars([...cars, newCar])
    setFormData({ year: "", make: "", model: "", price: "", mileage: "" })
  }

  const handleDeleteCar = (id: string) => {
    setCars(cars.filter((car) => car.id !== id))
  }

  const handleEditCar = (car: Car) => {
    setEditingId(car.id)
    setFormData({
      year: car.year.toString(),
      make: car.make,
      model: car.model,
      price: car.price.toString(),
      mileage: car.mileage.toString(),
    })
  }

  const handleUpdateCar = () => {
    if (!editingId || !formData.year || !formData.make || !formData.model || !formData.price || !formData.mileage)
      return

    setCars(
      cars.map((car) =>
        car.id === editingId
          ? {
              ...car,
              year: Number.parseInt(formData.year),
              make: formData.make,
              model: formData.model,
              price: Number.parseInt(formData.price),
              mileage: Number.parseInt(formData.mileage),
            }
          : car,
      ),
    )
    setEditingId(null)
    setFormData({ year: "", make: "", model: "", price: "", mileage: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Admin Dashboard</h1>

          {/* Add/Edit Car Form */}
          <div className="bg-card rounded-lg p-8 border border-border mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
              {editingId ? "Edit Vehicle" : "Add New Vehicle"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <Input type="number" name="year" placeholder="Year" value={formData.year} onChange={handleChange} />
              <Input type="text" name="make" placeholder="Make" value={formData.make} onChange={handleChange} />
              <Input type="text" name="model" placeholder="Model" value={formData.model} onChange={handleChange} />
              <Input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} />
              <Input
                type="number"
                name="mileage"
                placeholder="Mileage"
                value={formData.mileage}
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-4">
              <Button onClick={editingId ? handleUpdateCar : handleAddCar} className="bg-primary hover:bg-primary/90">
                <Plus size={20} className="mr-2" />
                {editingId ? "Update Vehicle" : "Add Vehicle"}
              </Button>
              {editingId && (
                <Button
                  onClick={() => {
                    setEditingId(null)
                    setFormData({ year: "", make: "", model: "", price: "", mileage: "" })
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              )}
            </div>
          </div>

          {/* Vehicles List */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Year</th>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Make</th>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Model</th>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Price</th>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Mileage</th>
                    <th className="px-6 py-4 text-left text-foreground font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((car) => (
                    <tr key={car.id} className="border-b border-border hover:bg-muted/50 transition">
                      <td className="px-6 py-4 text-foreground">{car.year}</td>
                      <td className="px-6 py-4 text-foreground">{car.make}</td>
                      <td className="px-6 py-4 text-foreground">{car.model}</td>
                      <td className="px-6 py-4 text-foreground">${car.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-foreground">{car.mileage.toLocaleString()} mi</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button onClick={() => handleEditCar(car)} size="sm" variant="outline">
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            onClick={() => handleDeleteCar(car.id)}
                            size="sm"
                            variant="outline"
                            className="text-destructive"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
