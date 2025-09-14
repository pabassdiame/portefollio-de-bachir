import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, subject, message } = await request.json()

    // Validation basique
    if (!firstName || !lastName || !email || !subject || !message) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 })
    }

    // Ici vous pouvez ajouter l'intégration avec un service d'email
    // comme Resend, SendGrid, ou Nodemailer
    console.log("Nouveau message de contact:", {
      firstName,
      lastName,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
    })

    // Pour l'instant, on simule l'envoi réussi
    return NextResponse.json({ message: "Message envoyé avec succès!" }, { status: 200 })
  } catch (error) {
    console.error("Erreur lors de l'envoi du message:", error)
    return NextResponse.json({ error: "Erreur lors de l'envoi du message" }, { status: 500 })
  }
}
