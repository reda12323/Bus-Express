"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Users,
  MapPin,
  Calendar,
  DollarSign,
  Search,
  Filter,
  Plus,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"

export default function AdminDashboard() {
  const [stats] = useState({
    totalBookings: 1247,
    totalRevenue: 45680,
    activeRoutes: 25,
    totalUsers: 3456,
    monthlyGrowth: {
      bookings: 12.5,
      revenue: 18.3,
      users: 8.7,
      routes: 4.2,
    },
  })

  const [recentBookings] = useState([
    {
      id: "BG2024012001",
      passenger: "Marie Dubois",
      route: "Paris → Lyon",
      date: "2024-01-20",
      amount: 58,
      status: "confirmed",
      seats: 2,
    },
    {
      id: "BG2024012002",
      passenger: "Pierre Martin",
      route: "Marseille → Nice",
      date: "2024-01-21",
      amount: 35,
      status: "confirmed",
      seats: 1,
    },
    {
      id: "BG2024012003",
      passenger: "Sophie Laurent",
      route: "Toulouse → Bordeaux",
      date: "2024-01-22",
      amount: 44,
      status: "pending",
      seats: 2,
    },
    {
      id: "BG2024012004",
      passenger: "Jean Dupont",
      route: "Lille → Bruxelles",
      date: "2024-01-23",
      amount: 18,
      status: "confirmed",
      seats: 1,
    },
    {
      id: "BG2024012005",
      passenger: "Claire Bernard",
      route: "Strasbourg → Frankfurt",
      date: "2024-01-24",
      amount: 70,
      status: "cancelled",
      seats: 2,
    },
  ])

  const [topRoutes] = useState([
    { route: "Paris → Lyon", bookings: 234, revenue: 6786, growth: 15.2 },
    { route: "Marseille → Nice", bookings: 189, revenue: 4158, growth: 8.7 },
    { route: "Toulouse → Bordeaux", bookings: 156, revenue: 3900, growth: -2.1 },
    { route: "Lille → Bruxelles", bookings: 142, revenue: 2556, growth: 22.4 },
    { route: "Strasbourg → Frankfurt", bookings: 98, revenue: 3430, growth: 5.8 },
  ])

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vue d'ensemble</h1>
          <p className="text-gray-600">Bienvenue dans votre espace d'administration BusExpress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Réservations totales</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalBookings.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">+{stats.monthlyGrowth.bookings}%</span>
                    <span className="text-sm text-gray-500 ml-1">ce mois</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Chiffre d'affaires</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()}€</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">+{stats.monthlyGrowth.revenue}%</span>
                    <span className="text-sm text-gray-500 ml-1">ce mois</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Routes actives</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.activeRoutes}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">+{stats.monthlyGrowth.routes}%</span>
                    <span className="text-sm text-gray-500 ml-1">ce mois</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Utilisateurs</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                    <span className="text-sm text-emerald-600 font-medium">+{stats.monthlyGrowth.users}%</span>
                    <span className="text-sm text-gray-500 ml-1">ce mois</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-emerald-800">Réservations récentes</CardTitle>
                    <CardDescription>Dernières réservations effectuées</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input placeholder="Rechercher..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filtrer
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-700">ID Réservation</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Passager</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Route</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Montant</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Statut</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4 font-mono text-sm text-gray-600">{booking.id}</td>
                          <td className="py-3 px-4 font-medium text-gray-900">{booking.passenger}</td>
                          <td className="py-3 px-4 text-gray-700">{booking.route}</td>
                          <td className="py-3 px-4 text-gray-700">{booking.date}</td>
                          <td className="py-3 px-4 font-semibold text-gray-900">{booking.amount}€</td>
                          <td className="py-3 px-4">
                            <Badge
                              className={
                                booking.status === "confirmed"
                                  ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                                  : booking.status === "pending"
                                    ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                                    : "bg-red-100 text-red-800 border-red-300"
                              }
                            >
                              {booking.status === "confirmed"
                                ? "Confirmé"
                                : booking.status === "pending"
                                  ? "En attente"
                                  : "Annulé"}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Routes */}
          <div>
            <Card className="border-0 shadow-lg mb-6">
              <CardHeader>
                <CardTitle className="text-emerald-800">Routes populaires</CardTitle>
                <CardDescription>Top 5 des routes les plus réservées</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topRoutes.map((route, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1">{route.route}</div>
                        <div className="text-sm text-gray-600">
                          {route.bookings} réservations • {route.revenue}€
                        </div>
                      </div>
                      <div className="flex items-center">
                        {route.growth > 0 ? (
                          <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                        )}
                        <span
                          className={`text-sm font-medium ${route.growth > 0 ? "text-emerald-600" : "text-red-600"}`}
                        >
                          {route.growth > 0 ? "+" : ""}
                          {route.growth}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-emerald-800">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter une route
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-emerald-600 text-emerald-600 bg-transparent"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Voir les statistiques
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-emerald-600 text-emerald-600 bg-transparent"
                  >
                    <PieChart className="h-4 w-4 mr-2" />
                    Rapport mensuel
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-emerald-600 text-emerald-600 bg-transparent"
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    Activité en temps réel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Aperçu rapide</h2>
                <p className="text-gray-600">Statistiques importantes de la journée</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">24</div>
                  <div className="text-sm text-gray-600">Réservations aujourd'hui</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">1,240€</div>
                  <div className="text-sm text-gray-600">Revenus du jour</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">18</div>
                  <div className="text-sm text-gray-600">Bus en service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">96%</div>
                  <div className="text-sm text-gray-600">Taux de ponctualité</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
