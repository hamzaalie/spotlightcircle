import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import PosterGenerator from "@/components/marketing/PosterGenerator"
import { Printer } from "lucide-react"

export default async function PosterGeneratorPage() {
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

  const profileUrl = `${process.env.NEXTAUTH_URL || "https://spotlightcircles.com"}/p/${profile.referralSlug}`

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Printer className="h-8 w-8 text-brand-teal-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            Create a Poster
          </h1>
        </div>
        <p className="text-gray-600">
          Download or print a professional poster for your lobby or waiting room. Your unique QR code and profile link are automatically included.
        </p>
      </div>

      {/* Poster Generator Component */}
      <PosterGenerator
        profileUrl={profileUrl}
        qrCodeUrl={profile.qrCodeUrl}
        referralSlug={profile.referralSlug}
      />
    </>
  )
}

