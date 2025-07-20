"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DigitalClock } from "@/components/digital-clock"
import {
  CalendarDays,
  MapPin,
  Users,
  Shield,
  Clock,
  Star,
  Bus,
  ArrowRight,
  Play,
  Globe,
  Award,
  Menu,
  X,
  CheckCircle,
  Phone,
  Mail,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchAlert, setSearchAlert] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSearchAlert(null)

    const formData = new FormData(e.currentTarget)
    const from = formData.get("from") as string
    const to = formData.get("to") as string
    const date = formData.get("date") as string
    const passengers = formData.get("passengers") as string

    if (!from || !to) {
      setSearchAlert("Veuillez remplir les villes de départ et d'arrivée.")
      return
    }

    try {
      // Check if route exists
      const response = await fetch(`/api/routes?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`)
      const data = await response.json()

      if (data.routes.length === 0) {
        setSearchAlert(`Désolé, aucune route trouvée entre ${from} et ${to}. Cette liaison n'existe pas actuellement.`)
        return
      }

      // Redirect to search results
      window.location.href = `/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&passengers=${passengers}`
    } catch (error) {
      setSearchAlert("Erreur lors de la recherche. Veuillez réessayer.")
    }
  }

  // Extended popular routes with more destinations
  const popularRoutes = [
    {
      from: "Paris",
      to: "Lyon",
      price: "29€",
      duration: "4h30",
      image: "/paris.webp?height=200&width=400",
      popular: true,
    },
    {
      from: "Marseille",
      to: "Nice",
      price: "22€",
      duration: "2h45",
      image: "/Marseille.webp?height=200&width=400",
      popular: false,
    },
    {
      from: "Toulouse",
      to: "Bordeaux",
      price: "25€",
      duration: "3h15",
      image: "/Toulouse.webp?height=200&width=400",
      popular: false,
    },
    {
      from: "Lille",
      to: "Bruxelles",
      price: "18€",
      duration: "1h30",
      image: "/Lille.webp?height=200&width=400",
      popular: true,
    },
    {
      from: "Paris",
      to: "Bruxelles",
      price: "32€",
      duration: "3h45",
      image: "/placeholder.svg?height=200&width=400&text=Paris-Bruxelles",
      popular: true,
    },
    {
      from: "Lyon",
      to: "Genève",
      price: "28€",
      duration: "2h30",
      image: "/placeholder.svg?height=200&width=400&text=Lyon-Geneve",
      popular: true,
    },
    {
      from: "Montpellier",
      to: "Barcelone",
      price: "45€",
      duration: "4h15",
      image: "/placeholder.svg?height=200&width=400&text=Montpellier-Barcelone",
      popular: true,
    },
    {
      from: "Paris",
      to: "Amsterdam",
      price: "42€",
      duration: "5h00",
      image: "/placeholder.svg?height=200&width=400&text=Paris-Amsterdam",
      popular: true,
    },
    {
      from: "Bordeaux",
      to: "Madrid",
      price: "55€",
      duration: "6h30",
      image: "/placeholder.svg?height=200&width=400&text=Bordeaux-Madrid",
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Bus className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">BusExpress</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-emerald-600 font-medium">
              Accueil
            </Link>
            <Link href="/routes" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Routes
            </Link>
            <Link href="/schedules" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Horaires
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-600 hover:text-emerald-600">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">S'inscrire</Button>
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link href="/" className="block text-gray-600 hover:text-emerald-600 transition-colors">
                Accueil
              </Link>
              <Link href="/routes" className="block text-gray-600 hover:text-emerald-600 transition-colors">
                Routes
              </Link>
              <Link href="/schedules" className="block text-gray-600 hover:text-emerald-600 transition-colors">
                Horaires
              </Link>
              <Link href="/about" className="block text-gray-600 hover:text-emerald-600 transition-colors">
                À propos
              </Link>
              <Link href="/contact" className="block text-gray-600 hover:text-emerald-600 transition-colors">
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Link href="/login">
                  <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-emerald-600">
                    Connexion
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">S'inscrire</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          {/* Digital Clock */}
          <div className="flex justify-center mb-8">
            <DigitalClock />
          </div>

          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6">
              <CheckCircle className="h-4 w-4 mr-2" />
              Plus de 50,000 voyageurs nous font confiance
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Voyagez en toute
              <span className="text-emerald-600 block">simplicité</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Réservez vos billets de bus en quelques clics. Confort, ponctualité et prix imbattables pour tous vos
              trajets.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/routes">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8">
                  Réserver maintenant
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/schedules">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Voir les horaires
                </Button>
              </Link>
            </div>
          </div>

          {/* Search Form */}
          <Card className="max-w-5xl mx-auto shadow-xl border-0">
            <CardContent className="p-8">
              {searchAlert && (
                <Alert variant="warning" className="mb-6">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{searchAlert}</AlertDescription>
                </Alert>
              )}

              <form className="grid grid-cols-1 md:grid-cols-4 gap-6" onSubmit={handleSearch}>
                <div className="space-y-2">
                  <Label htmlFor="from" className="text-gray-700 font-medium">
                    Ville de départ
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="from"
                      name="from"
                      placeholder="Paris"
                      className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to" className="text-gray-700 font-medium">
                    Ville d'arrivée
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="to"
                      name="to"
                      placeholder="Lyon"
                      className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="text-gray-700 font-medium">
                    Date de départ
                  </Label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passengers" className="text-gray-700 font-medium">
                    Passagers
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="passengers"
                      name="passengers"
                      type="number"
                      min="1"
                      max="9"
                      defaultValue="1"
                      className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="md:col-span-4 flex justify-center mt-4">
                  <Button type="submit" size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 h-12">
                    Rechercher des bus
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "50K+", label: "Voyageurs", icon: Users },
              { number: "200+", label: "Destinations", icon: Globe },
              { number: "99.8%", label: "Satisfaction", icon: Award },
              { number: "24/7", label: "Support", icon: Clock },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                  <stat.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir BusExpress ?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une expérience de voyage exceptionnelle avec des services de qualité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Sécurité garantie",
                description: "Tous nos véhicules sont régulièrement contrôlés et nos chauffeurs certifiés.",
                image: "/placeholder.svg?height=200&width=300&text=Sécurité",
                color: "emerald",
              },
              {
                icon: Clock,
                title: "Ponctualité",
                description: "98% de nos bus arrivent à l'heure. Voyagez l'esprit tranquille.",
                image: "/placeholder.svg?height=200&width=300&text=Ponctualité",
                color: "blue",
              },
              {
                icon: Star,
                title: "Confort premium",
                description: "Sièges inclinables, WiFi gratuit et climatisation dans tous nos bus.",
                image: "/placeholder.svg?height=200&width=300&text=Confort",
                color: "purple",
              },
            ].map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className={`w-12 h-12 bg-${feature.color}-500 rounded-lg flex items-center justify-center`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Routes populaires</h2>
            <p className="text-xl text-gray-600">Découvrez nos destinations les plus demandées</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {popularRoutes.map((route, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden cursor-pointer"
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
                      <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Populaire
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                      <div className="text-2xl font-bold text-emerald-600">{route.price}</div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {route.from} → {route.to}
                    </h3>
                    <div className="flex items-center text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="text-sm">{route.duration}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/schedules?from=${route.from}&to=${route.to}`} className="flex-1">
                      <Button variant="outline" className="w-full bg-transparent">
                        Voir horaires
                      </Button>
                    </Link>
                    <Link href={`/bus/1`}>
                      <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Détails</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/routes">
              <Button size="lg" variant="outline" className="border-emerald-600 text-emerald-600 bg-transparent px-8">
                Voir toutes les routes
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos clients</h2>
            <p className="text-xl text-gray-600">Plus de 50,000 voyageurs satisfaits</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Marie Dubois",
                role: "Voyageuse régulière",
                content: "Service exceptionnel ! Toujours à l'heure et très confortable.",
                rating: 5,
                avatar: "/placeholder.svg?height=60&width=60&text=MD",
              },
              {
                name: "Pierre Martin",
                role: "Homme d'affaires",
                content: "Je recommande vivement. Prix imbattables et service client au top.",
                rating: 5,
                avatar: "/placeholder.svg?height=60&width=60&text=PM",
              },
              {
                name: "Sophie Laurent",
                role: "Étudiante",
                content: "Parfait pour mes trajets université. WiFi gratuit et sièges confortables.",
                rating: 5,
                avatar: "/placeholder.svg?height=60&width=60&text=SL",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-6 italic">"{testimonial.content}"</blockquote>
                  <div className="flex items-center">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-600 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Prêt à partir ?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Réservez votre prochain voyage dès maintenant et profitez de nos tarifs préférentiels.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/routes">
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8">
                Réserver maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/routes">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8 bg-transparent"
              >
                Voir toutes les routes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Bus className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">BusExpress</span>
              </div>
              <p className="text-gray-400 mb-6">
                Votre partenaire de confiance pour tous vos voyages en bus à travers l'Europe.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="text-sm">+33 1 23 45 67 89</span>
                </div>
              </div>
              <div className="flex items-center text-gray-400 mt-2">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">contact@busexpress.fr</span>
              </div>
            </div>

            {[
              {
                title: "Services",
                links: [
                  { name: "Réservation en ligne", href: "/routes" },
                  { name: "Suivi en temps réel", href: "/schedules" },
                  { name: "Assurance voyage", href: "/insurance" },
                  { name: "Bagages", href: "/baggage" },
                ],
              },
              {
                title: "Destinations",
                links: [
                  { name: "France", href: "/routes?country=france" },
                  { name: "Europe", href: "/routes?country=europe" },
                  { name: "Circuits touristiques", href: "/tours" },
                  { name: "Transferts aéroport", href: "/airport" },
                ],
              },
              {
                title: "Support",
                links: [
                  { name: "Centre d'aide", href: "/help" },
                  { name: "Contact", href: "/contact" },
                  { name: "FAQ", href: "/faq" },
                  { name: "Conditions générales", href: "/terms" },
                ],
              },
            ].map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} BusExpress. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
