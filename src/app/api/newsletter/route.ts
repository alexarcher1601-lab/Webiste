import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // Validate email
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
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

    // Check if already subscribed
    const existing = await db.newsletterSubscriber.findUnique({
      where: { email },
    })

    if (existing) {
      if (existing.active) {
        return NextResponse.json({
          success: true,
          message: 'You\'re already subscribed!',
        })
      } else {
        // Reactivate subscription
        await db.newsletterSubscriber.update({
          where: { email },
          data: { active: true },
        })
        return NextResponse.json({
          success: true,
          message: 'Welcome back! Your subscription has been reactivated.',
        })
      }
    }

    // Create new subscriber
    const subscriber = await db.newsletterSubscriber.create({
      data: { email },
    })

    return NextResponse.json({
      success: true,
      message: 'Thanks for subscribing! Check your inbox for a confirmation.',
      id: subscriber.id,
    })
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const subscribers = await db.newsletterSubscriber.findMany({
      where: { active: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        email: true,
        createdAt: true,
      },
    })

    return NextResponse.json({ 
      count: subscribers.length,
      subscribers 
    })
  } catch (error) {
    console.error('Fetch subscribers error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch subscribers' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Soft delete by setting active to false
    await db.newsletterSubscriber.update({
      where: { email },
      data: { active: false },
    })

    return NextResponse.json({
      success: true,
      message: 'You have been unsubscribed.',
    })
  } catch (error) {
    console.error('Unsubscribe error:', error)
    return NextResponse.json(
      { error: 'Failed to unsubscribe' },
      { status: 500 }
    )
  }
}
