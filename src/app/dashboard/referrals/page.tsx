import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ReferralCard } from "@/components/referrals/ReferralCard"
import { ExportButton } from "@/components/referrals/ExportButton"

export default async function ReferralsPage() {
  const session = await auth()
  
  if (!session?.user?.id) {
    redirect("/auth/signin")
  }

  // Fetch sent and received referrals
  const [sentReferrals, receivedReferrals] = await Promise.all([
    prisma.referral.findMany({
      where: { senderId: session.user.id },
      include: {
        receiver: {
          include: { profile: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.referral.findMany({
      where: { receiverId: session.user.id },
      include: {
        sender: {
          include: { profile: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ])

  // Calculate stats
  const stats = {
    sentTotal: sentReferrals.length,
    sentCompleted: sentReferrals.filter((r) => r.status === "COMPLETED").length,
    receivedTotal: receivedReferrals.length,
    receivedCompleted: receivedReferrals.filter((r) => r.status === "COMPLETED").length,
    receivedNew: receivedReferrals.filter((r) => r.status === "NEW").length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Circle (Referrals)</h1>
        <p className="text-gray-600 mt-1">
          Track and manage your referral exchanges
        </p>
      </div>

      {/* Referrals Tabs */}
      <Tabs defaultValue="received" className="space-y-4">
        {/* Clickable Tab Boxes - Above Stats */}
        <div className="flex items-center gap-3">
          <TabsList className="h-auto p-1 bg-gray-100 rounded-xl">
            <TabsTrigger value="received" className="font-bold text-sm px-6 py-3 rounded-lg data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all">
              Received ({receivedReferrals.length})
            </TabsTrigger>
            <TabsTrigger value="sent" className="font-bold text-sm px-6 py-3 rounded-lg data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all">
              Sent ({sentReferrals.length})
            </TabsTrigger>
          </TabsList>
          <div className="flex-1" />
          <Link href="/dashboard/referrals/send">
            <Button className="bg-brand-gold-400 hover:bg-brand-gold-500 font-bold">
              + Send New Referral
            </Button>
          </Link>
          <ExportButton />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-brand-teal-200 bg-brand-teal-50/50">
            <CardHeader className="pb-3">
              <CardDescription className="text-brand-teal-800 font-medium">Sent</CardDescription>
              <CardTitle className="text-3xl text-brand-teal-700">{stats.sentTotal}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-brand-teal-200 bg-brand-teal-50/50">
            <CardHeader className="pb-3">
              <CardDescription className="text-brand-teal-800 font-medium">Sent (Completed)</CardDescription>
              <CardTitle className="text-3xl text-brand-teal-700">{stats.sentCompleted}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-brand-teal-200 bg-brand-teal-50/50">
            <CardHeader className="pb-3">
              <CardDescription className="text-brand-teal-800 font-medium">Received</CardDescription>
              <CardTitle className="text-3xl text-brand-teal-700">{stats.receivedTotal}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-brand-teal-300 bg-brand-teal-100">
            <CardHeader className="pb-3">
              <CardDescription className="text-brand-teal-900 font-medium">New Leads</CardDescription>
              <CardTitle className="text-3xl text-brand-teal-600">{stats.receivedNew}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <TabsContent value="received" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Referrals You've Received</CardTitle>
              <CardDescription>
                Leads sent to you by your partners
              </CardDescription>
            </CardHeader>
            <CardContent>
              {receivedReferrals.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">
                    No referrals received yet
                  </p>
                  <p className="text-sm text-gray-400">
                    Your partners will send you leads here
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {receivedReferrals.map((referral) => (
                    <ReferralCard
                      key={referral.id}
                      referral={referral}
                      partner={referral.sender}
                      profile={referral.sender.profile}
                      type="received"
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Referrals You've Sent</CardTitle>
              <CardDescription>
                Leads you've shared with your partners
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sentReferrals.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">
                    You haven't sent any referrals yet
                  </p>
                  <Link href="/dashboard/referrals/send">
                    <Button>Send Your First Referral</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {sentReferrals.map((referral) => (
                    <ReferralCard
                      key={referral.id}
                      referral={referral}
                      partner={referral.receiver}
                      profile={referral.receiver.profile}
                      type="sent"
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

