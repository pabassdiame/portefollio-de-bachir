"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Calendar, Users } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Réseau social JOTAAY",
    description:
      "Application web pédagogique permettant aux utilisateurs de se connecter, d'interagir et de partager du contenu. Développée en HTML, CSS, JavaScript, PHP et MySQL, avec une interface de connexion sécurisée et une gestion des utilisateurs.",
    technologies: ["HTML", "TailwindCSS", "JavaScript", "Vite", "PHP", "MySQL"],
    duration: "2 semaines",
    year: "2025",
    liveUrl: "https://projet-javascript.vercel.app/login.html",
    githubUrl: "https://github.com/bachirdev-cmd",
    features: [
      "Système d'authentification sécurisé",
      "Fonctionnalités d'interaction sociale complètes",
      "Interface utilisateur moderne et responsive",
      "Gestion des utilisateurs et des publications",
    ],
  },
  {
    title: "Clone de WhatsApp",
    description:
      "Application de messagerie en temps réel avec une interface inspirée de WhatsApp. Développée en JavaScript Vanilla, TailwindCSS et Vite, avec JSON Server pour simuler le backend.",
    technologies: ["JavaScript", "TailwindCSS", "Vite", "JSON Server"],
    duration: "2 semaines",
    year: "2025",
    liveUrl: "https://whatsapp-original.vercel.app/",
    githubUrl: "https://github.com/bachirdev-cmd",
    features: [
      "Interface moderne inspirée de WhatsApp",
      "Fonctionnalités de chat en temps réel",
      "Design responsive et intuitif",
      "Simulation de backend avec JSON Server",
    ],
  },
  {
    title: "Application de gestion des apprenants",
    description:
      "Application développée en PHP natif pour le traitement des données, avec HTML et CSS pour l'interface utilisateur. Le projet permet l'enregistrement, la mise à jour et le suivi des informations des étudiants.",
    technologies: ["PHP", "HTML", "CSS", "MySQL"],
    duration: "4 semaines",
    year: "2025",
    liveUrl: "#",
    githubUrl: "https://github.com/bachirdev-cmd",
    features: [
      "Gestion complète des apprenants",
      "Interface d'administration intuitive",
      "Système de suivi des performances",
      "Rapports et statistiques détaillés",
    ],
  },
  {
    title: "Système d'authentification citoyenne",
    description:
      "Application développée avec PHP vanilla et TailwindCSS utilisant une API d'authentification citoyenne. L'utilisateur n'a besoin que de son numéro de carte d'identité pour s'authentifier automatiquement.",
    technologies: ["PHP", "TailwindCSS", "API REST"],
    duration: "3 semaines",
    year: "2025",
    liveUrl: "https://projet-max-it.onrender.com/",
    githubUrl: "https://github.com/bachirdev-cmd/projet_appwoyofal",
    features: [
      "Authentification automatique par carte d'identité",
      "Intégration API gouvernementale",
      "Interface sécurisée et moderne",
      "Validation des données citoyennes",
    ],
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Mes Projets</h1>
            <p className="text-xl text-muted-foreground text-pretty">Découvrez mes réalisations et projets phares</p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="p-8 animate-slide-in-up hover:shadow-lg transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Project Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Durée: {project.duration}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Fonctionnalités clés :</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Technologies utilisées :</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {project.liveUrl !== "#" && (
                    <Button asChild size="sm" className="flex-1">
                      <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Voir le projet
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code source
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <Card className="p-8 mt-12 text-center bg-primary/5 animate-slide-in-up" style={{ animationDelay: "0.8s" }}>
            <h2 className="text-2xl font-bold mb-4">Intéressé par mon travail ?</h2>
            <p className="text-muted-foreground mb-6 text-pretty">
              N'hésitez pas à me contacter pour discuter de vos projets ou pour toute collaboration.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Me contacter</Link>
            </Button>
          </Card>
        </div>
      </main>
    </div>
  )
}
