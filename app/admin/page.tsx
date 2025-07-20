"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Bus, Users, MapPin, Calendar, DollarSign, Search, Filter, Download } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 1247,
    totalRevenue: 45680,
    activeRoutes: 25,
    totalUsers: 3456,
  })

  const [recentBookings] = useState([
    {
      id: "BG2024012001",
      passenger: "John Doe",
      route: "Paris → Lyon",
      date: "2024-01-20",
      amount: 58,
      status: "confirmed",
    },
    {
      id: "BG2024012002",
      passenger: "Jane Smith",
      route: "Marseille → Nice",
      date: "2024-01-21",
      amount: 35,
      status: "confirmed",
    },
    {
      id: "BG2024012003",
      passenger: "Pierre Martin",
      route: "Toulouse → Bordeaux",
      date: "2024-01-22",
      amount: 44,
      status: "pending",
    },
    {
      id: "BG2024012004",
      passenger: "Marie Dubois",
      route: "Lille → Bruxelles",
      date: "2024-01-23",
      amount: 18,
      status: "confirmed",
    },
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bus className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl">BusGo Admin</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button>Nouveau</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Réservations totales</p>
                  <p className="text-2xl font-bold">{stats.totalBookings.toLocaleString()}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Chiffre d'affaires</p>
                  <p className="text-2xl font-bold">{stats.totalRevenue.toLocaleString()}€</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Routes actives</p>
                  <p className="text-2xl font-bold">{stats.activeRoutes}</p>
                </div>
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Utilisateurs</p>
                  <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Réservations récentes</CardTitle>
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
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">ID Réservation</th>
                    <th className="text-left py-3 px-4">Passager</th>
                    <th className="text-left py-3 px-4">Route</th>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-left py-3 px-4">Montant</th>
                    <th className="text-left py-3 px-4">Statut</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{booking.id}</td>
                      <td className="py-3 px-4">{booking.passenger}</td>
                      <td className="py-3 px-4">{booking.route}</td>
                      <td className="py-3 px-4">{booking.date}</td>
                      <td className="py-3 px-4 font-semibold">{booking.amount}€</td>
                      <td className="py-3 px-4">
                        <Badge
                          className={
                            booking.status === "confirmed"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {booking.status === "confirmed" ? "Confirmé" : "En attente"}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">
                          Voir détails
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
