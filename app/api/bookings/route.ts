import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json()

    // Validate booking data
    if (!bookingData.routeId || !bookingData.selectedSeats || !bookingData.passengerInfo) {
      return NextResponse.json({ error: "Données de réservation incomplètes" }, { status: 400 })
    }

    // Generate booking ID
    const bookingId = `BG${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // In a real app, save to database
    const booking = {
      id: bookingId,
      ...bookingData,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      paymentStatus: "paid",
    }

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      bookingId,
      booking,
    })
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Erreur lors de la réservation" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const bookingId = searchParams.get("bookingId")

  if (!bookingId) {
    return NextResponse.json({ error: "ID de réservation requis" }, { status: 400 })
  }

  // In a real app, fetch from database
  const booking = {
    id: bookingId,
    routeId: "1",
    from: "Paris",
    to: "Lyon",
    date: "2024-01-20",
    time: "09:15",
    seats: ["seat-15", "seat-16"],
    passengerInfo: {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "+33123456789",
    },
    totalPrice: 58,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  }

  return NextResponse.json({ booking })
}
