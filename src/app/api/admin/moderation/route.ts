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

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { roles: { include: { role: true } } }
    })

    const isAdmin = user?.roles.some(userRole => 
      userRole.role.name === 'admin' || userRole.role.name === 'super_admin'
    )

    if (!isAdmin) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all'
    const status = searchParams.get('status') || 'all'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const skip = (page - 1) * limit

    // Build where clause for different content types
    let where: any = {}
    
    if (type === 'presentations') {
      where = {
        ...(status !== 'all' && { status }),
        // Add moderation flags
        OR: [
          { isFlagged: true },
          { status: 'pending_review' },
          { status: 'rejected' }
        ]
      }
    } else if (type === 'templates') {
      where = {
        ...(status !== 'all' && { status }),
        OR: [
          { isFlagged: true },
          { status: 'pending_review' },
          { status: 'rejected' }
        ]
      }
    } else if (type === 'users') {
      where = {
        ...(status !== 'all' && { status }),
        OR: [
          { isFlagged: true },
          { status: 'suspended' },
          { status: 'banned' }
        ]
      }
    }

    // Get flagged content based on type
    let content = []
    let totalCount = 0

    if (type === 'presentations' || type === 'all') {
      const [presentations, presentationCount] = await Promise.all([
        prisma.presentation.findMany({
          where: type === 'presentations' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'pending_review' },
              { status: 'rejected' }
            ]
          },
          skip: type === 'presentations' ? skip : 0,
          take: type === 'presentations' ? limit : 10,
          orderBy: { createdAt: 'desc' },
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                email: true,
                image: true
              }
            },
            _count: {
              select: {
                slides: true,
                collaborations: true
              }
            }
          }
        }),
        prisma.presentation.count({
          where: type === 'presentations' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'pending_review' },
              { status: 'rejected' }
            ]
          }
        })
      ])

      content = [...content, ...presentations.map(p => ({ ...p, contentType: 'presentation' }))]
      totalCount += presentationCount
    }

    if (type === 'templates' || type === 'all') {
      const [templates, templateCount] = await Promise.all([
        prisma.template.findMany({
          where: type === 'templates' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'pending_review' },
              { status: 'rejected' }
            ]
          },
          skip: type === 'templates' ? skip : 0,
          take: type === 'templates' ? limit : 10,
          orderBy: { createdAt: 'desc' },
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                email: true,
                image: true
              }
            },
            _count: {
              select: {
                uses: true,
                likes: true
              }
            }
          }
        }),
        prisma.template.count({
          where: type === 'templates' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'pending_review' },
              { status: 'rejected' }
            ]
          }
        })
      ])

      content = [...content, ...templates.map(t => ({ ...t, contentType: 'template' }))]
      totalCount += templateCount
    }

    if (type === 'users' || type === 'all') {
      const [users, userCount] = await Promise.all([
        prisma.user.findMany({
          where: type === 'users' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'suspended' },
              { status: 'banned' }
            ]
          },
          skip: type === 'users' ? skip : 0,
          take: type === 'users' ? limit : 10,
          orderBy: { createdAt: 'desc' },
          include: {
            roles: {
              include: {
                role: true
              }
            },
            _count: {
              select: {
                presentations: true,
                templates: true,
                aIJobs: true
              }
            }
          }
        }),
        prisma.user.count({
          where: type === 'users' ? where : {
            OR: [
              { isFlagged: true },
              { status: 'suspended' },
              { status: 'banned' }
            ]
          }
        })
      ])

      content = [...content, ...users.map(u => ({ ...u, contentType: 'user' }))]
      totalCount += userCount
    }

    // Sort by creation date if showing all types
    if (type === 'all') {
      content.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    return NextResponse.json({
      content,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        hasNext: page * limit < totalCount,
        hasPrev: page > 1
      }
    })

  } catch (error) {
    console.error('Admin moderation fetch error:', error)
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

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { roles: { include: { role: true } } }
    })

    const isAdmin = user?.roles.some(userRole => 
      userRole.role.name === 'admin' || userRole.role.name === 'super_admin'
    )

    if (!isAdmin) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    const { action, contentType, contentId, reason, status } = body

    if (!action || !contentType || !contentId) {
      return NextResponse.json({ 
        error: 'Missing required fields' 
      }, { status: 400 })
    }

    let result

    switch (action) {
      case 'approve':
        if (contentType === 'presentation') {
          result = await prisma.presentation.update({
            where: { id: contentId },
            data: { 
              status: 'published',
              isFlagged: false,
              reviewedAt: new Date(),
              reviewedBy: session.user.id
            }
          })
        } else if (contentType === 'template') {
          result = await prisma.template.update({
            where: { id: contentId },
            data: { 
              status: 'published',
              isFlagged: false,
              reviewedAt: new Date(),
              reviewedBy: session.user.id
            }
          })
        }
        break

      case 'reject':
        if (contentType === 'presentation') {
          result = await prisma.presentation.update({
            where: { id: contentId },
            data: { 
              status: 'rejected',
              isFlagged: false,
              reviewedAt: new Date(),
              reviewedBy: session.user.id,
              rejectionReason: reason
            }
          })
        } else if (contentType === 'template') {
          result = await prisma.template.update({
            where: { id: contentId },
            data: { 
              status: 'rejected',
              isFlagged: false,
              reviewedAt: new Date(),
              reviewedBy: session.user.id,
              rejectionReason: reason
            }
          })
        }
        break

      case 'flag':
        if (contentType === 'presentation') {
          result = await prisma.presentation.update({
            where: { id: contentId },
            data: { 
              isFlagged: true,
              flagReason: reason,
              flaggedAt: new Date(),
              flaggedBy: session.user.id
            }
          })
        } else if (contentType === 'template') {
          result = await prisma.template.update({
            where: { id: contentId },
            data: { 
              isFlagged: true,
              flagReason: reason,
              flaggedAt: new Date(),
              flaggedBy: session.user.id
            }
          })
        } else if (contentType === 'user') {
          result = await prisma.user.update({
            where: { id: contentId },
            data: { 
              isFlagged: true,
              flagReason: reason,
              flaggedAt: new Date(),
              flaggedBy: session.user.id
            }
          })
        }
        break

      case 'suspend':
        if (contentType === 'user') {
          result = await prisma.user.update({
            where: { id: contentId },
            data: { 
              status: 'suspended',
              suspensionReason: reason,
              suspendedAt: new Date(),
              suspendedBy: session.user.id
            }
          })
        }
        break

      case 'ban':
        if (contentType === 'user') {
          result = await prisma.user.update({
            where: { id: contentId },
            data: { 
              status: 'banned',
              banReason: reason,
              bannedAt: new Date(),
              bannedBy: session.user.id
            }
          })
        }
        break

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    // Log the moderation action
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: `moderation_${action}`,
        resourceType: contentType,
        resourceId: contentId,
        details: {
          reason,
          status,
          timestamp: new Date().toISOString()
        }
      }
    })

    return NextResponse.json({ success: true, result })

  } catch (error) {
    console.error('Admin moderation action error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
