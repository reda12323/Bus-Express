"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Bus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Clock,
  Users,
  Star,
  TrendingUp,
  TrendingDown,
  DollarSign,
} from "lucide-react"
import Link from "next/link"

export default function AdminRoutesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [routes] = useState([
    {
      id: "RT001",
      from: "Paris",
      to: "Lyon",
      distance: "462 km",
      duration: "4h30",
      basePrice: 29,
      status: "active",
      frequency: "6 départs/jour",
      totalBookings: 1247,
      revenue: 36163,
      rating: 4.8,
      reviewCount: 892,
      growth: 15.2,
      buses: ["BUS001", "BUS003"],
      category: "longue-distance",
    },
    {
      id: "RT002",
      from: "Marseille",
      to: "Nice",
      distance: "204 km",
      duration: "2h45",
      basePrice: 22,
      status: "active",
      frequency: "8 départs/jour",
      totalBookings: 934,
      revenue: 20548,
      rating: 4.9,
      reviewCount: 567,
      growth: 8.7,
      buses: ["BUS002", "BUS004"],
      category: "regionale",
    },
    {
      id: "RT003",
      from: "Toulouse",
      to: "Bordeaux",
      distance: "253 km",
      duration: "3h15",
      basePrice: 25,
      status: "active",
      frequency: "5 départs/jour",
      totalBookings: 678,
      revenue: 16950,
      rating: 4.7,
      reviewCount: 423,
      growth: -2.1,
      buses: ["BUS005"],
      category: "regionale",
    },
    {
      id: "RT004",
      from: "Lille",
      to: "Bruxelles",
      distance: "114 km",
      duration: "1h30",
      basePrice: 18,
      status: "active",
      frequency: "10 départs/jour",
      totalBookings: 1456,
      revenue: 26208,
      rating: 4.6,
      reviewCount: 789,
      growth: 22.4,
      buses: ["BUS006", "BUS007"],
      category: "internationale",
    },
    {
      id: "RT005",
      from: "Strasbourg",
      to: "Frankfurt",
      distance: "220 km",
      duration: "3h00",
      basePrice: 35,
      status: "suspended",
      frequency: "4 départs/jour",
      totalBookings: 234,
      revenue: 8190,
      rating: 4.5,
      reviewCount: 156,
      growth: -15.3,
      buses: [],
      category: "internationale",
    },
  ])

  const filteredRoutes = routes.filter((route) => {
    const matchesSearch =
      route.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || route.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-800 border-emerald-300"
      case "suspended":
        return "bg-red-100 text-red-800 border-red-300"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Active"
      case "suspended":
        return "Suspendue"
      case "maintenance":
        return "Maintenance"
      default:
        return status
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "longue-distance":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "regionale":
        return "bg-green-100 text-green-800 border-green-300"
      case "internationale":
        return "bg-purple-100 text-purple-800 border-purple-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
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
                <span className="text-sm text-gray-500 ml-2">Gestion des routes</span>
              </div>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle route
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
            <Link href="/admin/routes" className="py-4 text-emerald-600 font-medium border-b-2 border-emerald-600">
              Routes
            </Link>
            <Link
              href="/admin/users"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Utilisateurs
            </Link>
            <Link
              href="/admin/analytics"
              className="py-4 text-gray-600 hover:text-emerald-600 transition-colors border-b-2 border-transparent hover:border-emerald-600"
            >
              Analytics
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des routes</h1>
          <p className="text-gray-600">Gérez toutes vos lignes de transport et leurs performances</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total routes</p>
                  <p className="text-3xl font-bold text-gray-900">{routes.length}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Routes actives</p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {routes.filter((r) => r.status === "active").length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Revenus totaux</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {routes.reduce((sum, route) => sum + route.revenue, 0).toLocaleString()}€
                  </p>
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
                  <p className="text-sm text-gray-600 mb-1">Note moyenne</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(routes.reduce((sum, route) => sum + route.rating, 0) / routes.length).toFixed(1)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Rechercher par ville ou ID de route..."
                    className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="md:w-48">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full h-12 px-3 border border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="active">Actives</option>
                  <option value="suspended">Suspendues</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filtres avancés
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Routes List */}
        <div className="space-y-6">
          {filteredRoutes.map((route) => (
            <Card key={route.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
                  <div className="flex-1 w-full lg:w-auto mb-4 lg:mb-0">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {route.from} → {route.to}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="font-mono">{route.id}</span>
                          <span>{route.distance}</span>
                          <span>{route.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(route.status)}>{getStatusText(route.status)}</Badge>
                        <Badge className={getCategoryColor(route.category)}>{route.category.replace("-", " ")}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{route.basePrice}€</div>
                        <div className="text-xs text-gray-500">Prix de base</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{route.totalBookings}</div>
                        <div className="text-xs text-gray-500">Réservations</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{route.revenue.toLocaleString()}€</div>
                        <div className="text-xs text-gray-500">Revenus</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-2xl font-bold text-gray-900">{route.rating}</span>
                        </div>
                        <div className="text-xs text-gray-500">({route.reviewCount} avis)</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{route.frequency}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{route.buses.length} bus assignés</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {route.growth > 0 ? (
                            <TrendingUp className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          )}
                          <span className={route.growth > 0 ? "text-emerald-600" : "text-red-600"}>
                            {route.growth > 0 ? "+" : ""}
                            {route.growth}%
                          </span>
                        </div>
                      </div>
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
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRoutes.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Aucune route trouvée</h3>
              <p className="text-gray-600 mb-6">Aucune route ne correspond à vos critères de recherche.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setStatusFilter("all")
                }}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Réinitialiser les filtres
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
