"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Download, Share2, Copy, ExternalLink, Check, Lightbulb, QrCode, Mail, FileText, CreditCard, Printer } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface MarketingContentProps {
  profile: {
    referralSlug: string
    qrCodeUrl: string | null
    linkClicks: number | null
  }
  profileUrl: string
}

export default function MarketingContent({ profile, profileUrl }: MarketingContentProps) {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({
      title: "Link Copied!",
      description: "Your referral link has been copied to clipboard.",
    })
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-6">
      {/* Header Section */}
      <div className="text-center py-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Easily Share Trusted Referrals – Online or In Person
        </h1>
      </div>

      {/* Two Options Side by Side */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Option 1: Share Your Referral Link or QR Code */}
        <Card className="border-none shadow-lg h-full">
          <CardHeader className="bg-gray-100 border-b-2 border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-teal-600 text-white flex items-center justify-center font-bold text-xl">
                1
              </div>
              <CardTitle className="text-xl text-gray-800">Share Your Referral Link or QR Code</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-8 bg-gray-50 flex flex-col h-full">
            <p className="text-lg text-gray-700 mb-6">Your personal Spotlight Circles page link and QR code work everywhere:</p>
            
            <div className="grid grid-cols-1 gap-3 mb-8">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-brand-teal-600 flex-shrink-0" />
                <span className="text-base text-gray-700">Website (Trusted Partners page)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-brand-teal-600 flex-shrink-0" />
                <span className="text-base text-gray-700">Email signature</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-brand-teal-600 flex-shrink-0" />
                <span className="text-base text-gray-700">Invoices & statements</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-brand-teal-600 flex-shrink-0" />
                <span className="text-base text-gray-700">Business cards</span>
              </div>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-5 mb-6">
              <p className="text-base text-gray-800 mb-2">
                <strong className="font-bold">Pro tip:</strong> Add one simple line to your signature:
              </p>
              <p className="text-base text-gray-700 italic font-medium">
                "Trusted professionals I recommend →"
              </p>
            </div>

            <div className="flex flex-col items-center mb-6">
              {profile.qrCodeUrl ? (
                <div className="border-8 border-white rounded-xl shadow-2xl bg-white p-2">
                  <img
                    src={profile.qrCodeUrl}
                    alt="QR Code"
                    className="w-40 h-40"
                  />
                </div>
              ) : (
                <div className="border-8 border-white rounded-xl shadow-2xl bg-gray-100 p-6 text-center w-48 h-48 flex flex-col items-center justify-center">
                  <QrCode className="h-24 w-24 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">QR Code will appear here</p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              <Button
                onClick={handleCopyLink}
                size="lg"
                className="w-full bg-brand-teal-600 hover:bg-brand-teal-700 text-base font-medium h-12"
              >
                {copied ? (
                  <>
                    <Check className="h-5 w-5 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5 mr-2" />
                    Copy Referral Link
                  </>
                )}
              </Button>
              {profile.qrCodeUrl && (
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-brand-teal-600 hover:bg-brand-teal-700 text-base font-medium h-12"
                >
                  <a href={profile.qrCodeUrl} download>
                    <QrCode className="h-5 w-5 mr-2" />
                    Copy QR Code
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Option 2: Create a Poster */}
        <Card className="border-none shadow-lg h-full">
          <CardHeader className="bg-gray-100 border-b-2 border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-teal-600 text-white flex items-center justify-center font-bold text-xl">
                2
              </div>
              <CardTitle className="text-xl text-gray-800">
                Create a Poster for your Lobby or Waiting Room
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-8 bg-gray-50 flex flex-col h-full">
            <p className="text-lg text-gray-700 mb-6">Bring value to your customers while they wait.</p>

            {/* Poster mockup image */}
            <div className="relative flex items-center justify-center flex-1 mb-6">
              <div className="relative w-full max-w-sm">
                <div className="bg-white rounded-xl shadow-2xl border-4 border-gray-100 overflow-hidden">
                  <img 
                    src="/images/ChatGPT Image Jan 19, 2026, 10_42_45 PM.png" 
                    alt="Trusted Professionals Poster Example"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <Link href="/dashboard/poster">
                <Button size="lg" className="w-full bg-brand-teal-600 hover:bg-brand-teal-700 text-base font-medium h-12">
                  <Printer className="h-5 w-5 mr-2" />
                  Create a Poster
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* What to Expect When You Share */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Check className="h-6 w-6" />
            What to Expect When You Share:
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-2">
            <Check className="h-5 w-5 text-green-700 flex-shrink-0 mt-0.5" />
            <p className="text-gray-800">Clients choose who they want to be introduced to</p>
          </div>
          <div className="flex items-start gap-2">
            <Check className="h-5 w-5 text-green-700 flex-shrink-0 mt-0.5" />
            <p className="text-gray-800">You're notified when an introduction is requested</p>
          </div>
          <div className="flex items-start gap-2">
            <Check className="h-5 w-5 text-green-700 flex-shrink-0 mt-0.5" />
            <p className="text-gray-800">Your partners see where referrals come from</p>
          </div>
          <div className="flex items-start gap-2">
            <Check className="h-5 w-5 text-green-700 flex-shrink-0 mt-0.5" />
            <p className="text-gray-800">Everything is tracked quietly in the background</p>
          </div>

          <div className="mt-6 pt-4 border-t border-green-300">
            <p className="text-sm text-gray-700 italic">
              Members who consistently share their Circle with clients receive <span className="font-bold text-green-800">significantly more referrals over time</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

