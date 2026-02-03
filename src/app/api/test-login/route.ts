import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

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

    // Check password
    const isValid = await bcrypt.compare(password, user.password)

    return NextResponse.json({
      userFound: true,
      email: user.email,
      role: user.role,
      hasProfile: !!user.profile,
      passwordValid: isValid,
      passwordHashLength: user.password?.length,
    })
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message,
      stack: error.stack,
    }, { status: 500 })
  }
}
