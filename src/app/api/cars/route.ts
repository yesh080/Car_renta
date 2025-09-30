import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const cars = await db.car.findMany({
      where: {
        available: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(cars)
  } catch (error) {
    console.error('Error fetching cars:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cars' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, model, brand, year, price, image, description } = body

    const car = await db.car.create({
      data: {
        name,
        model,
        brand,
        year: parseInt(year),
        price: parseFloat(price),
        image,
        description
      }
    })

    return NextResponse.json(car, { status: 201 })
  } catch (error) {
    console.error('Error creating car:', error)
    return NextResponse.json(
      { error: 'Failed to create car' },
      { status: 500 }
    )
  }
}