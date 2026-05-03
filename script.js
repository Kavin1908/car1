// Car Database
const carsDatabase = [
  {
    id: "1",
    name: "2023 Mercedes-Benz S-Class",
    year: 2023,
    make: "Mercedes-Benz",
    model: "S-Class",
    price: 95000,
    mileage: 12500,
    image: "src/images/2023-mercedes-benz-s-class-luxury-sedan-exterior.jpg",
    features: ["Leather Interior", "Premium Audio", "Smart Steering", "Cruise Control"],
  },
  {
    id: "2",
    name: "2022 BMW M440i xDrive",
    year: 2022,
    make: "BMW",
    model: "M440i xDrive",
    price: 75000,
    mileage: 24000,
    image: "src/images/2022-bmw-m440i-performance-sedan.jpg",
    features: ["AWD", "Sport Package", "M Sport Suspension", "Panoramic Roof"],
  },
  {
    id: "3",
    name: "2024 Porsche 911 Carrera",
    year: 2024,
    make: "Porsche",
    model: "911 Carrera",
    price: 120000,
    mileage: 5000,
    image: "src/images/2024-porsche-911-carrera-sports-car.jpg",
    features: ["Twin-Turbo Engine", "Adaptive Suspension", "Sport Exhaust", "Navigation Pro"],
  },
  {
    id: "4",
    name: "2023 Audi A6 Allroad",
    year: 2023,
    make: "Audi",
    model: "A6 Allroad",
    price: 68000,
    mileage: 18500,
    image: "src/images/2023-audi-a6-allroad-wagon.jpg",
    features: ["All-Wheel Drive", "Panoramic Sunroof", "Leather Seats", "Bang & Olufsen"],
  },
  {
    id: "5",
    name: "2022 Tesla Model S Plaid",
    year: 2022,
    make: "Tesla",
    model: "Model S Plaid",
    price: 105000,
    mileage: 32000,
    image: "src/images/2022-tesla-model-s-plaid-electric-sedan.jpg",
    features: ["Tri-Motor", "Autopilot", "Glass Roof", "Heated Seats"],
  },
  {
    id: "6",
    name: "2023 Lamborghini Urus",
    year: 2023,
    make: "Lamborghini",
    model: "Urus",
    price: 210000,
    mileage: 8000,
    image: "src/images/2023-lamborghini-urus-luxury-suv.jpg",
    features: ["V12 Engine", "All-Wheel Drive", "Carbon Fiber", "Panoramic Sunroof"],
  },
]

let favorites = []
let currentCars = [...carsDatabase]

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedCars()
  setupEventListeners()
  loadFavorites()
})

// Render Featured Cars
function renderFeaturedCars() {
  const container = document.getElementById("featured-cars")
  container.innerHTML = carsDatabase
    .slice(0, 6)
    .map((car) => createCarCard(car))
    .join("")
  attachCarCardListeners()
}

// Render All Cars
function renderAllCars(cars) {
  const container = document.getElementById("all-cars")
  container.innerHTML = cars.map((car) => createCarCard(car)).join("")
  attachCarCardListeners()
}

// Create Car Card HTML
function createCarCard(car) {
  const isFavorite = favorites.includes(car.id)
  return `
        <div class="car-card" onclick="showCarDetails('${car.id}')">
            <img src="${car.image}" alt="${car.name}" onerror="this.src='src/images/placeholder.jpg'">
            <div class="car-card-content">
                <h3>${car.name}</h3>
                <div class="car-specs">
                    <span>Year: ${car.year}</span>
                    <span>Mileage: ${car.mileage.toLocaleString()} mi</span>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <div class="car-actions">
                    <button onclick="event.stopPropagation(); toggleFavorite('${car.id}')" class="favorite-btn ${isFavorite ? "liked" : ""}">
                        ${isFavorite ? "❤️ Liked" : "🤍 Like"}
                    </button>
                    <button class="btn btn-primary" onclick="event.stopPropagation()">Details</button>
                </div>
            </div>
        </div>
    `
}

// Show Car Details Modal
function showCarDetails(carId) {
  const car = carsDatabase.find((c) => c.id === carId)
  if (!car) return

  const modal = document.getElementById("inventory-modal")
  const modalContent = document.getElementById("modal-car-details")

  modalContent.innerHTML = `
        <img src="${car.image}" alt="${car.name}" style="width: 100%; border-radius: 10px; margin-bottom: 20px;" onerror="this.src='src/images/placeholder.jpg'">
        <h2>${car.name}</h2>
        <p style="color: #d4af37; font-size: 1.5rem; margin: 20px 0;">$${car.price.toLocaleString()}</p>
        <div class="car-specs">
            <span><strong>Year:</strong> ${car.year}</span>
            <span><strong>Make:</strong> ${car.make}</span>
            <span><strong>Model:</strong> ${car.model}</span>
            <span><strong>Mileage:</strong> ${car.mileage.toLocaleString()} miles</span>
        </div>
        <h3 style="margin-top: 20px;">Features</h3>
        <ul>${car.features.map((f) => `<li>✓ ${f}</li>`).join("")}</ul>
        <div style="margin-top: 30px; display: flex; gap: 15px;">
            <button class="btn btn-primary" onclick="document.getElementById('contact-form').scrollIntoView({behavior: 'smooth'})">Inquire Now</button>
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
        </div>
    `

  modal.style.display = "block"
}

// Close Modal
function closeModal() {
  document.getElementById("inventory-modal").style.display = "none"
}

// Toggle Favorite
function toggleFavorite(carId) {
  const index = favorites.indexOf(carId)
  if (index > -1) {
    favorites.splice(index, 1)
  } else {
    favorites.push(carId)
  }
  saveFavorites()
  renderFeaturedCars()
  if (document.getElementById("all-inventory").classList.contains("active")) {
    renderAllCars(currentCars)
  }
}

// Save Favorites to Local Storage
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites))
}

// Load Favorites from Local Storage
function loadFavorites() {
  const saved = localStorage.getItem("favorites")
  if (saved) {
    favorites = JSON.parse(saved)
  }
}

// Attach Event Listeners to Car Cards
function attachCarCardListeners() {
  document.querySelectorAll(".car-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.opacity = "0.9"
    })
    card.addEventListener("mouseleave", function () {
      this.style.opacity = "1"
    })
  })
}

// Setup Event Listeners
function setupEventListeners() {
  // Close Modal
  document.querySelector(".close").addEventListener("click", closeModal)
  window.addEventListener("click", (event) => {
    const modal = document.getElementById("inventory-modal")
    if (event.target == modal) {
      closeModal()
    }
  })

  // Search and Filter
  const searchBox = document.getElementById("search-box")
  const priceFilter = document.getElementById("price-filter")

  searchBox?.addEventListener("input", filterCars)
  priceFilter?.addEventListener("change", filterCars)

  // Contact Form
  const contactForm = document.getElementById("contact-form")
  contactForm?.addEventListener("submit", function (e) {
    e.preventDefault()
    alert("Thank you for your inquiry! We will contact you soon.")
    this.reset()
  })

  // Admin Form
  const addCarForm = document.getElementById("add-car-form")
  addCarForm?.addEventListener("submit", (e) => {
    e.preventDefault()
    addNewCar()
  })

  // Smooth Scroll for Navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
}

// Filter Cars
function filterCars() {
  const searchTerm = document.getElementById("search-box")?.value.toLowerCase() || ""
  const priceLimit = Number.parseInt(document.getElementById("price-filter")?.value) || 999999

  currentCars = carsDatabase.filter((car) => {
    const matchesSearch =
      car.make.toLowerCase().includes(searchTerm) ||
      car.model.toLowerCase().includes(searchTerm) ||
      car.name.toLowerCase().includes(searchTerm)
    const matchesPrice = car.price <= priceLimit
    return matchesSearch && matchesPrice
  })

  renderAllCars(currentCars)
}

// Add New Car (Admin)
function addNewCar() {
  const name = document.getElementById("car-name")?.value
  const year = Number.parseInt(document.getElementById("car-year")?.value)
  const make = document.getElementById("car-make")?.value
  const model = document.getElementById("car-model")?.value
  const price = Number.parseInt(document.getElementById("car-price")?.value)
  const mileage = Number.parseInt(document.getElementById("car-mileage")?.value)
  const image = document.getElementById("car-image")?.value

  if (name && year && make && model && price && mileage && image) {
    const newCar = {
      id: Date.now().toString(),
      name,
      year,
      make,
      model,
      price,
      mileage,
      image,
      features: ["Feature 1", "Feature 2", "Feature 3"],
    }

    carsDatabase.push(newCar)
    currentCars.push(newCar)
    document.getElementById("add-car-form").reset()
    displayCarList()
    renderFeaturedCars()
    alert("Car added successfully!")
  } else {
    alert("Please fill all fields")
  }
}

// Display Car List (Admin)
function displayCarList() {
  const listContainer = document.getElementById("car-list")
  if (!listContainer) return

  listContainer.innerHTML = carsDatabase
    .map(
      (car) => `
        <div class="admin-car-item">
            <div>
                <strong>${car.name}</strong><br>
                Price: $${car.price.toLocaleString()} | Mileage: ${car.mileage.toLocaleString()} mi
            </div>
            <button onclick="deleteCar('${car.id}')">Delete</button>
        </div>
    `,
    )
    .join("")
}

// Delete Car (Admin)
function deleteCar(carId) {
  const index = carsDatabase.findIndex((c) => c.id === carId)
  if (index > -1) {
    carsDatabase.splice(index, 1)
    currentCars = currentCars.filter((c) => c.id !== carId)
    displayCarList()
    renderFeaturedCars()
    alert("Car deleted successfully!")
  }
}

// Toggle Admin Panel
function toggleAdminPanel() {
  const adminPanel = document.getElementById("admin-panel")
  if (adminPanel.style.display === "none") {
    adminPanel.style.display = "block"
    displayCarList()
  } else {
    adminPanel.style.display = "none"
  }
}
