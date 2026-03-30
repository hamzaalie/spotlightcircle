import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const profession = searchParams.get("profession")
    const state = searchParams.get("state")
    const city = searchParams.get("city")
    const zipCode = searchParams.get("zipCode")
    const search = searchParams.get("search")

    // Build where clause
    const where: any = {}
    const andConditions: any[] = []

    // Profession filter - use contains for flexible matching
    if (profession && profession !== "all") {
      andConditions.push({
        profession: {
          contains: profession,
          mode: "insensitive",
        }
      })
    }

    if (state && state !== "all") {
      andConditions.push({ state: state })
    }

    if (city) {
      andConditions.push({
        city: {
          contains: city,
          mode: "insensitive",
        }
      })
    }

    if (zipCode) {
      andConditions.push({
        zipCode: {
          startsWith: zipCode,
          mode: "insensitive",
        }
      })
    }

    // Search across multiple fields
    if (search) {
      andConditions.push({
        OR: [
          { firstName: { contains: search, mode: "insensitive" } },
          { lastName: { contains: search, mode: "insensitive" } },
          { profession: { contains: search, mode: "insensitive" } },
          { subProfession: { contains: search, mode: "insensitive" } },
          { companyName: { contains: search, mode: "insensitive" } },
          { zipCode: { startsWith: search, mode: "insensitive" } },
          { city: { contains: search, mode: "insensitive" } },
          { services: { hasSome: [search] } },
          { biography: { contains: search, mode: "insensitive" } },
        ]
      })
    }

    if (andConditions.length > 0) {
      where.AND = andConditions
    }

    const professionals = await prisma.profile.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            subscription: {
              select: {
                status: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 100,
    })

    // Sort to prioritize Spotlight Members (active subscriptions) first
    const sortedProfessionals = professionals.sort((a, b) => {
      const aIsSubscribed = a.user?.subscription?.status === 'ACTIVE'
      const bIsSubscribed = b.user?.subscription?.status === 'ACTIVE'
      
      // Members first
      if (aIsSubscribed && !bIsSubscribed) return -1
      if (!aIsSubscribed && bIsSubscribed) return 1
      
      // Within same subscription status, sort by createdAt desc
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return NextResponse.json({
      professionals: sortedProfessionals,
      count: sortedProfessionals.length,
    })
  } catch (error: any) {
    console.error("Directory search error:", error)
    return NextResponse.json(
      { error: "Failed to search directory" },
      { status: 500 }
    )
  }
}

