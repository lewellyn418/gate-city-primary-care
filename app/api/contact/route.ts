export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Log the contact form submission
    console.log('[v0] Contact form submission received:', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      timestamp: new Date().toISOString(),
    })

    // In a real app, you would send this to an email service or database
    // For now, we just return success to the user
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
