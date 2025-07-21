"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Bus, Search, Filter, Clock, Users, Wifi, Zap, Coffee, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SchedulesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedRoute, setSelectedRoute] = useState("")

  const schedules = [
    {
      id: "SCH001",
      route: "Paris → Lyon",
      departure: "08:00",
      arrival: "12:30",
      duration: "4h 30min",
      price: 45,
      availableSeats: 12,
      totalSeats: 50,
      busType: "Premium",
      amenities: ["wifi", "power", "coffee"],
      date: "2024-01-20",
    },
    {
      id: "SCH002",
      route: "Lyon → Paris",
      departure: "14:00",
      arrival: "18:30",
      duration: "4h 30min",
      price: 45,
      availableSeats: 8,
      totalSeats: 50,
      busType: "Premium",
      amenities: ["wifi", "power", "coffee"],
      date: "2024-01-20",
    },
    {
      id: "SCH003",
      route: "Marseille → Nice",
      departure: "09:15",
      arrival: "11:45",
      duration: "2h 30min",
      price: 25,
      availableSeats: 20,
      totalSeats: 45,
      busType: "Standard",
      amenities: ["wifi", "power"],
      date: "2024-01-20",
    },
    {
      id: "SCH004",
      route: "Nice → Marseille",
      departure: "16:30",
      arrival: "19:00",
      duration: "2h 30min",
      price: 25,
      availableSeats: 15,
      totalSeats: 45,
      busType: "Standard",
      amenities: ["wifi", "power"],
      date: "2024-01-20",
    },
    {
      id: "SCH005",
      route: "Toulouse → Bordeaux",
      departure: "10:00",
      arrival: "12:30",
      duration: "2h 30min",
      price: 30,
      availableSeats: 25,
      totalSeats: 40,
      busType: "Comfort",
      amenities: ["wifi", "power"],
      date: "2024-01-21",
    },
    {
      id: "SCH006",
      route: "Bordeaux → Toulouse",
      departure: "15:45",
      arrival: "18:15",
      duration: "2h 30min",
      price: 30,
      availableSeats: 18,
      totalSeats: 40,
      busType: "Comfort",
      amenities: ["wifi", "power"],
      date: "2024-01-21",
    },
    {
      id: "SCH007",
      route: "Lille → Bruxelles",
      departure: "07:30",
      arrival: "09:00",
      duration: "1h 30min",
      price: 18,
      availableSeats: 30,
      totalSeats: 35,
      busType: "Standard",
      amenities: ["wifi"],
      date: "2024-01-22",
    },
    {
      id: "SCH008",
      route: "Bruxelles → Lille",
      departure: "18:00",
      arrival: "19:30",
      duration: "1h 30min",
      price: 18,
      availableSeats: 22,
      totalSeats: 35,
      busType: "Standard",
      amenities: ["wifi"],
      date: "2024-01-22",
    },
  ]

  const routes = [...new Set(schedules.map((schedule) => schedule.route))]
  const dates = [...new Set(schedules.map((schedule) => schedule.date))]

  const filteredSchedules = useMemo(() => {
    return schedules.filter((schedule) => {
      const matchesSearch =
        searchTerm === "" ||
        schedule.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
        schedule.departure.includes(searchTerm) ||
        schedule.arrival.includes(searchTerm)

      const matchesDate = selectedDate === "" || schedule.date === selectedDate
      const matchesRoute = selectedRoute === "" || schedule.route === selectedRoute

      return matchesSearch && matchesDate && matchesRoute
    })
  }, [schedules, searchTerm, selectedDate, selectedRoute])

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "wifi":
        return <Wifi className="h-4 w-4" />
      case "power":
        return <Zap className="h-4 w-4" />
      case "coffee":
        return <Coffee className="h-4 w-4" />
      default:
        return null
    }
  }

  const getBusTypeColor = (type: string) => {
    switch (type) {
      case "Premium":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "Comfort":
        return "bg-blue-100 text-blue-800 border-blue-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100
    if (percentage > 50) return "text-emerald-600"
    if (percentage > 20) return "text-yellow-600"
    return "text-red-600"
  }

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
            <Link href="/routes" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Routes
            </Link>
            <Link href="/schedules" className="text-emerald-600 font-medium">
              Horaires
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-emerald-600 transition-colors">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
                Connexion
              </Button>
            </Link>
            <Link href="/search">
              <Button className="bg-emerald-600 hover:bg-emerald-700">Réserver</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Horaires des bus</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Consultez tous nos horaires de départ et d'arrivée. Réservez votre place en quelques clics.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-emerald-800 flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Rechercher un horaire
            </CardTitle>
            <CardDescription>Filtrez les horaires selon vos critères</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Recherche générale</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Route, heure..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="route">Route</Label>
                <select
                  id="route"
                  title="Sélectionner une route"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={selectedRoute}
                  onChange={(e) => setSelectedRoute(e.target.value)}
                >
                  <option value="">Toutes les routes</option>
                  {routes.map((route) => (
                    <option key={route} value={route}>
                      {route}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <select
                  id="date"
                  title="Sélectionner une date"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                >
                  <option value="">Toutes les dates</option>
                  {dates.map((date) => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString("fr-FR")}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  onClick={() => {
                    // The filtering is already reactive, this button could trigger additional actions
                    console.log("Recherche effectuée")
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filtrer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-gray-900">{filteredSchedules.length}</span> horaire(s) trouvé(s)
            {searchTerm && (
              <span>
                {" "}
                pour "<span className="font-medium">{searchTerm}</span>"
              </span>
            )}
            {selectedRoute && (
              <span>
                {" "}
                sur la route <span className="font-medium">{selectedRoute}</span>
              </span>
            )}
            {selectedDate && (
              <span>
                {" "}
                le <span className="font-medium">{new Date(selectedDate).toLocaleDateString("fr-FR")}</span>
              </span>
            )}
          </p>
        </div>

        {/* Schedules List */}
        <div className="space-y-4">
          {filteredSchedules.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <Bus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun horaire trouvé</h3>
                <p className="text-gray-600 mb-6">
                  Essayez de modifier vos critères de recherche ou consultez nos autres dates disponibles.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedDate("")
                    setSelectedRoute("")
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Réinitialiser les filtres
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredSchedules.map((schedule) => (
              <Card key={schedule.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Route and Times */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <Badge className={getBusTypeColor(schedule.busType)}>{schedule.busType}</Badge>
                        <span className="text-sm text-gray-500">
                          {new Date(schedule.date).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{schedule.route}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {schedule.departure}
                        </div>
                        <ArrowRight className="h-4 w-4" />
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {schedule.arrival}
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">Durée: {schedule.duration}</p>
                    </div>

                    {/* Amenities */}
                    <div className="lg:col-span-2">
                      <p className="text-sm text-gray-600 mb-2">Équipements</p>
                      <div className="flex space-x-2">
                        {schedule.amenities.map((amenity, index) => (
                          <div
                            key={index}
                            className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"
                            title={amenity}
                          >
                            {getAmenityIcon(amenity)}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="lg:col-span-2">
                      <p className="text-sm text-gray-600 mb-1">Places disponibles</p>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span
                          className={`font-semibold ${getAvailabilityColor(schedule.availableSeats, schedule.totalSeats)}`}
                        >
                          {schedule.availableSeats}/{schedule.totalSeats}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-emerald-600 h-2 rounded-full"
                          style={{
                            width: `${(schedule.availableSeats / schedule.totalSeats) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Price and Book */}
                    <div className="lg:col-span-4 text-right">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">À partir de</p>
                        <p className="text-3xl font-bold text-gray-900">{schedule.price}€</p>
                        <p className="text-sm text-gray-500">par personne</p>
                      </div>
                      <Link href={`/booking?schedule=${schedule.id}`}>
                        <Button
                          className="w-full bg-emerald-600 hover:bg-emerald-700"
                          disabled={schedule.availableSeats === 0}
                        >
                          {schedule.availableSeats === 0 ? "Complet" : "Réserver"}
                          {schedule.availableSeats > 0 && <ArrowRight className="ml-2 h-4 w-4" />}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Call to Action */}
        {filteredSchedules.length > 0 && (
          <div className="mt-12 text-center">
            <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Vous ne trouvez pas votre horaire ?</h2>
                <p className="text-gray-600 mb-6">
                  Contactez-nous pour connaître tous nos horaires ou pour des demandes spéciales.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Nous contacter</Button>
                  </Link>
                  <Link href="/routes">
                    <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
                      Voir toutes les routes
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
