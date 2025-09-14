"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Code, Award, Users, Heart, Download, Eye, Mail, Github, Linkedin, ArrowRight } from "lucide-react"

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-night dark:bg-gradient-night light-bg animated-bg">
      <div className="particles">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <Navigation />

      {/* Hero Section */}
      <main className="pt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Profile Image */}
            <div className="relative inline-block mb-8 animate-fade-in-scale">
              <div className="w-48 h-48 mx-auto relative">
                <div className="absolute inset-0 rounded-full bg-gradient-primary animate-glow"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 dark:border-white/20 border-primary/20 backdrop-blur-sm">
                  <Image
                    src="/images/profile.png"
                    alt="Mamadou Bassirou Diame"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Name and Title */}
            <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                MAMADOU BASSIROU DIAME
              </h1>
              <p className="text-xl md:text-2xl text-primary mb-8 font-medium">Développeur Web et Mobile |</p>
            </div>

            {/* Description */}
            <div className="animate-slide-in-up max-w-4xl mx-auto mb-12" style={{ animationDelay: "0.4s" }}>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Technicien supérieur en informatique industrielle et réseaux et apprenant à la Sonatel Académie en développement web et mobile. À
                la recherche d'opportunités de stage ou d'emploi dans le domaine du développement de logiciels pour
                bénéficier de l'expérience pratique et contribuer positivement à une équipe de développement.
              </p>
            </div>

            {/* Action Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                asChild
                size="lg"
                className="bg-gradient-primary hover:opacity-90 transition-opacity text-primary-foreground"
              >
                <Link href="/projects" className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Voir mes projets
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <a href="/cv-mamadou-bassirou-diame.pdf" download className="flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Télécharger CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Me contacter
                </Link>
              </Button>
            </div>

            {/* Stats Cards */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <Card className="bg-card/80 backdrop-blur-sm border-border p-6 text-center hover:bg-card transition-all duration-300 animate-float">
                <div className="flex flex-col items-center">
                  <Code className="w-8 h-8 text-primary mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">8+</div>
                  <div className="text-sm text-muted-foreground">Projets</div>
                </div>
              </Card>

              <Card
                className="bg-card/80 backdrop-blur-sm border-border p-6 text-center hover:bg-card transition-all duration-300 animate-float"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="flex flex-col items-center">
                  <Award className="w-8 h-8 text-primary mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">3+</div>
                  <div className="text-sm text-muted-foreground">Certifications</div>
                </div>
              </Card>

              <Card
                className="bg-card/80 backdrop-blur-sm border-border p-6 text-center hover:bg-card transition-all duration-300 animate-float"
                style={{ animationDelay: "0.4s" }}
              >
                <div className="flex flex-col items-center">
                  <Users className="w-8 h-8 text-primary mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">5+</div>
                  <div className="text-sm text-muted-foreground">Technologies</div>
                </div>
              </Card>

              <Card
                className="bg-card/80 backdrop-blur-sm border-border p-6 text-center hover:bg-card transition-all duration-300 animate-float"
                style={{ animationDelay: "0.6s" }}
              >
                <div className="flex flex-col items-center">
                  <Heart className="w-8 h-8 text-primary mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">100%</div>
                  <div className="text-sm text-muted-foreground">Passion</div>
                </div>
              </Card>
            </div>

            {/* Social Links */}
            <div
              className="flex justify-center items-center space-x-6 mt-16 animate-slide-in-up"
              style={{ animationDelay: "1s" }}
            >
              <Link
                href="https://github.com/bachirdev-cmd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
              >
                <Github className="w-8 h-8" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/mamadou-bassirou-diame-85b623336/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
              >
                <Linkedin className="w-8 h-8" />
              </Link>
              <Link
                href="mailto:pabassdiame76@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
              >
                <Mail className="w-8 h-8" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
