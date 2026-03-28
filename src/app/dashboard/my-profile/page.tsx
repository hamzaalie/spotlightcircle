import { auth } from "@/auth"
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { ProfileTabs } from "@/components/public/ProfileTabs"
import { InviteProfessionalTab } from "@/components/public/InviteProfessionalTab"
import { InviteProfessionalsList } from "@/components/dashboard/InviteProfessionalsList"
import { PartnersTab } from "@/components/public/PartnersTab"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Briefcase, Building2, Globe, Mail, Phone } from "lucide-react"
import Link from "next/link"
import { ExpandableBiography } from "@/components/public/ExpandableBiography"
import { formatPhoneNumber } from "@/lib/utils"

export default async function MyProfilePage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth/signin")
  }

  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id },
  })

  if (!profile) {
    redirect("/onboarding")
  }

  // Fetch partners
  const partnerships = await prisma.partnership.findMany({
    where: {
      OR: [
        { initiatorId: session.user.id, status: "ACCEPTED" },
        { receiverId: session.user.id, status: "ACCEPTED" },
      ],
    },
    include: {
      initiator: {
        include: { profile: true },
      },
      receiver: {
        include: { profile: true },
      },
    },
  })

  const partnersMap = new Map<string, any>()
  partnerships.forEach((p: any) => {
    const partnerProfile = p.initiatorId === session.user.id ? p.receiver?.profile : p.initiator?.profile
    if (partnerProfile && !partnersMap.has(partnerProfile.id)) {
      partnersMap.set(partnerProfile.id, {
        id: partnerProfile.id,
        firstName: partnerProfile.firstName,
        lastName: partnerProfile.lastName,
        profession: partnerProfile.profession,
        city: partnerProfile.city,
        state: partnerProfile.state,
        photo: partnerProfile.photo,
        referralSlug: partnerProfile.referralSlug,
      })
    }
  })
  const partners = Array.from(partnersMap.values())

  // Fetch accepted partner IDs to exclude from suggestions
  const acceptedPartnerIds = partnerships
    .map((p: any) => p.initiatorId === session.user.id ? p.receiverId : p.initiatorId)
    .filter((id: any): id is string => !!id)

  // Fetch suggested professionals (not already partners)
  const suggestedProfessionals = await prisma.profile.findMany({
    where: {
      userId: {
        not: session.user.id,
        notIn: acceptedPartnerIds,
      },
    },
    include: {
      user: { select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  })

  // Check partnership status for each professional
  const allPartnerships = await prisma.partnership.findMany({
    where: {
      OR: [
        { initiatorId: session.user.id },
        { receiverId: session.user.id },
      ],
    },
    select: { initiatorId: true, receiverId: true, status: true },
  })

  const professionalsWithStatus = suggestedProfessionals.map((prof: any) => {
    const partnership = allPartnerships.find((p: any) =>
      (p.initiatorId === session.user.id && p.receiverId === prof.userId) ||
      (p.receiverId === session.user.id && p.initiatorId === prof.userId)
    )
    return {
      ...prof,
      user: prof.user ?? { id: prof.userId },
      partnershipStatus: partnership?.status || null,
    }
  })

  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()
  const location = [profile.city, profile.state].filter(Boolean).join(", ")

  // Profile content
  const profileContent = (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="h-48 w-48 border-2 border-gray-200 shadow-lg rounded-lg overflow-hidden mx-auto md:mx-0">
                {profile.photo ? (
                  <img 
                    src={profile.photo} 
                    alt={`${profile.firstName} ${profile.lastName}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-brand-teal-500 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white">{initials}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {profile.firstName} {profile.lastName}
                </h1>
                {profile.companyName && (
                  <p className="text-lg text-gray-600 flex items-center gap-2 mt-1">
                    <Building2 className="h-4 w-4" />
                    {profile.companyName}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 text-brand-teal-600 font-medium text-lg">
                <Briefcase className="h-5 w-5" />
                {profile.profession}
              </div>

              {location && (
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{location}</span>
                </div>
              )}

              {/* Services */}
              {profile.services && profile.services.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Services:</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.services.map((service: string) => (
                      <Badge key={service} variant="secondary">{service}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a href={`mailto:${session.user.email}`} className="flex items-center gap-2 text-brand-teal-600 hover:text-brand-teal-700">
                  <Mail className="h-4 w-4" />
                  <span>{session.user.email}</span>
                </a>
                {profile.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{formatPhoneNumber(profile.phone)}</span>
                  </div>
                )}
                {profile.website && (
                  <a href={profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-teal-600 hover:text-brand-teal-700">
                    <Globe className="h-4 w-4" />
                    <span>Website</span>
                  </a>
                )}
              </div>

              {/* Edit Button */}
              <div className="pt-4">
                <Link href="/dashboard/edit-profile">
                  <Button variant="outline">Edit Profile</Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Biography */}
      {profile.biography && (
        <ExpandableBiography biography={profile.biography} />
      )}

      {/* Public Profile Link */}
      <Card>
        <CardHeader>
          <CardTitle>Your Public Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            This is how others see your profile
          </p>
          <Link href={`/p/${profile.referralSlug}`} target="_blank">
            <Button variant="outline">
              View Public Profile
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )

  // Build Your Circle: two-column layout
  const buildYourCircleContent = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
      {/* Left: Invite a Professional form */}
      <div className="flex flex-col">
        <InviteProfessionalTab />
      </div>

      {/* Right: Invite Other Local Professionals */}
      <div className="flex flex-col">
        <div className="space-y-6 flex-1 flex flex-col">
          <div>
            <h2 className="text-2xl font-bold mb-2">Invite Other Local Professionals</h2>
            <p className="text-gray-600">
              Expand your Circle by inviting other, local, professionals. Choose from one below or go to the Directory.
            </p>
          </div>
          
          <div className="min-h-[300px] flex-1">
            {professionalsWithStatus.length === 0 ? (
              <p className="text-gray-500 text-center py-8 text-sm">
                No suggested professionals at the moment. Check back later!
              </p>
            ) : (
              <InviteProfessionalsList professionals={professionalsWithStatus} />
            )}
          </div>

          <div className="pt-8">
            <Button className="w-full bg-brand-teal-600 hover:bg-brand-teal-700" asChild>
              <a href="/directory">Go to Directory</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-gray-600 mt-1">
          Manage your profile, share with clients, and grow your network
        </p>
      </div>

      <Suspense fallback={<div>Loading tabs...</div>}>
        <ProfileTabs>
          {{
            profile: profileContent,
            buildYourCircle: buildYourCircleContent,
            partners: <PartnersTab partners={partners} />,
          }}
        </ProfileTabs>
      </Suspense>
    </div>
  )
}
