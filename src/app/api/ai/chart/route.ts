import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { AIService } from '@/lib/ai'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { prompt } = body

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    // Check user's AI usage limits
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { aiUsageCount: true, aiUsageLimit: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    if (user.aiUsageCount >= user.aiUsageLimit) {
      return NextResponse.json({ 
        error: 'AI usage limit reached',
        code: 'USAGE_LIMIT_EXCEEDED'
      }, { status: 429 })
    }

    // Generate chart data
    const result = await AIService.generateChartData({ 
      prompt, 
      type: 'chart',
      context: { elementType: 'chart' }
    })

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    // Update user's AI usage count
    await prisma.user.update({
      where: { id: session.user.id },
      data: { aiUsageCount: { increment: 1 } }
    })

    // Log AI job
    await prisma.aIJob.create({
      data: {
        userId: session.user.id,
        type: 'CHART',
        prompt: prompt,
        status: 'COMPLETED',
        result: result.content,
        tokensUsed: result.usage?.totalTokens || 0,
        cost: (result.usage?.totalTokens || 0) * 0.00003,
      }
    })

    return NextResponse.json({
      success: true,
      content: result.content,
      usage: result.usage
    })

  } catch (error) {
    console.error('AI chart generation error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
