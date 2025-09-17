import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { AIService, AIGenerationRequest } from '@/lib/ai'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { prompt, type, context } = body as AIGenerationRequest

    if (!prompt || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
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

    // Generate content based on type
    let result
    switch (type) {
      case 'text':
        result = await AIService.generateText({ prompt, type, context })
        break
      case 'image':
        result = await AIService.generateImage({ prompt, type, context })
        break
      case 'deck':
        result = await AIService.generateDeck({ prompt, type, context })
        break
      case 'enhance':
        result = await AIService.enhanceContent({ prompt, type, context })
        break
      default:
        return NextResponse.json({ error: 'Invalid generation type' }, { status: 400 })
    }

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
        type: type.toUpperCase(),
        prompt: prompt,
        status: 'COMPLETED',
        result: result.content,
        tokensUsed: result.usage?.totalTokens || 0,
        cost: calculateCost(result.usage?.totalTokens || 0, type),
      }
    })

    return NextResponse.json({
      success: true,
      content: result.content,
      usage: result.usage
    })

  } catch (error) {
    console.error('AI generation error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

function calculateCost(tokens: number, type: string): number {
  // Rough cost calculation (adjust based on actual OpenAI pricing)
  const costPerToken = {
    'text': 0.00003, // GPT-4 input
    'image': 0.04,   // DALL-E 3
    'deck': 0.00006, // GPT-4 output
    'enhance': 0.00003
  }
  
  return tokens * (costPerToken[type as keyof typeof costPerToken] || 0.00003)
}
