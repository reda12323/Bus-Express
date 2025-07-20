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
  Users,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Ban,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [users] = useState([
    {
      id: "USR001",
      firstName: "Marie",
      lastName: "Dubois",
      email: "marie.dubois@email.com",
      phone: "+33 1 23 45 67 89",
      status: "active",
      joinDate: "2023-01-15",
      lastLogin: "2024-01-20",
      totalBookings: 12,
      totalSpent: 348,
      averageRating: 4.8,
      location: "Paris, France",
      avatar: "/placeholder.svg?height=40&width=40&text=MD",
    },
    {
      id: "USR002",
      firstName: "Pierre",
      lastName: "Martin",
      email: "pierre.martin@email.com",
      phone: "+33 1 98 76 54 32",
      status: "active",
      joinDate: "2023-03-22",
      lastLogin: "2024-01-19",
      totalBookings: 8,
      totalSpent: 224,
      averageRating: 4.6,
      location: "Lyon, France",
      avatar: "/placeholder.svg?height=40&width=40&text=PM",
    },
    {
      id: "USR003",
      firstName: "Sophie",
      lastName: "Laurent",
      email: "sophie.laurent@email.com",
      phone: "+33 1 11 22 33 44",
      status: "suspended",
      joinDate: "2023-06-10",
      lastLogin: "2024-01-10",
      totalBookings: 3,
      totalSpent: 87,
      averageRating: 3.2,
      location: "Marseille, France",
      avatar: "/placeholder.svg?height=40&width=40&text=SL",
    },
    {
      id: "USR004",
      firstName: "Jean",
      lastName: "Dupont",
      email: "jean.dupont@email.com",
      phone: "+33 1 55 66 77 88",
      status: "active",
      joinDate: "2022-11-05",
      lastLogin: "2024-01-21",
      totalBookings: 25,
      totalSpent: 725,
      averageRating: 4.9,
      location: "Toulouse, France",
      avatar: "/placeholder.svg?height=40&width=40&text=JD",
    },
    {
      id: "USR005",
      firstName: "Claire",
      lastName: "Bernard",
      email: "claire.bernard@email.com",
      phone: "+33 1 99 88 77 66",
      status: "inactive",
      joinDate: "2023-08-18",
      lastLogin: "2023-12-15",
      totalBookings: 2,
      totalSpent: 58,
      averageRating: 4.0,
      location: "Nice, France",
      avatar: "/placeholder.svg?height=40&width=40&text=CB",
    },
  ])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-800 border-emerald-300"
      case "suspended":
        return "bg-red-100 text-red-800 border-red-300"
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Actif"
      case "suspended":
        return "Suspendu"
      case "inactive":
        return "Inactif"
      default:
        return status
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
                <span className="text-sm text-gray-500 ml-2">Gestion des utilisateurs</span>
              </div>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Nouvel utilisateur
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
            <Link href="/admin/users" className="py-4 text-emerald-600 font-medium border-b-2 border-emerald-600">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des utilisateurs</h1>
          <p className="text-gray-600">Gérez tous vos clients et leurs informations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total utilisateurs</p>
                  <p className="text-3xl font-bold text-gray-900">{users.length}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Utilisateurs actifs</p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {users.filter((u) => u.status === "active").length}
                  </p>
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
                  <p className="text-sm text-gray-600 mb-1">Revenus clients</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {users.reduce((sum, user) => sum + user.totalSpent, 0).toLocaleString()}€
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-green-600" />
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
                    {(users.reduce((sum, user) => sum + user.averageRating, 0) / users.length).toFixed(1)}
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
                    placeholder="Rechercher par nom, email ou ID..."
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
                  <option value="active">Actifs</option>
                  <option value="suspended">Suspendus</option>
                  <option value="inactive">Inactifs</option>
                </select>
              </div>
              <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filtres avancés
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={user.avatar || "/placeholder.svg"}
                      alt={`${user.firstName} ${user.lastName}`}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-sm text-gray-600 font-mono">{user.id}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(user.status)}>{getStatusText(user.status)}</Badge>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{user.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Inscrit le {user.joinDate}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{user.totalBookings}</div>
                    <div className="text-xs text-gray-500">Réservations</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{user.totalSpent}€</div>
                    <div className="text-xs text-gray-500">Dépensé</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-lg font-bold text-gray-900">{user.averageRating}</span>
                    </div>
                    <div className="text-xs text-gray-500">Note</div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mb-4">Dernière connexion: {user.lastLogin}</div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-yellow-600 hover:text-yellow-700">
                      <Ban className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-xs text-gray-500">
                    {user.status === "active" && "Actif"}
                    {user.status === "suspended" && "Suspendu"}
                    {user.status === "inactive" && "Inactif"}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Aucun utilisateur trouvé</h3>
              <p className="text-gray-600 mb-6">Aucun utilisateur ne correspond à vos critères de recherche.</p>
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
