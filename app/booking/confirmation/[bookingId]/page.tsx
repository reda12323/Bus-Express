"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Download, Mail, Calendar, MapPin, Clock, Users, Bus, Printer, Share2, Phone } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function BookingConfirmationPage() {
  const params = useParams()
  const bookingId = params.bookingId as string
  const [booking, setBooking] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await fetch(`/api/bookings?bookingId=${bookingId}`)
        if (response.ok) {
          const data = await response.json()
          setBooking(data.booking)
        }
      } catch (error) {
        console.error("Error fetching booking:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBooking()
  }, [bookingId])

  const handleDownloadTicket = () => {
    alert("Téléchargement du billet en cours...")
  }

  const handlePrintTicket = () => {
    window.print()
  }

  const handleShareBooking = () => {
    if (navigator.share) {
      navigator.share({
        title: "Ma réservation BusExpress",
        text: `Réservation confirmée: ${booking?.from} → ${booking?.to}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Lien copié dans le presse-papiers!")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre réservation...</p>
        </div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md border-0 shadow-lg">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-bold mb-2 text-gray-900">Réservation introuvable</h2>
            <p className="text-gray-600 mb-6">Nous n'avons pas pu trouver votre réservation.</p>
            <Link href="/">
              <Button className="bg-emerald-600 hover:bg-emerald-700">Retour à l'accueil</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Bus className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">BusExpress</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="text-3xl font-bold text-emerald-800 mb-2">Réservation confirmée !</h1>
                  <p className="text-emerald-700 text-lg">
                    Votre billet a été réservé avec succès. Un email de confirmation a été envoyé à{" "}
                    {booking.passengerInfo?.email}
                  </p>
                  <p className="text-sm text-emerald-600 mt-2 font-mono">
                    Numéro de réservation: <span className="font-bold">{bookingId}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Ticket Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Journey Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-emerald-800">
                    <Bus className="h-5 w-5 mr-2" />
                    Détails du voyage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Départ</span>
                      </div>
                      <p className="font-semibold text-lg text-gray-900">{booking.from}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Arrivée</span>
                      </div>
                      <p className="font-semibold text-lg text-gray-900">{booking.to}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Date</span>
                      </div>
                      <p className="font-semibold text-gray-900">{booking.date}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Heure</span>
                      </div>
                      <p className="font-semibold text-gray-900">{booking.time}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Sièges</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {booking.seats?.map((seat: string, index: number) => (
                          <Badge key={index} className="bg-emerald-100 text-emerald-800 border-emerald-300">
                            {seat.replace("seat-", "")}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Passenger Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-emerald-800">Informations passager</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600">Nom complet</p>
                      <p className="font-semibold text-gray-900">
                        {booking.passengerInfo?.firstName} {booking.passengerInfo?.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-900">{booking.passengerInfo?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Téléphone</p>
                      <p className="font-semibold text-gray-900">{booking.passengerInfo?.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Statut</p>
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Confirmé</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Important Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-emerald-800">Informations importantes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Arrivée à la gare</h4>
                    <p className="text-sm text-blue-800">
                      Présentez-vous 15 minutes avant le départ avec une pièce d'identité valide.
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-900 mb-2">Bagages</h4>
                    <p className="text-sm text-yellow-800">1 bagage en soute (20kg max) et 1 bagage à main inclus.</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <h4 className="font-medium text-emerald-900 mb-2">Modification/Annulation</h4>
                    <p className="text-sm text-emerald-800">
                      Gratuite jusqu'à 2h avant le départ depuis votre espace client.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-emerald-800">Actions</CardTitle>
                  <CardDescription>Gérez votre réservation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={handleDownloadTicket}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger le billet
                  </Button>

                  <Button
                    onClick={handlePrintTicket}
                    variant="outline"
                    className="w-full border-gray-300 bg-transparent"
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Imprimer
                  </Button>

                  <Button
                    onClick={handleShareBooking}
                    variant="outline"
                    className="w-full border-gray-300 bg-transparent"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Partager
                  </Button>

                  <Separator />

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-900">Besoin d'aide ?</p>
                    <Link href="/support">
                      <Button variant="ghost" className="w-full justify-start p-0 text-gray-600 hover:text-emerald-600">
                        <Mail className="h-4 w-4 mr-2" />
                        Contacter le support
                      </Button>
                    </Link>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>+33 1 23 45 67 89</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">Total payé</p>
                    <p className="text-3xl font-bold text-emerald-600">{booking.totalPrice}€</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
