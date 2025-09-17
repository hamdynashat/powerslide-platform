import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        aiUsageCount: true,
        aiUsageLimit: true,
        aiUsageResetDate: true,
        subscription: true
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Calculate usage percentage
    const usagePercentage = (user.aiUsageCount / user.aiUsageLimit) * 100
    const remainingUsage = user.aiUsageLimit - user.aiUsageCount

    // Get recent AI jobs
    const recentJobs = await prisma.aIJob.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true,
        type: true,
        status: true,
        createdAt: true,
        tokensUsed: true,
        cost: true
      }
    })

    // Calculate total cost for current period
    const totalCost = await prisma.aIJob.aggregate({
      where: {
        userId: session.user.id,
        createdAt: {
          gte: user.aiUsageResetDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
        }
      },
      _sum: { cost: true }
    })

    return NextResponse.json({
      usage: {
        current: user.aiUsageCount,
        limit: user.aiUsageLimit,
        remaining: remainingUsage,
        percentage: Math.round(usagePercentage * 100) / 100
      },
      resetDate: user.aiUsageResetDate,
      subscription: user.subscription,
      totalCost: totalCost._sum.cost || 0,
      recentJobs: recentJobs
    })

  } catch (error) {
    console.error('AI usage fetch error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { action } = body

    if (action === 'reset') {
      // Reset AI usage (admin only or paid users)
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { subscription: true, role: true }
      })

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      // Only allow reset for premium users or admins
      if (user.subscription !== 'premium' && user.role !== 'ADMIN') {
        return NextResponse.json({ 
          error: 'Insufficient permissions' 
        }, { status: 403 })
      }

      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          aiUsageCount: 0,
          aiUsageResetDate: new Date()
        }
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })

  } catch (error) {
    console.error('AI usage update error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
