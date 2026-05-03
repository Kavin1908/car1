"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { useState } from "react"

interface CarCardProps {
  id: string
  name: string
  year: number
  make: string
  model: string
  price: number
  image: string
  mileage: number
}

export default function CarCard({ id, name, year, make, model, price, image, mileage }: CarCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <Link href={`/cars/${id}`}>
      <div className="bg-card rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group">
        <div className="relative h-64 overflow-hidden bg-muted">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition duration-300"
          />
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
          >
            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded text-sm font-semibold">
            ${price.toLocaleString()}
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-serif text-lg font-bold text-foreground">
            {year} {make} {model}
          </h3>
          <p className="text-muted-foreground text-sm">{mileage.toLocaleString()} miles</p>
          <div className="mt-3 flex justify-between items-center">
            <span className="text-accent font-semibold hover:text-accent/80 transition">View Details →</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
