export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Send to FormSubmit - Free service that doesn't require API keys
    const formData = new URLSearchParams()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('phone', phone || 'Not provided')
    formData.append('subject', subject)
    formData.append('message', message)
    formData.append('_captcha', 'false')

    const response = await fetch('https://formsubmit.co/info@gatecityprimarycarecenter.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Failed to send message')
    }

    return Response.json({ success: true, message: 'Message sent successfully' })
  } catch (error) {
    console.error('Email error:', error)
    return Response.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
