import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageSquare, Calendar, Users } from "lucide-react"
import { ReferralRequestActions } from "@/components/dashboard/ReferralRequestActions"
import Link from "next/link"

export default async function ReferralRequestsPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth/signin")
  }

  // Fetch all referral requests for this user
  const referralRequests = await prisma.referralRequest.findMany({
    where: {
      profileOwnerId: session.user.id,
    },
    include: {
      partnerUser: {
        include: {
          profile: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  const pendingRequests = referralRequests.filter(r => r.status === "PENDING")
  const forwardedRequests = referralRequests.filter(r => r.status === "FORWARDED")
  const otherRequests = referralRequests.filter(r => !["PENDING", "FORWARDED"].includes(r.status))

  // "Received" = pending + other incoming requests
  const receivedRequests = [...pendingRequests, ...otherRequests]
  // "Sent" = forwarded requests (ones you've forwarded to partners)
  const sentRequests = forwardedRequests

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Client Referrals</h1>
        <p className="text-gray-600">
          Manage incoming requests from people who want referrals to your partners.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-yellow-700">{pendingRequests.length}</div>
            <div className="text-xs text-yellow-600 font-medium">Pending Requests</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4 text-center">
            <MessageSquare className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-700">{forwardedRequests.length}</div>
            <div className="text-xs text-green-600 font-medium">Forwarded</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4 text-center">
            <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-700">{referralRequests.length}</div>
            <div className="text-xs text-blue-600 font-medium">Total Requests</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs: Received, Sent, Send New */}
      <Tabs defaultValue="received" className="space-y-4">
        <div className="flex items-center justify-end gap-3">
          <TabsList className="bg-gray-100">
            <TabsTrigger value="received" className="font-bold text-sm px-5 py-2 data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white">
              Received ({receivedRequests.length})
            </TabsTrigger>
            <TabsTrigger value="sent" className="font-bold text-sm px-5 py-2 data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white">
              Sent ({sentRequests.length})
            </TabsTrigger>
          </TabsList>
          <Link href="/dashboard/referrals/send">
            <Button className="bg-brand-gold-400 hover:bg-brand-gold-500 font-bold">
              + Send New Referral
            </Button>
          </Link>
        </div>

        {/* Received Tab */}
        <TabsContent value="received" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Client Referral Requests Received</CardTitle>
              <CardDescription>
                Incoming requests from clients wanting referrals to your partners
              </CardDescription>
            </CardHeader>
            <CardContent>
              {receivedRequests.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">
                    No client referral requests received yet
                  </p>
                  <p className="text-sm text-gray-400">
                    When people request referrals to your partners, they&apos;ll appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {receivedRequests.map((request) => {
                    const partner = request.partnerUser.profile
                    const partnerName = partner
                      ? `${partner.firstName} ${partner.lastName}`
                      : "Unknown Partner"

                    return (
                      <div key={request.id} className="flex flex-col md:flex-row gap-6 p-4 bg-gray-50 rounded-lg border">
                        {/* Partner Info */}
                        <div className="flex items-start gap-4 md:w-1/3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={partner?.photo || undefined} alt={partnerName} />
                            <AvatarFallback className="bg-gradient-to-br from-brand-teal-400 to-brand-gold-300 text-white font-bold">
                              {partner ? `${partner.firstName[0]}${partner.lastName[0]}` : "?"}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-bold text-gray-900">{partnerName}</h3>
                            <p className="text-sm text-gray-600">{partner?.profession}</p>
                            <Badge className={`mt-1 ${
                              request.status === "PENDING" 
                                ? "bg-yellow-100 text-yellow-800 border-yellow-300" 
                                : "bg-gray-100 text-gray-700"
                            }`}>
                              {request.status}
                            </Badge>
                          </div>
                        </div>

                        {/* Requester Info */}
                        <div className="md:w-1/3 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Users className="h-4 w-4 text-gray-500" />
                            <span className="font-medium">{request.requesterName}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Mail className="h-4 w-4 text-gray-500" />
                            <a href={`mailto:${request.requesterEmail}`} className="text-brand-teal-600 hover:underline">
                              {request.requesterEmail}
                            </a>
                          </div>
                          {request.requesterPhone && (
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <Phone className="h-4 w-4 text-gray-500" />
                              <span>{request.requesterPhone}</span>
                            </div>
                          )}
                          {request.requesterMessage && (
                            <p className="text-sm text-gray-600 italic mt-1">{request.requesterMessage}</p>
                          )}
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="h-3 w-3" />
                            {new Date(request.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {/* Actions */}
                        {request.status === "PENDING" && (
                          <div className="md:w-1/3 flex flex-col justify-center">
                            <ReferralRequestActions requestId={request.id} />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sent Tab */}
        <TabsContent value="sent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Client Referrals Forwarded</CardTitle>
              <CardDescription>
                Referral requests you&apos;ve forwarded to your partners
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sentRequests.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">
                    No forwarded referrals yet
                  </p>
                  <p className="text-sm text-gray-400">
                    When you forward client requests to partners, they&apos;ll appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sentRequests.map((request) => {
                    const partner = request.partnerUser.profile
                    const partnerName = partner
                      ? `${partner.firstName} ${partner.lastName}`
                      : "Unknown Partner"

                    return (
                      <div key={request.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={partner?.photo || undefined} alt={partnerName} />
                          <AvatarFallback className="bg-gradient-to-br from-brand-teal-400 to-brand-gold-300 text-white font-bold">
                            {partner ? `${partner.firstName[0]}${partner.lastName[0]}` : "?"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-bold text-gray-900">{partnerName}</h3>
                              <p className="text-sm text-gray-600">{partner?.profession}</p>
                            </div>
                            <Badge className="bg-green-100 text-green-800 border-green-300">
                              Forwarded
                            </Badge>
                          </div>
                          <div className="mt-2 text-sm text-gray-700">
                            <p>
                              <span className="font-medium">Requester:</span> {request.requesterName}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Forwarded on {new Date(request.forwardedAt!).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
