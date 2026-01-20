import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { sendEmail } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { professionalSlug, contactType, name, email, message } = body

    if (!professionalSlug || !name || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Find the professional by slug
    const profile = await prisma.profile.findFirst({
      where: { referralSlug: professionalSlug },
      include: {
        user: {
          select: { email: true }
        }
      }
    })

    if (!profile || !profile.user?.email) {
      return NextResponse.json(
        { error: "Professional not found" },
        { status: 404 }
      )
    }

    // Send email to the professional
    const isClient = contactType === "client"
    const subject = isClient 
      ? `New Client Inquiry from ${name}` 
      : `Partnership Request from ${name}`

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, ${isClient ? '#3b82f6' : '#667eea'} 0%, ${isClient ? '#1d4ed8' : '#764ba2'} 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; border-top: none; }
            .info-box { background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 15px 0; }
            .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${isClient ? '🤝 New Client Inquiry' : '🔗 Partnership Request'}</h1>
            </div>
            <div class="content">
              <p>Hi ${profile.firstName},</p>
              <p>You have received a ${isClient ? 'client inquiry' : 'partnership request'} through your Spotlight Circles profile.</p>
              
              <div class="info-box">
                <h3>Contact Information:</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Type:</strong> ${isClient ? 'Potential Client' : 'Professional Partner'}</p>
                ${message ? `<p><strong>Message:</strong></p><p>${message}</p>` : ''}
              </div>
              
              <p>You can respond directly to this email to connect with ${name}.</p>
              
              <p>Best regards,<br>The Spotlight Circles Team</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} Spotlight Circles. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `

    await sendEmail({
      to: profile.user.email,
      subject,
      html,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending contact email:", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    )
  }
}
