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

    // Get dashboard statistics
    const [
      totalUsers,
      totalPresentations,
      totalTemplates,
      totalAIJobs,
      recentUsers,
      recentPresentations,
      recentTemplates,
      userGrowth,
      presentationGrowth,
      templateGrowth,
      aiUsageStats,
      topTemplates,
      activeUsers
    ] = await Promise.all([
      // Total counts
      prisma.user.count(),
      prisma.presentation.count(),
      prisma.template.count(),
      prisma.aIJob.count(),

      // Recent activity
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          createdAt: true
        }
      }),

      prisma.presentation.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          owner: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          createdAt: true
        }
      }),

      prisma.template.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          owner: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          isPublic: true,
          createdAt: true
        }
      }),

      // Growth statistics (last 30 days)
      prisma.user.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          }
        }
      }),

      prisma.presentation.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          }
        }
      }),

      prisma.template.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          }
        }
      }),

      // AI usage statistics
      prisma.aIJob.groupBy({
        by: ['status'],
        _count: {
          status: true
        }
      }),

      // Top templates by usage
      prisma.template.findMany({
        take: 10,
        orderBy: {
          uses: {
            _count: 'desc'
          }
        },
        select: {
          id: true,
          title: true,
          owner: {
            select: {
              name: true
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

      // Active users (last 7 days)
      prisma.user.count({
        where: {
          lastActiveAt: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          }
        }
      })
    ])

    // Calculate growth percentages
    const userGrowthPercentage = totalUsers > 0 ? (userGrowth / totalUsers) * 100 : 0
    const presentationGrowthPercentage = totalPresentations > 0 ? (presentationGrowth / totalPresentations) * 100 : 0
    const templateGrowthPercentage = totalTemplates > 0 ? (templateGrowth / totalTemplates) * 100 : 0

    // Process AI usage stats
    const aiStats = {
      total: aiUsageStats.reduce((sum, stat) => sum + stat._count.status, 0),
      completed: aiUsageStats.find(stat => stat.status === 'completed')?._count.status || 0,
      failed: aiUsageStats.find(stat => stat.status === 'failed')?._count.status || 0,
      pending: aiUsageStats.find(stat => stat.status === 'pending')?._count.status || 0
    }

    return NextResponse.json({
      overview: {
        totalUsers,
        totalPresentations,
        totalTemplates,
        totalAIJobs: aiStats.total,
        activeUsers
      },
      growth: {
        users: {
          count: userGrowth,
          percentage: userGrowthPercentage
        },
        presentations: {
          count: presentationGrowth,
          percentage: presentationGrowthPercentage
        },
        templates: {
          count: templateGrowth,
          percentage: templateGrowthPercentage
        }
      },
      recentActivity: {
        users: recentUsers,
        presentations: recentPresentations,
        templates: recentTemplates
      },
      aiUsage: aiStats,
      topTemplates,
      charts: {
        // This would typically include time-series data for charts
        // For now, we'll return the basic stats
        userGrowth: userGrowth,
        presentationGrowth: presentationGrowth,
        templateGrowth: templateGrowth
      }
    })

  } catch (error) {
    console.error('Admin dashboard error:', error)
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
