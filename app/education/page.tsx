"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

const educationData = [
  {
    institution: "Sonatel académie (Orange Digital Center)",
    degree: "Formation en développement web et mobile",
    period: "Formation en cours",
    location: "Dakar, Sénégal",
    status: "En cours",
    description:
      "Formation intensive en développement web fullstack et mobile avec focus sur les technologies modernes et les bonnes pratiques de l'industrie.",
  },
  {
    institution: "Centre de formation professionnelle et technique (CFPT) Sénégal/Japon",
    degree: "Brevet de Technicien Supérieur (BTS)",
    period: "2022-2024",
    location: "Dakar, Sénégal",
    status: "Diplômé",
    description:
      "Formation technique approfondie en informatique et développement logiciel avec une approche pratique et professionnelle.",
  },
  {
    institution: "UNIVERSITÉ CHEIKH ANTA DIOP (UCAD)",
    degree: "Licence 1 en Mathématiques, Physiques et Informatique",
    period: "2020-2022",
    location: "Dakar, Sénégal",
    status: "Complété",
    description:
      "Formation universitaire en sciences fondamentales avec spécialisation en informatique et mathématiques appliquées.",
  },
  {
    institution: "Lycée de Keur Massar",
    degree: "Baccalauréat en Sciences Expérimentales",
    period: "2020-2022",
    location: "Keur Massar, Sénégal",
    status: "Diplômé",
    description:
      "Formation secondaire avec spécialisation en sciences expérimentales, développant les bases scientifiques et analytiques.",
  },
]

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Formation</h1>
            <p className="text-xl text-muted-foreground text-pretty">Mon parcours éducatif et académique</p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            {educationData.map((education, index) => (
              <Card
                key={index}
                className="p-8 animate-slide-in-up hover:shadow-lg transition-all duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{education.degree}</h3>
                        <h4 className="text-lg text-primary font-semibold mb-2">{education.institution}</h4>
                      </div>
                      <Badge variant={education.status === "En cours" ? "default" : "secondary"} className="self-start">
                        {education.status}
                      </Badge>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {education.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {education.location}
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{education.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <Card className="p-8 mt-12 bg-primary/5 animate-slide-in-up" style={{ animationDelay: "0.8s" }}>
            <h2 className="text-2xl font-bold mb-4">Formation continue</h2>
            <p className="text-muted-foreground leading-relaxed">
              En plus de ma formation académique, je suis constamment en apprentissage autodidacte pour rester à jour
              avec les dernières technologies et tendances du développement web. Je participe régulièrement à des cours
              en ligne, des webinaires et des projets personnels pour améliorer mes compétences et découvrir de nouveaux
              outils.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
