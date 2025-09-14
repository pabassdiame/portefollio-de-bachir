"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { User, Target, Lightbulb, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">À propos de moi</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Découvrez mon parcours, ma passion et ma vision du développement
            </p>
          </div>

          {/* Profile Section */}
          <Card className="p-8 mb-12 animate-fade-in-scale">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Profil professionnel</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Développeur web fullstack animé par une forte passion pour la création et l'innovation. J'aime
                  comprendre les besoins des utilisateurs et transformer des idées en interfaces simples, efficaces et
                  engageantes.
                </p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Autonome, curieux et attentif aux détails, je progresse continuellement en relevant de nouveaux défis.
              J'accorde une grande importance à la clarté, à l'utilité et à l'impact de ce que je développe.
            </p>

            <div className="bg-primary/5 rounded-lg p-4">
              <p className="font-medium text-primary">
                Mon objectif : construire des expériences web qui ont du sens et qui fonctionnent, tout simplement.
              </p>
            </div>
          </Card>

          {/* Values Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Précision</h3>
              <p className="text-sm text-muted-foreground">
                Attention aux détails et recherche de la perfection dans chaque ligne de code
              </p>
            </Card>

            <Card className="p-6 text-center animate-slide-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Innovation</h3>
              <p className="text-sm text-muted-foreground">
                Toujours à la recherche de nouvelles technologies et méthodes de développement
              </p>
            </Card>

            <Card className="p-6 text-center animate-slide-in-up" style={{ animationDelay: "0.6s" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Passion</h3>
              <p className="text-sm text-muted-foreground">
                Une passion authentique pour le développement et la création d'expériences utilisateur
              </p>
            </Card>
          </div>

          {/* Contact Info */}
          <Card className="p-8 animate-slide-in-up" style={{ animationDelay: "0.8s" }}>
            <h2 className="text-2xl font-bold mb-6">Informations de contact</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Téléphone</h3>
                <p className="text-muted-foreground">+221 78-505-22-17</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">WhatsApp</h3>
                <p className="text-muted-foreground">+221 76-593-67-90</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground">pabassdiame76@gmail.com</p>
              </div>
              {/* <div>
                <h3 className="font-semibold mb-2">Portfolio</h3>
                <p className="text-muted-foreground">https://porte-follio.vercel.app/</p>
              </div> */}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
