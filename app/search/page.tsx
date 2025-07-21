"use client"

import { useState, useEffect, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Bus, Clock, Star, Users, Wifi, Coffee, AirVent, Search, ArrowRight, Calendar, Zap, Filter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

interface Route {
  id: string
  from: string
  to: string
  duration: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  seats: number
  frequency: string
  popular: boolean
  category: string
  amenities: string[]
  departTimes: string[]
  distance: string
  company: string
  image: string
}

function SearchContent() {
  const searchParams = useSearchParams()
  const [routes, setRoutes] = useState<Route[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [sortBy, setSortBy] = useState("price")

  const from = searchParams.get("from") || ""
  const to = searchParams.get("to") || ""
  const date = searchParams.get("date") || ""
  const passengers = searchParams.get("passengers") || "1"

  useEffect(() => {
    const fetchRoutes = async () => {
      setIsLoading(true)
      try {
        const mockRoutes: Route[] = [
          {
            id: "RT001",
            from: from || "Paris",
            to: to || "Lyon",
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
            from: from || "Paris",
            to: to || "Lyon",
            duration: "4h 45m",
            price: 22,
            originalPrice: 28,
            rating: 4.6,
            reviewCount: 892,
            seats: 52,
            frequency: "4 départs/jour",
            popular: false,
            category: "economique",
            amenities: ["wifi", "ac", "usb"],
            departTimes: ["07:00", "11:30", "16:00", "20:30"],
            distance: "462 km",
            company: "BusExpress Eco",
            image: "/placeholder.svg?height=200&width=300&text=Bus+Eco",
          },
          {
            id: "RT003",
            from: from || "Paris",
            to: to || "Lyon",
            duration: "4h 15m",
            price: 39,
            originalPrice: 45,
            rating: 4.9,
            reviewCount: 634,
            seats: 32,
            frequency: "3 départs/jour",
            popular: true,
            category: "premium",
            amenities: ["wifi", "ac", "snacks", "usb", "toilet"],
            departTimes: ["08:00", "14:00", "19:00"],
            distance: "462 km",
            company: "BusExpress Luxury",
            image: "/placeholder.svg?height=200&width=300&text=Bus+Luxury",
          },
        ]

        setRoutes(mockRoutes)
      } catch (error) {
        console.error("Error fetching routes:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRoutes()
  }, [from, to, date, passengers])

  const sortedRoutes = [...routes].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return a.price - b.price
      case "duration":
        return Number.parseInt(a.duration) - Number.parseInt(b.duration)
      case "rating":
        return b.rating - a.rating
      default:
        return 0
    }
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Recherche des routes disponibles...</p>
        </div>
      </div>
    )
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
          <Button variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent">
            Modifier la recherche
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Summary */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Départ</p>
                  <p className="font-bold text-lg text-gray-900">{from || "Paris"}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-0.5 bg-gray-300"></div>
                  <Bus className="h-5 w-5 text-emerald-600" />
                  <div className="w-8 h-0.5 bg-gray-300"></div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Arrivée</p>
                  <p className="font-bold text-lg text-gray-900">{to || "Lyon"}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-bold text-gray-900">{date || "Aujourd'hui"}</p>
                <p className="text-sm text-gray-500">{passengers} passager(s)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filtres
                </h3>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="sortBy" className="text-sm font-medium text-gray-700 mb-3 block">Trier par</Label>
                    <select
                      id="sortBy"
                      aria-label="Trier par"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                    >
                      <option value="price">Prix croissant</option>
                      <option value="duration">Durée</option>
                      <option value="rating">Note</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-3 block">Prix maximum</Label>
                    <Input type="range" min="15" max="50" className="w-full" />
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>15€</span>
                      <span>50€</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-3 block">Services</Label>
                    <div className="space-y-2">
                      {[
                        { id: "wifi", label: "WiFi gratuit", icon: Wifi },
                        { id: "ac", label: "Climatisation", icon: AirVent },
                        { id: "snacks", label: "Collations", icon: Coffee },
                        { id: "usb", label: "Prises USB", icon: Zap },
                      ].map((service) => (
                        <label key={service.id} className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <service.icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{service.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {routes.length} route{routes.length > 1 ? "s" : ""} trouvée{routes.length > 1 ? "s" : ""}
              </h2>
              <p className="text-gray-600">
                {from && to ? `De ${from} vers ${to}` : "Toutes les destinations disponibles"}
                {date && ` • ${date}`}
              </p>
            </div>

            {routes.length === 0 ? (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-12 text-center">
                  <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Aucune route trouvée</h3>
                  <p className="text-gray-600 mb-6">
                    Nous n'avons pas trouvé de routes correspondant à vos critères de recherche.
                  </p>
                  <Link href="/">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Nouvelle recherche</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {sortedRoutes.map((route) => (
                  <Card key={route.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {/* Image */}
                        <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                          <Image
                            src={route.image || "/placeholder.svg"}
                            alt={route.company}
                            fill
                            className="object-cover"
                          />
                          {route.popular && (
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-emerald-500 text-white">Populaire</Badge>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="md:w-2/3 p-6">
                          <div className="flex flex-col md:flex-row justify-between h-full">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                                    {route.from} → {route.to}
                                  </h3>
                                  <p className="text-gray-600">{route.company}</p>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center space-x-2">
                                    {route.originalPrice && (
                                      <span className="text-sm text-gray-400 line-through">{route.originalPrice}€</span>
                                    )}
                                    <div className="text-3xl font-bold text-emerald-600">{route.price}€</div>
                                  </div>
                                  <div className="text-xs text-gray-500">par personne</div>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div className="flex items-center text-sm text-gray-600">
                                  <Clock className="h-4 w-4 mr-2" />
                                  {route.duration}
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                                  {route.rating} ({route.reviewCount})
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                  <Users className="h-4 w-4 mr-2" />
                                  {route.seats} places
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                  <Calendar className="h-4 w-4 mr-2" />
                                  {route.frequency}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2 mb-4">
                                {route.amenities.includes("wifi") && (
                                  <Badge variant="outline" className="text-xs">
                                    <Wifi className="h-3 w-3 mr-1" />
                                    WiFi
                                  </Badge>
                                )}
                                {route.amenities.includes("ac") && (
                                  <Badge variant="outline" className="text-xs">
                                    <AirVent className="h-3 w-3 mr-1" />
                                    Climatisation
                                  </Badge>
                                )}
                                {route.amenities.includes("snacks") && (
                                  <Badge variant="outline" className="text-xs">
                                    <Coffee className="h-3 w-3 mr-1" />
                                    Collations
                                  </Badge>
                                )}
                                {route.amenities.includes("usb") && (
                                  <Badge variant="outline" className="text-xs">
                                    <Zap className="h-3 w-3 mr-1" />
                                    USB
                                  </Badge>
                                )}
                              </div>

                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-sm text-gray-600 mb-1">Horaires disponibles</p>
                                  <div className="flex flex-wrap gap-1">
                                    {route.departTimes.slice(0, 3).map((time, index) => (
                                      <Badge key={index} variant="outline" className="text-xs">
                                        {time}
                                      </Badge>
                                    ))}
                                    {route.departTimes.length > 3 && (
                                      <Badge variant="outline" className="text-xs">
                                        +{route.departTimes.length - 3}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <Link
                                  href={`/booking?routeId=${route.id}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&passengers=${passengers}`}
                                >
                                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                    Réserver
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des résultats...</p>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  )
}
