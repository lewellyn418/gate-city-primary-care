export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Send to formspree.io - Free service that doesn't require API keys
    const response = await fetch('https://formspree.io/f/xyzblqvw', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || 'Not provided',
        subject,
        message,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Failed to send message')
    }

    return Response.json({ success: true, message: 'Message sent successfully' })
  } catch (error) {
    console.error('Email error:', error)
    return Response.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
