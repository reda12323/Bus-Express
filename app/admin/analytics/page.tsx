"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bus,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  Star,
  BarChart3,
  PieChart,
  Activity,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  const analyticsData = {
    overview: {
      totalRevenue: 125680,
      revenueGrowth: 18.3,
      totalBookings: 2847,
      bookingsGrowth: 12.5,
      averageTicketPrice: 44.15,
      priceGrowth: 5.2,
      customerSatisfaction: 4.7,
      satisfactionGrowth: 2.1,
    },
    monthlyData: [
      { month: "Jan", revenue: 8500, bookings: 195 },
      { month: "Fév", revenue: 9200, bookings: 210 },
      { month: "Mar", revenue: 10800, bookings: 245 },
      { month: "Avr", revenue: 11500, bookings: 260 },
      { month: "Mai", revenue: 12200, bookings: 275 },
      { month: "Juin", revenue: 13800, bookings: 315 },
    ],
    topRoutes: [
      { route: "Paris → Lyon", bookings: 456, revenue: 13224, growth: 15.2 },
      { route: "Marseille → Nice", bookings: 389, revenue: 8558, growth: 8.7 },
      { route: "Toulouse → Bordeaux", bookings: 312, revenue: 7800, growth: -2.1 },
      { route: "Lille → Bruxelles", bookings: 298, revenue: 5364, growth: 22.4 },
      { route: "Strasbourg → Frankfurt", bookings: 187, revenue: 6545, growth: 5.8 },
    ],
    customerSegments: [
      { segment: "Voyageurs réguliers", percentage: 35, count: 1247 },
      { segment: "Voyageurs occasionnels", percentage: 45, count: 1603 },
      { segment: "Nouveaux clients", percentage: 20, count: 712 },
    ],
    busUtilization: [
      { busId: "BUS001", utilization: 92, routes: 3, revenue: 15600 },
      { busId: "BUS002", utilization: 88, routes: 2, revenue: 12400 },
      { busId: "BUS003", utilization: 95, routes: 4, revenue: 18200 },
      { busId: "BUS004", utilization: 76, routes: 2, revenue: 9800 },
      { busId: "BUS005", utilization: 84, routes: 3, revenue: 13500 },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/admin/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Bus className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-800">BusExpress</span>
                <span className="text-sm text-gray-500 ml-2">Analytics</span>
              </div>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
              <option value="1y">1 an</option>
            </select>
            <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Exporter
            </Button>
          </div>
        </div>
      </header>

      {/* Admin Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            <Link
              href="/admin/dashboard"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/fleet"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Flotte
            </Link>
            <Link
              href="/admin/routes"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Routes
            </Link>
            <Link
              href="/admin/users"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Utilisateurs
            </Link>
            <Link href="/admin/analytics" className="py-4 text-emerald-600 font-medium border-b-2 border-emerald-600">
              Analytics
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Rapports</h1>
          <p className="text-gray-600">Analysez les performances de votre entreprise en détail</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Chiffre d'affaires</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analyticsData.overview.totalRevenue.toLocaleString()}€
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">
                      +{analyticsData.overview.revenueGrowth}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Réservations</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analyticsData.overview.totalBookings.toLocaleString()}
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">
                      +{analyticsData.overview.bookingsGrowth}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Prix moyen du billet</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {analyticsData.overview.averageTicketPrice.toFixed(2)}€
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">+{analyticsData.overview.priceGrowth}%</span>
                    <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Satisfaction client</p>
                  <p className="text-3xl font-bold text-gray-900">{analyticsData.overview.customerSatisfaction}/5</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">
                      +{analyticsData.overview.satisfactionGrowth}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-emerald-800">Évolution du chiffre d'affaires</CardTitle>
              <CardDescription>Revenus mensuels sur les 6 derniers mois</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="font-medium text-gray-900">{data.month}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{data.revenue.toLocaleString()}€</div>
                      <div className="text-sm text-gray-500">{data.bookings} réservations</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Routes */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-emerald-800">Routes les plus performantes</CardTitle>
              <CardDescription>Classement par revenus générés</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.topRoutes.map((route, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-emerald-600">{index + 1}</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{route.route}</div>
                        <div className="text-sm text-gray-500">{route.bookings} réservations</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{route.revenue.toLocaleString()}€</div>
                      <div className="flex items-center">
                        {route.growth > 0 ? (
                          <TrendingUp className="h-3 w-3 text-emerald-600 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                        )}
                        <span className={`text-xs ${route.growth > 0 ? "text-emerald-600" : "text-red-600"}`}>
                          {route.growth > 0 ? "+" : ""}
                          {route.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer Segments */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-emerald-800">Segments de clientèle</CardTitle>
              <CardDescription>Répartition des clients par type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.customerSegments.map((segment, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{segment.segment}</span>
                      <span className="text-sm text-gray-600">{segment.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${segment.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-gray-500">{segment.count.toLocaleString()} clients</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bus Utilization */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-emerald-800">Utilisation de la flotte</CardTitle>
              <CardDescription>Taux d'utilisation par véhicule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.busUtilization.map((bus, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bus className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{bus.busId}</div>
                        <div className="text-sm text-gray-500">{bus.routes} routes assignées</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{bus.utilization}%</div>
                      <div className="text-sm text-gray-500">{bus.revenue.toLocaleString()}€</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Actions rapides</h2>
                <p className="text-gray-600">Accédez rapidement aux rapports détaillés</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button variant="outline" className="w-full h-12 border-emerald-600 text-emerald-600 bg-transparent">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Rapport mensuel
                </Button>
                <Button variant="outline" className="w-full h-12 border-emerald-600 text-emerald-600 bg-transparent">
                  <PieChart className="h-4 w-4 mr-2" />
                  Analyse des routes
                </Button>
                <Button variant="outline" className="w-full h-12 border-emerald-600 text-emerald-600 bg-transparent">
                  <Users className="h-4 w-4 mr-2" />
                  Rapport clients
                </Button>
                <Button variant="outline" className="w-full h-12 border-emerald-600 text-emerald-600 bg-transparent">
                  <Activity className="h-4 w-4 mr-2" />
                  Performance flotte
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
