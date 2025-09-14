"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MessageCircle, MapPin, Github, Linkedin, Send } from "lucide-react"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open("mailto:pabassdiame76@gmail.com", "_self")
  }

  const handlePhoneClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open("tel:+221785052217", "_self")
  }

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open("https://wa.me/221765936790", "_blank", "noopener,noreferrer")
  }

  const handleLocationClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open("https://maps.google.com/?q=Dakar,Senegal", "_blank", "noopener,noreferrer")
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        email: formData.get("email") as string,
        subject: formData.get("subject") as string,
        message: formData.get("message") as string,
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitMessage("Message envoyé avec succès! Je vous répondrai bientôt.")
        e.currentTarget.reset()
      } else {
        const result = await response.json()
        setSubmitMessage(result.error || "Erreur lors de l'envoi du message")
      }
    } catch (error) {
      setSubmitMessage("Erreur lors de l'envoi du message")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Contact</h1>
            <p className="text-xl text-muted-foreground text-pretty">Discutons de vos projets et collaborations</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-6">Informations de contact</h2>

                <div className="space-y-6">
                  <button
                    onClick={handlePhoneClick}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-accent transition-colors w-full text-left"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Téléphone</h3>
                      <p className="text-muted-foreground">+221 78-505-22-17</p>
                    </div>
                  </button>

                  <button
                    onClick={handleWhatsAppClick}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-accent transition-colors w-full text-left"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">WhatsApp</h3>
                      <p className="text-muted-foreground">+221 76-593-67-90</p>
                    </div>
                  </button>

                  <button
                    onClick={handleEmailClick}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-accent transition-colors w-full text-left"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">pabassdiame76@gmail.com</p>
                    </div>
                  </button>

                  <button
                    onClick={handleLocationClick}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-accent transition-colors w-full text-left"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Localisation</h3>
                      <p className="text-muted-foreground">Dakar, Sénégal</p>
                    </div>
                  </button>
                </div>
              </Card>

              {/* Social Links */}
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-6">Réseaux sociaux</h2>

                <div className="space-y-4">
                  <Link
                    href="https://github.com/bachirdev-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
                  >
                    <Github className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">GitHub</h3>
                      <p className="text-sm text-muted-foreground">Voir mes projets</p>
                    </div>
                  </Link>

                  <Link
                    href="https://www.linkedin.com/in/mamadou-bassirou-diame-85b623336/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
                  >
                    <Linkedin className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">LinkedIn</h3>
                      <p className="text-sm text-muted-foreground">Réseau professionnel</p>
                    </div>
                  </Link>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Envoyez-moi un message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input id="firstName" name="firstName" placeholder="Votre prénom" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input id="lastName" name="lastName" placeholder="Votre nom" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="votre.email@exemple.com" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Sujet</Label>
                  <Input id="subject" name="subject" placeholder="Sujet de votre message" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Décrivez votre projet ou votre demande..."
                    rows={6}
                    required
                  />
                </div>

                {submitMessage && (
                  <div
                    className={`p-4 rounded-lg ${
                      submitMessage.includes("succès")
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  <Send className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                </Button>
              </form>
            </Card>
          </div>

          {/* Availability Notice */}
          <Card className="p-8 mt-12 text-center bg-primary/5">
            <h2 className="text-2xl font-bold mb-4">Disponibilité</h2>
            <p className="text-muted-foreground text-pretty">
              Je suis actuellement à la recherche d'opportunités de stage ou d'emploi dans le domaine du développement
              web et mobile. N'hésitez pas à me contacter pour discuter de vos besoins ou pour toute collaboration.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
