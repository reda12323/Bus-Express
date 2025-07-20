import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // In a real app, fetch from database
    const stats = {
      totalBookings: 1247,
      totalRevenue: 45680,
      activeRoutes: 25,
      totalUsers: 3456,
      monthlyGrowth: {
        bookings: 12.5,
        revenue: 18.3,
        users: 8.7,
      },
      topRoutes: [
        { route: "Paris → Lyon", bookings: 234, revenue: 6786 },
        { route: "Marseille → Nice", bookings: 189, revenue: 4158 },
        { route: "Toulouse → Bordeaux", bookings: 156, revenue: 3900 },
      ],
    }

    return NextResponse.json({ stats })
  } catch (error) {
    console.error("Stats error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des statistiques" }, { status: 500 })
  }
}
