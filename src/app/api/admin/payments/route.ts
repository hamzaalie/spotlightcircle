import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { stripe } from "@/lib/stripe"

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

    // Get all subscriptions with user info
    const subscriptions = await prisma.subscription.findMany({
      include: {
        user: {
          include: {
            profile: {
              select: {
                firstName: true,
                lastName: true,
                profession: true,
              },
            },
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    })

    // Calculate stats
    const activeCount = subscriptions.filter(
      (s) => s.status === "ACTIVE"
    ).length
    const canceledCount = subscriptions.filter(
      (s) => s.status === "CANCELED"
    ).length
    const pastDueCount = subscriptions.filter(
      (s) => s.status === "PAST_DUE"
    ).length
    const trialingCount = subscriptions.filter(
      (s) => s.status === "TRIALING"
    ).length

    // Calculate MRR (Monthly Recurring Revenue)
    const monthlyActive = subscriptions.filter(
      (s) => s.status === "ACTIVE" && s.plan === "monthly"
    ).length
    const annualActive = subscriptions.filter(
      (s) => s.status === "ACTIVE" && s.plan === "annual"
    ).length
    // monthly = $9.95, annual = $99.95/12 = ~$8.33/mo
    const mrr = monthlyActive * 9.95 + annualActive * (99.95 / 12)

    // Try to get recent Stripe charges for payment history
    let recentPayments: any[] = []
    try {
      const charges = await stripe.charges.list({
        limit: 50,
      })
      recentPayments = charges.data.map((charge) => ({
        id: charge.id,
        amount: charge.amount,
        currency: charge.currency,
        status: charge.status,
        created: charge.created,
        customerEmail: charge.billing_details?.email || charge.receipt_email,
        description: charge.description,
        receiptUrl: charge.receipt_url,
      }))
    } catch (stripeError) {
      console.error("Error fetching Stripe charges:", stripeError)
    }

    return NextResponse.json({
      subscriptions: subscriptions.map((s) => ({
        id: s.id,
        userId: s.userId,
        userName: s.user.profile
          ? `${s.user.profile.firstName} ${s.user.profile.lastName}`
          : s.user.email,
        userEmail: s.user.email,
        profession: s.user.profile?.profession || "—",
        status: s.status,
        plan: s.plan || "—",
        setupFeePaid: s.setupFeePaid,
        stripeSubscriptionId: s.stripeSubscriptionId,
        stripeCustomerId: s.stripeCustomerId,
        currentPeriodEnd: s.stripeCurrentPeriodEnd,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
      })),
      stats: {
        total: subscriptions.length,
        active: activeCount,
        canceled: canceledCount,
        pastDue: pastDueCount,
        trialing: trialingCount,
        mrr: Math.round(mrr * 100) / 100,
      },
      recentPayments,
    })
  } catch (error) {
    console.error("Error fetching payments:", error)
    return NextResponse.json(
      { error: "Failed to fetch payments" },
      { status: 500 }
    )
  }
}
