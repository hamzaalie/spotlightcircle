"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PublicNav } from "@/components/public/PublicNav"
import { PublicFooter } from "@/components/public/PublicFooter"
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Users,
  Send,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* Hero Section - Dark Background, Centered */}
      <section className="relative pt-28 lg:pt-36 pb-16 bg-[#1a2e3e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-relaxed tracking-tight">
            Grow Your Business Through Trusted Referral Circles
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            Spotlight Circles, a digital referral network that connects trusted, non-competing professionals
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="px-8 py-6 bg-brand-teal-600 hover:bg-brand-teal-700 text-white rounded-full font-bold text-lg shadow-xl"
              >
                Build Your Circle
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 rounded-full font-bold text-lg border-2 border-gray-400 text-white hover:bg-white/10"
              >
                How It Works
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Professional Image Section */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto">
          <img
            src="/images/Woman%20looking%20at%20computer.jpg"
            alt="Trusted professionals working together"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* The Big Difference - Comparison */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12">
            The Big Difference
          </h2>

          <div className="grid grid-cols-2 gap-8 md:gap-16">
            {/* Spotlight Circles */}
            <div>
              <h3 className="text-lg font-bold text-brand-teal-700 mb-6 text-center">Spotlight Circles</h3>
              <div className="space-y-4">
                {["No Meetings", "No Advertising Spend", "Automated Referrals", "Digital Tracking", "Trusted Professionals"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-teal-600 flex-shrink-0" />
                    <span className="text-gray-800 font-medium text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Traditional Networking */}
            <div>
              <h3 className="text-lg font-bold text-gray-500 mb-6 text-center">Traditional Networking</h3>
              <div className="space-y-4">
                {["Weekly Meetings", "Expensive Dues & Fees", "Manual Referrals", "Time Intensive", "Cold Networking"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span className="text-gray-500 text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built Around the Clients You Already Serve */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-16">
            Built Around the Clients You Already Serve
          </h2>

          {/* 4-Step Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {[
              { num: "01", color: "border-brand-teal-400 text-brand-teal-600", title: "Invite Professionals", desc: "Add experts you trust" },
              { num: "02", color: "border-brand-teal-500 text-brand-teal-700", title: "Grow Your Circle", desc: "Partners invite their network" },
              { num: "03", color: "border-brand-teal-600 text-brand-teal-800", title: "Clients Get Better Referrals", desc: "Vetted recommendations" },
              { num: "04", color: "border-purple-400 text-purple-600", title: "Referrals Come Back to You", desc: "Reciprocal growth" },
            ].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center text-center flex-1">
                  <div className={`w-14 h-14 rounded-full border-2 ${step.color} flex items-center justify-center font-bold text-lg mb-4`}>
                    {step.num}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block text-gray-300 mx-2 flex-shrink-0">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div className="text-center">
            <p className="text-lg text-gray-700">
              Trusted introductions for your clients.{" "}
              <span className="text-brand-teal-600 font-semibold underline decoration-brand-teal-300 underline-offset-4">
                Reciprocal referrals for your business.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Build Your Circle Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
            Build Your Circle
          </h2>
          <p className="text-gray-600 mb-10">
            Would you like to join the network?
          </p>

          {/* Circles Video */}
          <div className="max-w-4xl mx-auto mb-10">
            <video
              className="w-full h-auto"
              autoPlay
              muted
              playsInline
            >
              <source src="/images/Circle%20V2%20(2).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* 10,000 Stat */}
          <div className="flex flex-col items-center">
            <p className="text-6xl md:text-7xl font-black text-gray-900">10,000</p>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mt-1">First Year</p>
          </div>
        </div>
      </section>

      {/* Homepage Video Section */}
      <section className="relative pt-16 pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <video
              className="w-full h-auto"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/images/Homepage%20video%203.5.26.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* How Clients Benefit Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              How Clients Benefit
            </h2>
            <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto">
              We&apos;ve streamlined the process to ensure seamless connections and reliable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gray-100 z-0">
                <div className="absolute right-0 -top-1.5 text-gray-200">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <Users className="w-10 h-10 text-brand-teal-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">1</div>
              </div>
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">Get Recommendations</h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">Receive referrals from a trusted professional within your network.</p>
              </div>
              <div className="md:hidden mt-8 text-gray-300">
                <ArrowRight className="w-6 h-6 rotate-90" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gray-100 z-0">
                <div className="absolute right-0 -top-1.5 text-gray-200">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <CheckCircle2 className="w-10 h-10 text-brand-teal-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">2</div>
              </div>
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">Client Chooses</h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">Select a provider based on your specific needs and preferences.</p>
              </div>
              <div className="md:hidden mt-8 text-gray-300">
                <ArrowRight className="w-6 h-6 rotate-90" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <Send className="w-10 h-10 text-brand-teal-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">3</div>
              </div>
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">Receive Notifications</h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">Both you and the provider get notified instantly to start the connection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link href="/auth/signup">
              <Button className="bg-brand-gold-400 hover:bg-brand-gold-500 text-white px-8 py-6 rounded-full text-lg">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
