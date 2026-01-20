import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const profile = await prisma.profile.findFirst({
      where: { referralSlug: params.slug },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        companyName: true,
        profession: true,
        city: true,
        state: true,
        photo: true,
        referralSlug: true,
      }
    })

    if (!profile) {
      return NextResponse.json(
        { error: "Professional not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ profile })
  } catch (error) {
    console.error("Error fetching profile:", error)
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    )
  }
}
