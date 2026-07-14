import Mailgun from 'mailgun.js'
import FormData from 'form-data'

const mailgun = new Mailgun(FormData)
const client = mailgun.client({ username: 'api', key: process.env.MAILGUN_API_KEY || '' })

export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json()

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!process.env.MAILGUN_API_KEY || !process.env.MAILGUN_DOMAIN) {
      console.error('[v0] Mailgun credentials not configured')
      return Response.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    // Send email to practice
    await client.messages.create(process.env.MAILGUN_DOMAIN, {
      from: `Gate City Primary Care Center <noreply@${process.env.MAILGUN_DOMAIN}>`,
      to: 'info@gatecityprimarycarecenter.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })

    // Send confirmation email to user
    await client.messages.create(process.env.MAILGUN_DOMAIN, {
      from: `Gate City Primary Care Center <noreply@${process.env.MAILGUN_DOMAIN}>`,
      to: email,
      subject: 'We received your message - Gate City Primary Care Center',
      html: `
        <h2>Thank you for contacting Gate City Primary Care Center</h2>
        <p>Dear ${name},</p>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <p>Best regards,<br>Gate City Primary Care Center Team</p>
      `,
    })

    return Response.json(
      { success: true, message: 'Thank you for your message. We will contact you soon.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Error processing contact form:', error)
    return Response.json(
      { error: 'Failed to process your message' },
      { status: 500 }
    )
  }
}
