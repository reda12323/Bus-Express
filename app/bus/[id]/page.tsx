"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Bus,
  Clock,
  Star,
  Users,
  Wifi,
  Coffee,
  AirVent,
  ArrowRight,
  Calendar,
  Zap,
  MapPin,
  Shield,
  AlertTriangle,
  CheckCircle,
  Fuel,
  Route,
  User,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"

interface BusDetails {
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
  busNumber: string
  driver: string
  model: string
  year: number
  fuelLevel: number
  lastMaintenance: string
  nextMaintenance: string
  features: string[]
  safetyRating: number
  description: string
}

export default function BusDetailsPage() {
  const params = useParams()
  const [busDetails, setBusDetails] = useState<BusDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBusDetails = async () => {
      setIsLoading(true)
      try {
        // Simulate API call with mock data
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockBusDetails: Record<string, BusDetails> = {
          "1": {
            id: "1",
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
            company: "BusGo Premium",
            image: "/placeholder.svg?height=400&width=600&text=Bus+Premium+Paris-Lyon",
            busNumber: "BG-001",
            driver: "Jean Dupont",
            model: "Mercedes Tourismo",
            year: 2022,
            fuelLevel: 85,
            lastMaintenance: "2024-01-15",
            nextMaintenance: "2024-02-15",
            features: ["Sièges inclinables", "Éclairage LED", "Prises individuelles", "Espace bagages"],
            safetyRating: 5,
            description:
              "Bus premium avec tout le confort nécessaire pour votre voyage Paris-Lyon. Équipé des dernières technologies et d'un service de qualité supérieure.",
          },
          "2": {
            id: "2",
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
            company: "BusGo Express",
            image: "/placeholder.svg?height=400&width=600&text=Bus+Express+Marseille-Nice",
            busNumber: "BG-002",
            driver: "Marie Martin",
            model: "Volvo 9700",
            year: 2021,
            fuelLevel: 92,
            lastMaintenance: "2024-01-20",
            nextMaintenance: "2024-02-20",
            features: ["Vue panoramique", "Climatisation individuelle", "WiFi haut débit"],
            safetyRating: 5,
            description: "Liaison express entre Marseille et Nice avec des départs fréquents et un service de qualité.",
          },
        }

        const details = mockBusDetails[params.id as string]
        if (!details) {
          setError("Ce bus n'existe pas ou n'est plus disponible.")
        } else {
          setBusDetails(details)
        }
      } catch (err) {
        setError("Erreur lors du chargement des détails du bus.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchBusDetails()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des détails du bus...</p>
        </div>
      </div>
    )
  }

  if (error || !busDetails) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Bus className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">BusExpress</span>
            </Link>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16">
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-lg">
              {error || "Ce voyage n'existe pas. Veuillez vérifier l'URL ou choisir un autre itinéraire."}
            </AlertDescription>
          </Alert>

          <div className="text-center mt-8">
            <Link href="/routes">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Voir toutes les routes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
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
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Accueil
            </Link>
            <Link href="/routes" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Routes
            </Link>
            <Link href="/schedules" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Horaires
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-emerald-600">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/routes" className="hover:text-emerald-600">
              Routes
            </Link>
            <span>/</span>
            <span className="text-gray-900">
              {busDetails.from} → {busDetails.to}
            </span>
          </div>
        </nav>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Bus Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative h-64 md:h-80">
                <Image
                  src={busDetails.image || "/placeholder.svg"}
                  alt={`${busDetails.company} - ${busDetails.from} to ${busDetails.to}`}
                  fill
                  className="object-cover"
                />
                {busDetails.popular && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-emerald-500 text-white">Route Populaire</Badge>
                  </div>
                )}
                <div className="absolute bottom-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="flex items-center space-x-2">
                      {busDetails.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">{busDetails.originalPrice}€</span>
                      )}
                      <div className="text-3xl font-bold text-emerald-600">{busDetails.price}€</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Route Info */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {busDetails.from} → {busDetails.to}
                    </h1>
                    <p className="text-lg text-gray-600">{busDetails.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-2">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="font-bold">{busDetails.rating}</span>
                      <span className="text-gray-500">({busDetails.reviewCount} avis)</span>
                    </div>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      {busDetails.category}
                    </Badge>
                  </div>
                </div>

                <p className="text-gray-700 mb-6">{busDetails.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    <div>
                      <div className="font-medium">{busDetails.duration}</div>
                      <div className="text-sm">Durée</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Route className="h-5 w-5 mr-2" />
                    <div>
                      <div className="font-medium">{busDetails.distance}</div>
                      <div className="text-sm">Distance</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-5 w-5 mr-2" />
                    <div>
                      <div className="font-medium">{busDetails.seats} places</div>
                      <div className="text-sm">Capacité</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-2" />
                    <div>
                      <div className="font-medium">{busDetails.frequency}</div>
                      <div className="text-sm">Fréquence</div>
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-3">Services inclus</h3>
                  <div className="flex flex-wrap gap-2">
                    {busDetails.amenities.includes("wifi") && (
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        <Wifi className="h-3 w-3 mr-1" />
                        WiFi gratuit
                      </Badge>
                    )}
                    {busDetails.amenities.includes("ac") && (
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        <AirVent className="h-3 w-3 mr-1" />
                        Climatisation
                      </Badge>
                    )}
                    {busDetails.amenities.includes("snacks") && (
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        <Coffee className="h-3 w-3 mr-1" />
                        Collations
                      </Badge>
                    )}
                    {busDetails.amenities.includes("usb") && (
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        <Zap className="h-3 w-3 mr-1" />
                        Prises USB
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Caractéristiques du véhicule</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {busDetails.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-600">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bus Technical Info */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Informations techniques</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Numéro de bus</span>
                      <span className="font-medium">{busDetails.busNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Modèle</span>
                      <span className="font-medium">{busDetails.model}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Année</span>
                      <span className="font-medium">{busDetails.year}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Chauffeur</span>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span className="font-medium">{busDetails.driver}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Niveau carburant</span>
                      <div className="flex items-center">
                        <Fuel className="h-4 w-4 mr-2 text-emerald-500" />
                        <span className="font-medium">{busDetails.fuelLevel}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Note sécurité</span>
                      <div className="flex items-center">
                        <Shield className="h-4 w-4 mr-1 text-emerald-500" />
                        <span className="font-medium">{busDetails.safetyRating}/5</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Dernière maintenance</span>
                      <span className="font-medium">
                        {new Date(busDetails.lastMaintenance).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Prochaine maintenance</span>
                      <span className="font-medium">
                        {new Date(busDetails.nextMaintenance).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="border-0 shadow-lg sticky top-4">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">{busDetails.price}€</div>
                  <p className="text-gray-600">par personne</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Départ</span>
                    </div>
                    <span className="font-medium">{busDetails.from}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Arrivée</span>
                    </div>
                    <span className="font-medium">{busDetails.to}</span>
                  </div>
                </div>

                <Link
                  href={`/booking?routeId=${busDetails.id}&from=${encodeURIComponent(busDetails.from)}&to=${encodeURIComponent(busDetails.to)}`}
                >
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-lg">
                    Réserver maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <p className="text-xs text-gray-500 text-center mt-3">
                  Réservation gratuite • Annulation jusqu'à 24h avant
                </p>
              </CardContent>
            </Card>

            {/* Schedule Card */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Horaires aujourd'hui</h3>
                <div className="space-y-2">
                  {busDetails.departTimes.map((time, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="font-medium">{time}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {Math.floor(Math.random() * 20) + 10} places
                      </Badge>
                    </div>
                  ))}
                </div>
                <Link href={`/schedules?route=${busDetails.id}`} className="block mt-4">
                  <Button variant="outline" className="w-full bg-transparent">
                    Voir tous les horaires
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Safety Info */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-5 w-5 text-emerald-500 mr-2" />
                  <h3 className="font-bold text-lg">Sécurité</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                    <span>Chauffeur certifié</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                    <span>Véhicule contrôlé</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                    <span>Assurance incluse</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                    <span>Suivi GPS en temps réel</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
