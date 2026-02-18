import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import QRCode from "qrcode"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { selectedPartnerIds } = await req.json()

    // Get user profile
    const profile = await prisma.profile.findUnique({
      where: { userId: session.user.id },
      include: {
        user: {
          select: { email: true },
        },
      },
    })

    if (!profile) {
      return NextResponse.json(
        { error: "Profile not found" },
        { status: 404 }
      )
    }

    // Get user's accepted partners (from Partnership model)
    const partnerships = await prisma.partnership.findMany({
      where: {
        status: "ACCEPTED",
        OR: [
          { initiatorId: session.user.id },
          { receiverId: session.user.id },
        ],
      },
      include: {
        initiator: { include: { profile: true } },
        receiver: { include: { profile: true } },
      },
      orderBy: { acceptedAt: "desc" },
    });

    // Get all partner profiles
    const allPartners = partnerships
      .map(part => {
        let partnerProfile = null;
        if (part.initiatorId === session.user.id && part.receiver && part.receiver.profile) {
          partnerProfile = part.receiver.profile;
        } else if (part.receiverId === session.user.id && part.initiator && part.initiator.profile) {
          partnerProfile = part.initiator.profile;
        }
        return partnerProfile;
      })
      .filter((profile): profile is NonNullable<typeof profile> => !!profile);

    // Filter to selected partners if specified, otherwise use first 10
    const filteredPartners = selectedPartnerIds && selectedPartnerIds.length > 0
      ? allPartners.filter(p => selectedPartnerIds.includes(p.id))
      : allPartners.slice(0, 10);

    // Generate QR codes for each partner's profile
    const baseUrl = process.env.NEXTAUTH_URL || 'https://spotlightcircles.com';
    const partners = await Promise.all(
      filteredPartners.map(async (p) => {
        const partnerUrl = `${baseUrl}/p/${p.referralSlug}`;
        let qrCode = null;
        try {
          qrCode = await QRCode.toDataURL(partnerUrl, {
            width: 200,
            margin: 1,
            color: { dark: "#0A2540", light: "#ffffff" },
          });
        } catch (e) {
          console.error("QR generation error for partner:", e);
        }
        return {
          id: p.id,
          name: `${p.firstName} ${p.lastName}`,
          profession: p.profession,
          companyName: p.companyName,
          photo: p.photo,
          city: p.city,
          state: p.state,
          profileUrl: partnerUrl,
          qrCode,
        };
      })
    );

    // Generate main profile QR code
    const profileUrl = `${baseUrl}/p/${profile.referralSlug}`
    const mainQrCode = await QRCode.toDataURL(profileUrl, {
      width: 400,
      margin: 2,
      color: { dark: "#0A2540", light: "#ffffff" },
    })

    // Return poster data with all available partners for selection
    return NextResponse.json({
      success: true,
      posterData: {
        profile: {
          firstName: profile.firstName,
          lastName: profile.lastName,
          profession: profile.profession,
          companyName: profile.companyName,
          phone: profile.phone,
          website: profile.website,
          email: profile.user.email,
          photo: profile.photo,
          city: profile.city,
          state: profile.state,
        },
        partners,
        qrCode: mainQrCode,
        profileUrl,
      },
      allPartners: allPartners.map(p => ({
        id: p.id,
        name: `${p.firstName} ${p.lastName}`,
        profession: p.profession,
        photo: p.photo,
      })),
    })
  } catch (error: any) {
    console.error("Poster generation error:", error)
    return NextResponse.json(
      { error: "Failed to generate poster data" },
      { status: 500 }
    )
  }
}

