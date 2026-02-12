import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import { PublicNav } from "@/components/public/PublicNav"
import { PublicFooter } from "@/components/public/PublicFooter"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-brand-teal-50 to-brand-gold-50">
        {/* Dotted Background Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(74, 144, 164, 0.15) 2px, transparent 2px)',
          backgroundSize: '50px 50px'
        }}></div>

        {/* Floating Shapes */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-brand-teal-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold-200/30 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              Simple, Transparent
              <br />
              <span className="text-brand-teal-600">Plans</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Join a trusted network of professionals and start exchanging quality referrals today
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Setup Fee Banner */}
        <div className="max-w-5xl mx-auto mb-12">
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-brand-teal-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-brand-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-3xl">💎</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-brand-teal-900 mb-2">
                    One-Time Setup Fee: $9.95
                  </h3>
                  <p className="text-brand-teal-700">
                    New members pay a one-time $9.95 setup fee to join our exclusive network. 
                    This ensures we maintain a community of serious, committed professionals 
                    who are invested in building quality partnerships.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Monthly Plan */}
          <Card className="border-2 border-brand-teal-200 hover:shadow-xl transition-shadow flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">Monthly Plan</CardTitle>
              <CardDescription>Perfect for getting started</CardDescription>
              <div className="mt-4">
                <span className="text-5xl font-bold text-gray-900">$9.95</span>
                <span className="text-gray-600 ml-2">/month</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Billed monthly
              </p>
              <div className="mt-3 text-lg font-bold text-purple-700 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                + $9.95 one-time setup fee
              </div>
            </CardHeader>
            <CardContent className="space-y-6 flex-1 flex flex-col">
              <ul className="space-y-4 flex-1">
                {[
                  "Unlimited partner invitations",
                  "Unlimited referral exchanges",
                  "QR code & shareable links",
                  "Analytics dashboard",
                  "Email notifications",
                  "AI-powered bio generator",
                  "Profile customization",
                  "Marketing tools",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link href="/auth/signup">
                  <Button className="w-full bg-gray-900 hover:bg-gray-800 text-lg py-6">
                    Get Started
                  </Button>
                </Link>
                <p className="text-xs text-center text-gray-500 mt-3">
                  Cancel anytime
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Annual Plan */}
          <Card className="border-2 border-brand-teal-200 relative hover:shadow-xl transition-shadow flex flex-col">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-brand-teal-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                BEST VALUE - Save $19.45
              </span>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Annual Plan</CardTitle>
              <CardDescription>2 months free!</CardDescription>
              <div className="mt-4">
                <span className="text-5xl font-bold text-brand-teal-600">$99.95</span>
                <span className="text-gray-600 ml-2">/year</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Just $8.33/month - Save $19.45 annually
              </p>
              <div className="mt-3 text-lg font-bold text-purple-700 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                + $9.95 one-time setup fee
              </div>
            </CardHeader>
            <CardContent className="space-y-6 flex-1 flex flex-col">
              <ul className="space-y-4 flex-1">
                {[
                  "All Monthly Plan features",
                  "2 months FREE ($58 savings)",
                  "Priority support",
                  "Early access to new features",
                  "Advanced analytics",
                  "Automated follow-ups",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-brand-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link href="/auth/signup">
                  <Button className="w-full bg-brand-gold-400 hover:bg-brand-gold-500 text-lg py-6">
                    Get Started — Save $19.45
                  </Button>
                </Link>
                <p className="text-xs text-center text-gray-500 mt-3">
                  Cancel anytime
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What's Included Section */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Grow Your Business
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                Trusted Network
              </h3>
              <p className="text-gray-600 text-sm">
                Build partnerships with verified professionals in complementary fields
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                Track Everything
              </h3>
              <p className="text-gray-600 text-sm">
                Manage all your referrals with status tracking and analytics
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                Grow Faster
              </h3>
              <p className="text-gray-600 text-sm">
                AI-powered insights help you identify opportunities and close more deals
              </p>
            </div>
          </div>
        </div>

      </main>

      <PublicFooter />
    </div>
  )
}

