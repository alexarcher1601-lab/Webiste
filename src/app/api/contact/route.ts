import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Map service values to readable names
const serviceNames: Record<string, string> = {
  'ai-assistants': 'AI Assistants',
  'automation': 'AI Automation',
  'web-development': 'Web Development',
  'social-media': 'Social Media',
  'other': 'Other / Not Sure',
}

// Email notification function
// For production, integrate with Resend, SendGrid, or AWS SES
async function sendEmailNotification(data: {
  name: string
  email: string
  company?: string | null
  service?: string | null
  message?: string | null
}) {
  const recipientEmail = 'alexarcher1601@gmail.com'
  
  // Log the email notification to console
  // In production, replace this with actual email service
  console.log('\n' + '='.repeat(60))
  console.log('📧 DAHenterprise - NEW CONTACT FORM SUBMISSION')
  console.log('='.repeat(60))
  console.log(`📅 Time: ${new Date().toLocaleString()}`)
  console.log(`📧 To: ${recipientEmail}`)
  console.log(`👤 From: ${data.name} <${data.email}>`)
  console.log(`🏢 Company: ${data.company || 'Not provided'}`)
  console.log(`🔧 Service: ${data.service || 'Not specified'}`)
  console.log(`💬 Message: ${data.message || 'No message provided'}`)
  console.log('='.repeat(60) + '\n')
  
  // TODO: For production email sending, use one of these services:
  // 
  // Option 1: Resend (recommended for Next.js)
  // 1. Install: bun add resend
  // 2. Get API key from https://resend.com/api-keys
  // 3. Add to .env: RESEND_API_KEY=re_xxxxx
  // 4. Uncomment and use:
  /*
  import { Resend } from 'resend'
  const resend = new Resend(process.env.RESEND_API_KEY)
  
  await resend.emails.send({
    from: 'DAHenterprise <onboarding@resend.dev>',
    to: recipientEmail,
    subject: `New Inquiry from ${data.name} - DAHenterprise`,
    html: `...email HTML template...`,
    replyTo: data.email,
  })
  */
  
  // Option 2: SendGrid
  // Option 3: AWS SES
  // Option 4: Nodemailer with SMTP
  
  return { success: true, method: 'console', recipient: recipientEmail }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, service, message } = body

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Create contact submission in database
    const submission = await db.contactSubmission.create({
      data: {
        name,
        email,
        company: company || null,
        service: service || null,
        message: message || null,
      },
    })

    // Send email notification
    const emailResult = await sendEmailNotification({
      name,
      email,
      company: company || null,
      service: service ? serviceNames[service] || service : null,
      message: message || null,
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you for your submission! We\'ll be in touch soon.',
      id: submission.id,
      emailSent: emailResult.success,
    })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    
    const submissions = await db.contactSubmission.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    return NextResponse.json({ submissions })
  } catch (error) {
    console.error('Fetch submissions error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    )
  }
}
