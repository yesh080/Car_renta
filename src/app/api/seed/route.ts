import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

const sampleCars = [
  {
    name: "Toyota Camry",
    model: "Camry",
    brand: "Toyota",
    year: 2023,
    price: 45.00,
    image: "https://images.unsplash.com/photo-1550355171-0073b6aeb2dc?w=400&h=300&fit=crop",
    description: "Comfortable and reliable sedan perfect for business trips and family travel."
  },
  {
    name: "Honda Civic",
    model: "Civic",
    brand: "Honda",
    year: 2023,
    price: 40.00,
    image: "https://images.unsplash.com/photo-1618843479453-49b8333d7f92?w=400&h=300&fit=crop",
    description: "Fuel-efficient compact car ideal for city driving and daily commutes."
  },
  {
    name: "BMW 3 Series",
    model: "330i",
    brand: "BMW",
    year: 2023,
    price: 85.00,
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=300&fit=crop",
    description: "Luxury sports sedan combining performance with premium comfort."
  },
  {
    name: "Mercedes-Benz C-Class",
    model: "C300",
    brand: "Mercedes-Benz",
    year: 2023,
    price: 90.00,
    image: "https://images.unsplash.com/photo-1549399542-7e246acb5fd3?w=400&h=300&fit=crop",
    description: "Elegant luxury sedan with advanced technology and superior comfort."
  },
  {
    name: "Ford Mustang",
    model: "GT",
    brand: "Ford",
    year: 2023,
    price: 120.00,
    image: "https://images.unsplash.com/photo-1588694824534-747ae2bc2a2e?w=400&h=300&fit=crop",
    description: "Iconic American muscle car for those who love power and style."
  },
  {
    name: "Audi A4",
    model: "Premium",
    brand: "Audi",
    year: 2023,
    price: 80.00,
    image: "https://images.unsplash.com/photo-1609521003186-0b32e7c187b6?w=400&h=300&fit=crop",
    description: "Sophisticated German engineering meets modern luxury and technology."
  },
  {
    name: "Tesla Model 3",
    model: "Long Range",
    brand: "Tesla",
    year: 2023,
    price: 95.00,
    image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=400&h=300&fit=crop",
    description: "Electric vehicle with autopilot features and cutting-edge technology."
  },
  {
    name: "Jeep Wrangler",
    model: "Unlimited",
    brand: "Jeep",
    year: 2023,
    price: 75.00,
    image: "https://images.unsplash.com/photo-1604108353265-3945e6a8c8c8?w=400&h=300&fit=crop",
    description: "Rugged SUV perfect for off-road adventures and outdoor enthusiasts."
  }
]

export async function POST() {
  try {
    // Clear existing cars
    await db.car.deleteMany()
    
    // Create sample cars
    const createdCars = await db.car.createMany({
      data: sampleCars
    })

    return NextResponse.json({ 
      message: 'Database seeded successfully',
      count: createdCars.count 
    })
  } catch (error) {
    console.error('Error seeding database:', error)
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    )
  }
}