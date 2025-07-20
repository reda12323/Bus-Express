"use client"

import { useState, useEffect, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Bus,
  MapPin,
  Clock,
  Users,
  Wifi,
  Coffee,
  AirVent,
  CreditCard,
  User,
  Mail,
  Phone,
  Calendar,
  ArrowLeft,
  Check,
  AlertCircle,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams, useRouter } from "next/navigation"

interface Seat {
  id: string
  number: number
  isAvailable: boolean
  isSelected: boolean
  type: "standard" | "premium"
  price: number
}

interface PassengerInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
}

interface RouteData {
  id: string
  from: string
  to: string
  date: string
  duration: string
  basePrice: number
  company: string
  amenities: string[]
  departTimes: string[]
  image: string
}

function BookingContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const routeId = searchParams.get("routeId") || ""
  const from = searchParams.get("from") || ""
  const to = searchParams.get("to") || ""
  const date = searchParams.get("date") || ""
  const passengers = Number.parseInt(searchParams.get("passengers") || "1")

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const [selectedTime, setSelectedTime] = useState("")
  const [passengerInfo, setPassengerInfo] = useState<PassengerInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
  })
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [routeData, setRouteData] = useState<RouteData | null>(null)

  useEffect(() => {
    const getRouteData = (id: string): RouteData => {
      const routes: Record<string, RouteData> = {
        RT001: {
          id: "RT001",
          from: from || "Paris",
          to: to || "Lyon",
          date: date || "2024-01-20",
          duration: "4h 30m",
          basePrice: 29,
          company: "BusExpress Premium",
          amenities: ["wifi", "ac", "snacks", "usb"],
          departTimes: ["06:30", "09:15", "12:00", "15:30", "18:45", "21:30"],
          image: "/placeholder.svg?height=200&width=300&text=Bus+Premium",
        },
        RT002: {
          id: "RT002",
          from: from || "Paris",
          to: to || "Lyon",
          date: date || "2024-01-20",
          duration: "4h 45m",
          basePrice: 22,
          company: "BusExpress Eco",
          amenities: ["wifi", "ac", "usb"],
          departTimes: ["07:00", "11:30", "16:00", "20:30"],
          image: "/placeholder.svg?height=200&width=300&text=Bus+Eco",
        },
        RT003: {
          id: "RT003",
          from: from || "Paris",
          to: to || "Lyon",
          date: date || "2024-01-20",
          duration: "4h 15m",
          basePrice: 39,
          company: "BusExpress Luxury",
          amenities: ["wifi", "ac", "snacks", "usb", "toilet"],
          departTimes: ["08:00", "14:00", "19:00"],
          image: "/placeholder.svg?height=200&width=300&text=Bus+Luxury",
        },
      }

      return (
        routes[id] || {
          id: "default",
          from: from || "Paris",
          to: to || "Lyon",
          date: date || "2024-01-20",
          duration: "4h 30m",
          basePrice: 29,
          company: "BusExpress Premium",
          amenities: ["wifi", "ac", "snacks", "usb"],
          departTimes: ["06:30", "09:15", "12:00", "15:30", "18:45", "21:30"],
          image: "/placeholder.svg?height=200&width=300&text=Bus+Premium",
        }
      )
    }

    setRouteData(getRouteData(routeId))
  }, [routeId, from, to, date])

  const [seats, setSeats] = useState<Seat[]>(() => {
    const seatData: Seat[] = []
    for (let i = 1; i <= 45; i++) {
      seatData.push({
        id: `seat-${i}`,
        number: i,
        isAvailable: Math.random() > 0.3,
        isSelected: false,
        type: i <= 10 ? "premium" : "standard",
        price: i <= 10 ? (routeData?.basePrice || 29) + 6 : routeData?.basePrice || 29,
      })
    }
    return seatData
  })

  const handleSeatSelect = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId)
    if (!seat || !seat.isAvailable) return

    if (!seat.isSelected && selectedSeats.length >= passengers) {
      alert(`Vous ne pouvez sélectionner que ${passengers} siège(s)`)
      return
    }

    setSeats((prev) => prev.map((s) => (s.id === seatId ? { ...s, isSelected: !s.isSelected } : s)))
    setSelectedSeats((prev) => (prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]))
  }

  const calculateTotal = () => {
    return selectedSeats.reduce((total, seatId) => {
      const seat = seats.find((s) => s.id === seatId)
      return total + (seat?.price || 0)
    }, 0)
  }

  const handleBooking = async () => {
    setIsLoading(true)

    try {
      const bookingData = {
        routeId,
        selectedSeats,
        selectedTime,
        passengerInfo,
        totalPrice: calculateTotal(),
        searchParams: { from, to, date, passengers },
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      })

      if (response.ok) {
        const result = await response.json()
        router.push(`/booking/confirmation/${result.bookingId}`)
      } else {
        throw new Error("Erreur lors de la réservation")
      }
    } catch (error) {
      console.error("Booking error:", error)
      alert("Erreur lors de la réservation. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return selectedTime !== ""
      case 2:
        return selectedSeats.length === passengers
      case 3:
        return (
          passengerInfo.firstName && passengerInfo.lastName && passengerInfo.email && passengerInfo.phone && acceptTerms
        )
      default:
        return false
    }
  }

  const steps = [
    { number: 1, title: "Horaire", description: "Choisir l'heure" },
    { number: 2, title: "Sièges", description: "Sélectionner vos places" },
    { number: 3, title: "Informations", description: "Vos coordonnées" },
    { number: 4, title: "Paiement", description: "Finaliser" },
  ]

  if (!routeData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des informations de route...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/search" className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600">
            <ArrowLeft className="h-5 w-5" />
            <span>Retour aux résultats</span>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Bus className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">BusExpress</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Route Summary */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div className="w-24 h-16 relative rounded-lg overflow-hidden">
                  <Image
                    src={routeData.image || "/placeholder.svg"}
                    alt={routeData.company}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {routeData.from} → {routeData.to}
                  </h2>
                  <p className="text-gray-600">{routeData.company}</p>
                  <p className="text-sm text-gray-500">{routeData.duration}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-bold text-gray-900">{routeData.date}</p>
                <p className="text-sm text-gray-500">{passengers} passager(s)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Steps */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          currentStep >= step.number
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : "border-gray-300 text-gray-400"
                        }`}
                      >
                        {currentStep > step.number ? <Check className="h-5 w-5" /> : step.number}
                      </div>
                      <div className="ml-3 hidden sm:block">
                        <p
                          className={`text-sm font-medium ${
                            currentStep >= step.number ? "text-emerald-600" : "text-gray-400"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-500">{step.description}</p>
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={`w-12 h-0.5 mx-4 transition-all ${
                            currentStep > step.number ? "bg-emerald-600" : "bg-gray-300"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 1: Time Selection */}
            {currentStep === 1 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                    Choisir votre horaire
                  </CardTitle>
                  <CardDescription>Sélectionnez l'heure de départ qui vous convient</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {routeData.departTimes.map((time) => (
                      <div
                        key={time}
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all hover:shadow-md ${
                          selectedTime === time
                            ? "border-emerald-600 bg-emerald-50"
                            : "border-gray-200 hover:border-emerald-300"
                        }`}
                        onClick={() => setSelectedTime(time)}
                      >
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">{time}</div>
                          <div className="text-sm text-emerald-600">Disponible</div>
                          <div className="text-xs text-gray-500 mt-1">{routeData.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Seat Selection */}
            {currentStep === 2 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-emerald-600" />
                    Sélection des sièges ({selectedSeats.length}/{passengers})
                  </CardTitle>
                  <CardDescription>
                    Cliquez sur les sièges disponibles pour les sélectionner. Vous devez sélectionner {passengers}{" "}
                    siège(s).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Legend */}
                  <div className="flex items-center justify-center space-x-6 mb-8 p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-emerald-500 rounded border-2"></div>
                      <span className="text-sm text-gray-700">Disponible</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-emerald-600 rounded border-2"></div>
                      <span className="text-sm text-gray-700">Sélectionné</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gray-400 rounded border-2"></div>
                      <span className="text-sm text-gray-700">Occupé</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-yellow-500 rounded border-2"></div>
                      <span className="text-sm text-gray-700">Premium (+6€)</span>
                    </div>
                  </div>

                  {/* Bus Layout */}
                  <div className="max-w-md mx-auto">
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-inner">
                      {/* Driver area */}
                      <div className="text-center mb-6 pb-4 border-b border-gray-200">
                        <div className="w-10 h-10 bg-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-600" />
                        </div>
                        <span className="text-xs text-gray-500">Chauffeur</span>
                      </div>

                      {/* Seats */}
                      <div className="space-y-3">
                        {Array.from({ length: Math.ceil(seats.length / 4) }, (_, rowIndex) => (
                          <div key={rowIndex} className="flex justify-between items-center">
                            <div className="flex space-x-2">
                              {seats.slice(rowIndex * 4, rowIndex * 4 + 2).map((seat) => (
                                <button
                                  key={seat.id}
                                  className={`w-10 h-10 rounded-lg border-2 text-xs font-medium transition-all hover:scale-105 ${
                                    !seat.isAvailable
                                      ? "bg-gray-400 border-gray-400 cursor-not-allowed text-white"
                                      : seat.isSelected
                                        ? "bg-emerald-600 border-emerald-600 text-white shadow-lg"
                                        : seat.type === "premium"
                                          ? "bg-yellow-500 border-yellow-500 text-white hover:bg-yellow-600"
                                          : "bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600"
                                  }`}
                                  onClick={() => handleSeatSelect(seat.id)}
                                  disabled={!seat.isAvailable}
                                  title={`Siège ${seat.number} - ${seat.price}€`}
                                >
                                  {seat.number}
                                </button>
                              ))}
                            </div>
                            <div className="w-8"></div> {/* Aisle */}
                            <div className="flex space-x-2">
                              {seats.slice(rowIndex * 4 + 2, rowIndex * 4 + 4).map((seat) => (
                                <button
                                  key={seat.id}
                                  className={`w-10 h-10 rounded-lg border-2 text-xs font-medium transition-all hover:scale-105 ${
                                    !seat.isAvailable
                                      ? "bg-gray-400 border-gray-400 cursor-not-allowed text-white"
                                      : seat.isSelected
                                        ? "bg-emerald-600 border-emerald-600 text-white shadow-lg"
                                        : seat.type === "premium"
                                          ? "bg-yellow-500 border-yellow-500 text-white hover:bg-yellow-600"
                                          : "bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600"
                                  }`}
                                  onClick={() => handleSeatSelect(seat.id)}
                                  disabled={!seat.isAvailable}
                                  title={`Siège ${seat.number} - ${seat.price}€`}
                                >
                                  {seat.number}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {selectedSeats.length > 0 && (
                    <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                      <h4 className="font-medium mb-3 text-emerald-800">Sièges sélectionnés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedSeats.map((seatId) => {
                          const seat = seats.find((s) => s.id === seatId)
                          return (
                            <Badge key={seatId} className="bg-emerald-100 text-emerald-800 border-emerald-300">
                              Siège {seat?.number} - {seat?.price}€{seat?.type === "premium" && " (Premium)"}
                            </Badge>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Step 3: Passenger Information */}
            {currentStep === 3 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2 text-emerald-600" />
                    Informations passager
                  </CardTitle>
                  <CardDescription>Renseignez vos coordonnées pour finaliser la réservation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-gray-700 font-medium">
                        Prénom *
                      </Label>
                      <Input
                        id="firstName"
                        value={passengerInfo.firstName}
                        onChange={(e) =>
                          setPassengerInfo((prev) => ({
                            ...prev,
                            firstName: e.target.value,
                          }))
                        }
                        placeholder="Votre prénom"
                        className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-gray-700 font-medium">
                        Nom *
                      </Label>
                      <Input
                        id="lastName"
                        value={passengerInfo.lastName}
                        onChange={(e) =>
                          setPassengerInfo((prev) => ({
                            ...prev,
                            lastName: e.target.value,
                          }))
                        }
                        placeholder="Votre nom"
                        className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-medium">
                      Email *
                    </Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        className="pl-10 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                        value={passengerInfo.email}
                        onChange={(e) =>
                          setPassengerInfo((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-700 font-medium">
                      Téléphone *
                    </Label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        className="pl-10 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                        value={passengerInfo.phone}
                        onChange={(e) =>
                          setPassengerInfo((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+33 1 23 45 67 89"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="dateOfBirth" className="text-gray-700 font-medium">
                      Date de naissance
                    </Label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        id="dateOfBirth"
                        type="date"
                        className="pl-10 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                        value={passengerInfo.dateOfBirth}
                        onChange={(e) =>
                          setPassengerInfo((prev) => ({
                            ...prev,
                            dateOfBirth: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    />
                    <Label htmlFor="terms" className="text-sm text-gray-700">
                      J'accepte les{" "}
                      <Link href="/terms" className="text-emerald-600 hover:underline">
                        conditions générales
                      </Link>{" "}
                      et la{" "}
                      <Link href="/privacy" className="text-emerald-600 hover:underline">
                        politique de confidentialité
                      </Link>
                    </Label>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Payment */}
            {currentStep === 4 && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-emerald-600" />
                    Paiement sécurisé
                  </CardTitle>
                  <CardDescription>Finalisez votre réservation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-emerald-600 mr-2" />
                      <span className="text-emerald-800 font-medium">Paiement sécurisé SSL</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber" className="text-gray-700 font-medium">
                        Numéro de carte
                      </Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="text-gray-700 font-medium">
                          Date d'expiration
                        </Label>
                        <Input
                          id="expiry"
                          placeholder="MM/AA"
                          maxLength={5}
                          className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="text-gray-700 font-medium">
                          CVV
                        </Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          maxLength={3}
                          className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="cardName" className="text-gray-700 font-medium">
                        Nom sur la carte
                      </Label>
                      <Input
                        id="cardName"
                        placeholder="Nom complet"
                        className="mt-1 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                disabled={currentStep === 1}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Précédent
              </Button>

              {currentStep < 4 ? (
                <Button
                  onClick={() => setCurrentStep((prev) => prev + 1)}
                  disabled={!canProceedToNextStep()}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Suivant
                </Button>
              ) : (
                <Button
                  onClick={handleBooking}
                  disabled={isLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {isLoading ? "Traitement..." : `Payer ${calculateTotal()}€`}
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar - Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-emerald-800">Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Route Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Trajet</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {routeData.from} → {routeData.to}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{routeData.date}</span>
                  </div>
                  {selectedTime && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>Départ: {selectedTime}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Bus className="h-4 w-4" />
                    <span>{routeData.company}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{passengers} passager(s)</span>
                  </div>
                </div>

                <Separator />

                {/* Amenities */}
                <div>
                  <span className="font-medium text-sm text-gray-900 mb-3 block">Services inclus</span>
                  <div className="flex flex-wrap gap-2">
                    {routeData.amenities.includes("wifi") && (
                      <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                        <Wifi className="h-3 w-3 mr-1" />
                        WiFi
                      </Badge>
                    )}
                    {routeData.amenities.includes("ac") && (
                      <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                        <AirVent className="h-3 w-3 mr-1" />
                        Climatisation
                      </Badge>
                    )}
                    {routeData.amenities.includes("snacks") && (
                      <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                        <Coffee className="h-3 w-3 mr-1" />
                        Collations
                      </Badge>
                    )}
                    {routeData.amenities.includes("usb") && (
                      <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                        <Zap className="h-3 w-3 mr-1" />
                        USB
                      </Badge>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Selected Seats */}
                {selectedSeats.length > 0 && (
                  <>
                    <div>
                      <span className="font-medium text-sm text-gray-900 mb-3 block">Sièges sélectionnés</span>
                      <div className="space-y-2">
                        {selectedSeats.map((seatId) => {
                          const seat = seats.find((s) => s.id === seatId)
                          return (
                            <div key={seatId} className="flex justify-between text-sm">
                              <span className="text-gray-700">
                                Siège {seat?.number} {seat?.type === "premium" && "(Premium)"}
                              </span>
                              <span className="font-medium text-gray-900">{seat?.price}€</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                    <Separator />
                  </>
                )}

                {/* Total */}
                <div className="space-y-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-emerald-600">{calculateTotal()}€</span>
                  </div>
                  <p className="text-xs text-gray-500">Prix TTC, frais de service inclus</p>
                </div>

                {/* Security Notice */}
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-4 w-4 text-emerald-600 mt-0.5" />
                    <div className="text-xs text-emerald-800">
                      <p className="font-medium">Réservation sécurisée</p>
                      <p>Vos données sont protégées par cryptage SSL</p>
                    </div>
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

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement de la réservation...</p>
          </div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  )
}
