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

    console.log('[v0] Sending to FormSubmit with data:', { name, email, phone, subject })
    
    const response = await fetch('https://formsubmit.co/info@gatecityprimarycarecenter.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    })

    console.log('[v0] FormSubmit response status:', response.status)
    const responseText = await response.text()
    console.log('[v0] FormSubmit response:', responseText)

    if (!response.ok) {
      throw new Error(`FormSubmit failed with status ${response.status}`)
    }

    return Response.json({ success: true, message: 'Message sent successfully' })
  } catch (error) {
    console.error('[v0] Email error:', error)
    return Response.json({ error: 'Failed to send message', details: String(error) }, { status: 500 })
  }
}
