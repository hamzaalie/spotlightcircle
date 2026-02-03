import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    })

    if (!user) {
      return NextResponse.json({ 
        error: "User not found",
        email,
      }, { status: 404 })
    }

    // Dynamic import bcrypt
    const bcrypt = await import("bcryptjs")
    const isValid = await bcrypt.compare(password, user.password)

    return NextResponse.json({
      userFound: true,
      email: user.email,
      role: user.role,
      hasProfile: !!user.profile,
      passwordValid: isValid,
    })
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message,
    }, { status: 500 })
  }
}

// Also allow GET for simple user check
export async function GET(req: NextRequest) {
  try {
    const email = req.nextUrl.searchParams.get('email')
    
    if (!email) {
      return NextResponse.json({ error: "Email required as query param" }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        role: true,
        password: true,
        profile: { select: { firstName: true } }
      },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found", email }, { status: 404 })
    }

    return NextResponse.json({
      found: true,
      id: user.id,
      email: user.email,
      role: user.role,
      hasPassword: !!user.password,
      passwordLength: user.password?.length,
      hasProfile: !!user.profile,
      firstName: user.profile?.firstName,
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
