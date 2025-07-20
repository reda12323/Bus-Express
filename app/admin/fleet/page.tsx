"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import {
  Bus,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Fuel,
  Settings,
  User,
  Calendar,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"

export default function FleetPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const fleet = [
    {
      id: "BUS001",
      plateNumber: "AB-123-CD",
      model: "Mercedes Citaro",
      capacity: 50,
      status: "active",
      fuelLevel: 85,
      mileage: 125000,
      lastMaintenance: "2024-01-15",
      nextMaintenance: "2024-02-15",
      driver: "Pierre Dubois",
      currentRoute: "Paris → Lyon",
      features: ["WiFi", "AC", "USB"],
    },
    {
      id: "BUS002",
      plateNumber: "EF-456-GH",
      model: "Volvo 9700",
      capacity: 45,
      status: "maintenance",
      fuelLevel: 0,
      mileage: 98000,
      lastMaintenance: "2024-01-18",
      nextMaintenance: "2024-01-25",
      driver: "Marie Martin",
      currentRoute: null,
      features: ["WiFi", "AC"],
    },
    {
      id: "BUS003",
      plateNumber: "IJ-789-KL",
      model: "Setra S416",
      capacity: 55,
      status: "active",
      fuelLevel: 92,
      mileage: 87000,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      driver: "Jean Laurent",
      currentRoute: "Marseille → Nice",
      features: ["WiFi", "AC", "USB", "WC"],
    },
    {
      id: "BUS004",
      plateNumber: "MN-012-OP",
      model: "Mercedes Tourismo",
      capacity: 48,
      status: "out_of_service",
      fuelLevel: 15,
      mileage: 156000,
      lastMaintenance: "2024-01-05",
      nextMaintenance: "2024-01-30",
      driver: null,
      currentRoute: null,
      features: ["WiFi", "AC", "USB"],
    },
    {
      id: "BUS005",
      plateNumber: "QR-345-ST",
      model: "Iveco Crossway",
      capacity: 40,
      status: "active",
      fuelLevel: 78,
      mileage: 67000,
      lastMaintenance: "2024-01-12",
      nextMaintenance: "2024-02-12",
      driver: "Sophie Bernard",
      currentRoute: "Toulouse → Bordeaux",
      features: ["WiFi", "AC"],
    },
    {
      id: "BUS006",
      plateNumber: "UV-678-WX",
      model: "MAN Lion's Coach",
      capacity: 52,
      status: "active",
      fuelLevel: 65,
      mileage: 112000,
      lastMaintenance: "2024-01-08",
      nextMaintenance: "2024-02-08",
      driver: "Claire Dupont",
      currentRoute: "Lille → Bruxelles",
      features: ["WiFi", "AC", "USB", "WC"],
    },
  ]

  const filteredFleet = fleet.filter((bus) => {
    const matchesSearch =
      searchTerm === "" ||
      bus.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.driver?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "" || bus.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-800 border-emerald-300"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "out_of_service":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "En service"
      case "maintenance":
        return "Maintenance"
      case "out_of_service":
        return "Hors service"
      default:
        return "Inconnu"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4" />
      case "maintenance":
        return <Settings className="h-4 w-4" />
      case "out_of_service":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getFuelColor = (level: number) => {
    if (level > 50) return "text-emerald-600"
    if (level > 20) return "text-yellow-600"
    return "text-red-600"
  }

  const stats = {
    total: fleet.length,
    active: fleet.filter((bus) => bus.status === "active").length,
    maintenance: fleet.filter((bus) => bus.status === "maintenance").length,
    outOfService: fleet.filter((bus) => bus.status === "out_of_service").length,
  }

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion de la flotte</h1>
            <p className="text-gray-600">Gérez et surveillez tous vos véhicules</p>
          </div>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un bus
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total des bus</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bus className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">En service</p>
                  <p className="text-3xl font-bold text-emerald-600">{stats.active}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">En maintenance</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.maintenance}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Settings className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Hors service</p>
                  <p className="text-3xl font-bold text-red-600">{stats.outOfService}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-emerald-800 flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Rechercher dans la flotte
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Recherche</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Plaque, modèle, chauffeur..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Statut</Label>
                <select
                  id="status"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">Tous les statuts</option>
                  <option value="active">En service</option>
                  <option value="maintenance">En maintenance</option>
                  <option value="out_of_service">Hors service</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtrer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fleet List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredFleet.map((bus) => (
            <Card key={bus.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-gray-900">{bus.plateNumber}</CardTitle>
                    <CardDescription>{bus.model}</CardDescription>
                  </div>
                  <Badge className={getStatusColor(bus.status)}>
                    {getStatusIcon(bus.status)}
                    <span className="ml-1">{getStatusText(bus.status)}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Capacité</p>
                    <p className="font-semibold text-gray-900">{bus.capacity} places</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Kilométrage</p>
                    <p className="font-semibold text-gray-900">{bus.mileage.toLocaleString()} km</p>
                  </div>
                </div>

                {/* Fuel Level */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <Fuel className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">Carburant</span>
                    </div>
                    <span className={`text-sm font-semibold ${getFuelColor(bus.fuelLevel)}`}>{bus.fuelLevel}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        bus.fuelLevel > 50 ? "bg-emerald-600" : bus.fuelLevel > 20 ? "bg-yellow-600" : "bg-red-600"
                      }`}
                      style={{ width: `${bus.fuelLevel}%` }}
                    ></div>
                  </div>
                </div>

                {/* Driver */}
                <div className="flex items-center">
                  <User className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">Chauffeur:</span>
                  <span className="text-sm font-medium text-gray-900 ml-1">{bus.driver || "Non assigné"}</span>
                </div>

                {/* Current Route */}
                {bus.currentRoute && (
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-600">Route actuelle:</span>
                    <span className="text-sm font-medium text-emerald-600 ml-1">{bus.currentRoute}</span>
                  </div>
                )}

                {/* Maintenance */}
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">Prochaine maintenance:</span>
                  <span className="text-sm font-medium text-gray-900 ml-1">
                    {new Date(bus.nextMaintenance).toLocaleDateString("fr-FR")}
                  </span>
                </div>

                {/* Features */}
                <div>
                  <p className="text-sm text-gray-600 mb-2">Équipements</p>
                  <div className="flex flex-wrap gap-1">
                    {bus.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t">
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
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                    Gérer
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFleet.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Bus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun bus trouvé</h3>
              <p className="text-gray-600 mb-6">Aucun véhicule ne correspond à vos critères de recherche.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setStatusFilter("")
                }}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Réinitialiser les filtres
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
