"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bus, Users, MapPin, Award, Clock, Shield, Heart, Star, Phone, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  const stats = [
    { icon: Bus, label: "Bus en service", value: "150+" },
    { icon: Users, label: "Clients satisfaits", value: "50K+" },
    { icon: MapPin, label: "Destinations", value: "200+" },
    { icon: Award, label: "Années d'expérience", value: "25+" },
  ]

  const values = [
    {
      icon: Shield,
      title: "Sécurité",
      description:
        "Votre sécurité est notre priorité absolue avec des contrôles réguliers et des chauffeurs expérimentés.",
    },
    {
      icon: Clock,
      title: "Ponctualité",
      description: "Nous respectons nos horaires avec un taux de ponctualité de 96% pour tous nos trajets.",
    },
    {
      icon: Heart,
      title: "Confort",
      description: "Des bus modernes et confortables pour voyager dans les meilleures conditions.",
    },
    {
      icon: Star,
      title: "Excellence",
      description: "Un service client de qualité et une expérience de voyage exceptionnelle.",
    },
  ]

  const team = [
    {
      name: "Marie Dubois",
      role: "Directrice Générale",
      image: "/placeholder.svg?height=300&width=300",
      description: "25 ans d'expérience dans le transport",
    },
    {
      name: "Pierre Martin",
      role: "Directeur Opérationnel",
      image: "/placeholder.svg?height=300&width=300",
      description: "Expert en logistique et gestion de flotte",
    },
    {
      name: "Sophie Laurent",
      role: "Responsable Sécurité",
      image: "/placeholder.svg?height=300&width=300",
      description: "Spécialiste en sécurité des transports",
    },
    {
      name: "Jean Dupont",
      role: "Chef Mécanicien",
      image: "/placeholder.svg?height=300&width=300",
      description: "20 ans d'expertise en maintenance",
    },
  ]

  const milestones = [
    { year: "1999", event: "Création de BusExpress avec 5 bus" },
    { year: "2005", event: "Expansion vers 50 destinations" },
    { year: "2010", event: "Lancement du service en ligne" },
    { year: "2015", event: "100ème bus ajouté à la flotte" },
    { year: "2020", event: "Application mobile lancée" },
    { year: "2024", event: "150 bus et 200+ destinations" },
  ]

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
            <Link href="/about" className="text-emerald-600 font-medium">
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

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">À propos de BusExpress</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Depuis 25 ans, nous connectons les villes et les cœurs avec un service de transport fiable, confortable et
            abordable. Découvrez notre histoire et nos valeurs.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Notre Histoire */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
              <p className="text-gray-600 mb-6">
                BusExpress a été fondée en 1999 avec une vision simple : rendre le transport en bus accessible,
                confortable et fiable pour tous. Ce qui a commencé comme une petite entreprise familiale avec seulement
                5 bus s'est transformé en l'un des leaders du transport routier en France.
              </p>
              <p className="text-gray-600 mb-8">
                Aujourd'hui, nous sommes fiers de servir plus de 200 destinations avec une flotte moderne de 150 bus,
                transportant des milliers de passagers chaque jour en toute sécurité.
              </p>
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold">
                      {milestone.year}
                    </Badge>
                    <span className="text-gray-700">{milestone.event}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Histoire BusExpress"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Nos Valeurs */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ces valeurs guident chacune de nos actions et définissent notre engagement envers nos clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Notre Équipe */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Équipe</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Une équipe passionnée et expérimentée dédiée à votre satisfaction et votre sécurité.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={150}
                    height={150}
                    className="rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-emerald-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Nos Engagements */}
        <section className="mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-teal-50">
            <CardContent className="p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Engagements</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Nous nous engageons à respecter les plus hauts standards de qualité et de service.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Respect de l'environnement</h3>
                    <p className="text-gray-600 text-sm">
                      Flotte moderne avec des bus moins polluants et initiatives écologiques.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Accessibilité</h3>
                    <p className="text-gray-600 text-sm">
                      Bus adaptés aux personnes à mobilité réduite et tarifs préférentiels.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Innovation</h3>
                    <p className="text-gray-600 text-sm">
                      Technologies modernes pour améliorer votre expérience de voyage.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Prêt à voyager avec nous ?</h2>
              <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
                Découvrez nos destinations et réservez votre prochain voyage en quelques clics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/search">
                  <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
                    Réserver maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-emerald-600 bg-transparent"
                  >
                    Nous contacter
                    <Phone className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
