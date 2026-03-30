import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export const dynamic = 'force-dynamic'

// GET /api/admin/users - Get all users with filters
export async function GET(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const adminUser = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (adminUser?.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const search = searchParams.get("search") || ""
    const role = searchParams.get("role")
    const hasProfile = searchParams.get("hasProfile")
    const isImported = searchParams.get("isImported")
    const page = parseInt(searchParams.get("page") || "1", 10)
    const pageSize = parseInt(searchParams.get("pageSize") || "50", 10)
    const skip = (page - 1) * pageSize
 
    const where: any = {}
 
    if (search) {
      const searchTerms = search.trim().split(/\s+/)
      if (searchTerms.length >= 2) {
        // Multi-word search (e.g., "John Davis")
        where.OR = [
          {
            profile: {
              AND: [
                { firstName: { contains: searchTerms[0], mode: "insensitive" } },
                { lastName: { contains: searchTerms[1], mode: "insensitive" } },
              ],
            },
          },
          {
            profile: {
              AND: [
                { firstName: { contains: searchTerms[1], mode: "insensitive" } },
                { lastName: { contains: searchTerms[0], mode: "insensitive" } },
              ],
            },
          },
          { email: { contains: search, mode: "insensitive" } },
          { profile: { companyName: { contains: search, mode: "insensitive" } } },
          { profile: { profession: { contains: search, mode: "insensitive" } } },
        ]
      } else {
        // Single word search
        where.OR = [
          { email: { contains: search, mode: "insensitive" } },
          { profile: { firstName: { contains: search, mode: "insensitive" } } },
          { profile: { lastName: { contains: search, mode: "insensitive" } } },
          { profile: { zipCode: { contains: search, mode: "insensitive" } } },
          { profile: { companyName: { contains: search, mode: "insensitive" } } },
          { profile: { profession: { contains: search, mode: "insensitive" } } },
        ]
      }
    }
 
    if (role) {
      where.role = role
    }
 
    if (hasProfile !== null && hasProfile !== undefined && hasProfile !== "all") {
      where.hasProfile = hasProfile === "true"
    }

    if (isImported !== null && isImported !== undefined && isImported !== "all") {
      where.isImported = isImported === "true"
    }

    const [users, totalCount, adminCount, professionalCount, withProfileCount] = await Promise.all([
      prisma.user.findMany({
        where,
        include: {
          profile: {
            select: {
              firstName: true,
              lastName: true,
              profession: true,
              city: true,
              state: true,
              photo: true,
            },
          },
          _count: {
            select: {
              referralsSent: true,
              referralsReceived: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: pageSize,
      }),
      prisma.user.count({ where }),
      prisma.user.count({ where: { ...where, role: "ADMIN" } }),
      prisma.user.count({ where: { ...where, role: "PROFESSIONAL" } }),
      prisma.user.count({ where: { ...where, profile: { isNot: null } } }),
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        pageSize,
        totalCount,
        totalPages: Math.ceil(totalCount / pageSize),
      },
      stats: {
        total: totalCount,
        admins: adminCount,
        professionals: professionalCount,
        withProfile: withProfileCount,
      },
    })
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    )
  }
}
