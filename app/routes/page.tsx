"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Bus, Clock, Star, Users, Wifi, Coffee, AirVent, Search, ArrowRight, Calendar, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function RoutesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const routes = [
    {
      id: "RT001",
      from: "Paris",
      to: "Lyon",
      duration: "4h 30m",
      price: 29,
      originalPrice: 35,
      rating: 4.8,
      reviewCount: 1247,
      seats: 45,
      frequency: "6 départs/jour",
      popular: true,
      category: "longue-distance",
      amenities: ["wifi", "ac", "snacks", "usb"],
      departTimes: ["06:30", "09:15", "12:00", "15:30", "18:45", "21:30"],
      distance: "462 km",
      company: "BusExpress Premium",
      image: "/paris.webp?height=200&width=300",
    },
    {
      id: "RT002",
      from: "Marseille",
      to: "Nice",
      duration: "2h 45m",
      price: 22,
      originalPrice: 28,
      rating: 4.9,
      reviewCount: 892,
      seats: 52,
      frequency: "8 départs/jour",
      popular: true,
      category: "regionale",
      amenities: ["wifi", "ac", "usb"],
      departTimes: ["07:00", "09:30", "11:45", "14:15", "16:30", "18:45", "20:15", "22:00"],
      distance: "204 km",
      company: "BusExpress Côte d'Azur",
      image: "/Marseille.webp?height=200&width=300",
    },
    {
      id: "RT003",
      from: "Toulouse",
      to: "Bordeaux",
      duration: "3h 15m",
      price: 25,
      originalPrice: 30,
      rating: 4.7,
      reviewCount: 634,
      seats: 48,
      frequency: "5 départs/jour",
      popular: false,
      category: "regionale",
      amenities: ["wifi", "ac", "snacks"],
      departTimes: ["08:00", "11:30", "14:45", "17:30", "20:15"],
      distance: "253 km",
      company: "BusExpress Sud-Ouest",
      image: "/Toulouse.webp?height=200&width=300",
    },
    {
      id: "RT004",
      from: "Lille",
      to: "Bruxelles",
      duration: "1h 30m",
      price: 18,
      originalPrice: 25,
      rating: 4.6,
      reviewCount: 456,
      seats: 40,
      frequency: "10 départs/jour",
      popular: true,
      category: "internationale",
      amenities: ["wifi", "ac", "usb"],
      departTimes: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "23:30"],
      distance: "114 km",
      company: "BusExpress International",
      image: "/Lille.webp?height=200&width=300",
    },
    {
      id: "RT005",
      from: "Strasbourg",
      to: "Frankfurt",
      duration: "3h 00m",
      price: 35,
      originalPrice: 42,
      rating: 4.5,
      reviewCount: 289,
      seats: 44,
      frequency: "4 départs/jour",
      popular: false,
      category: "internationale",
      amenities: ["wifi", "ac", "snacks", "usb", "toilet"],
      departTimes: ["07:30", "12:00", "16:30", "20:00"],
      distance: "220 km",
      company: "BusExpress Europe",
      image: "/placeholder.svg?height=200&width=300&text=Strasbourg-Frankfurt",
    },
    {
      id: "RT006",
      from: "Nantes",
      to: "Rennes",
      duration: "1h 45m",
      price: 15,
      originalPrice: 20,
      rating: 4.4,
      reviewCount: 178,
      seats: 38,
      frequency: "7 départs/jour",
      popular: false,
      category: "regionale",
      amenities: ["wifi", "ac"],
      departTimes: ["07:00", "09:30", "12:00", "14:30", "17:00", "19:30", "21:00"],
      distance: "109 km",
      company: "BusExpress Bretagne",
      image: "/placeholder.svg?height=200&width=300&text=Nantes-Rennes",
    },
  ]

  const categories = [
    { id: "all", name: "Toutes les routes", count: routes.length },
    {
      id: "longue-distance",
      name: "Longue distance",
      count: routes.filter((r) => r.category === "longue-distance").length,
    },
    { id: "regionale", name: "Régionale", count: routes.filter((r) => r.category === "regionale").length },
    {
      id: "internationale",
      name: "Internationale",
      count: routes.filter((r) => r.category === "internationale").length,
    },
  ]

  const filteredRoutes = routes.filter((route) => {
    const matchesSearch =
      route.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || route.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Bus className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">BusExpress</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Accueil
            </Link>
            <Link href="/routes" className="text-emerald-600 font-medium">
              Routes
            </Link>
            <Link href="/schedules" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Horaires
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-emerald-600 transition-colors">
              À propos
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-600 hover:text-emerald-600">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-emerald-600 hover:bg-emerald-700">S'inscrire</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Toutes nos routes</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez toutes nos destinations à travers l'Europe. Plus de 200 routes disponibles pour vos voyages.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Rechercher une destination..."
                      className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="md:w-64">
                  <label htmlFor="category-select" className="block mb-2 text-sm font-medium text-gray-700">
                    Catégorie de route
                  </label>
                  <select
                    id="category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full h-12 px-3 border border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {filteredRoutes.length} route{filteredRoutes.length > 1 ? "s" : ""} trouvée
            {filteredRoutes.length > 1 ? "s" : ""}
          </h2>
          {searchTerm && <p className="text-gray-600">Résultats pour "{searchTerm}"</p>}
        </div>

        {/* Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRoutes.map((route) => (
            <Card
              key={route.id}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={route.image || "/placeholder.svg"}
                  alt={`${route.from} to ${route.to}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {route.popular && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-emerald-500 text-white">Populaire</Badge>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="flex items-center space-x-1">
                      {route.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">{route.originalPrice}€</span>
                      )}
                      <div className="text-2xl font-bold text-emerald-600">{route.price}€</div>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {route.from} → {route.to}
                  </h3>
                  <p className="text-gray-600 text-sm">{route.company}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {route.duration}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    {route.rating} ({route.reviewCount})
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {route.seats} places
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {route.frequency}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {route.amenities.includes("wifi") && (
                    <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                      <Wifi className="h-3 w-3 mr-1" />
                      WiFi
                    </Badge>
                  )}
                  {route.amenities.includes("ac") && (
                    <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                      <AirVent className="h-3 w-3 mr-1" />
                      AC
                    </Badge>
                  )}
                  {route.amenities.includes("snacks") && (
                    <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                      <Coffee className="h-3 w-3 mr-1" />
                      Snacks
                    </Badge>
                  )}
                  {route.amenities.includes("usb") && (
                    <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                      <Zap className="h-3 w-3 mr-1" />
                      USB
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Prochains départs</p>
                    <div className="flex gap-1">
                      {route.departTimes.slice(0, 2).map((time, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {time}
                        </Badge>
                      ))}
                      {route.departTimes.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{route.departTimes.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Link href={`/schedules?route=${route.id}`}>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                      Voir horaires
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRoutes.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Aucune route trouvée</h3>
              <p className="text-gray-600 mb-6">Aucune route ne correspond à vos critères de recherche.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                }}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Réinitialiser les filtres
              </Button>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Prêt à voyager ?</h2>
              <p className="text-xl text-gray-600 mb-6">
                Réservez votre billet dès maintenant et profitez de nos meilleurs tarifs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/">
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8">
                    Réserver maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/schedules">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-emerald-600 text-emerald-600 bg-transparent px-8"
                  >
                    Voir tous les horaires
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
