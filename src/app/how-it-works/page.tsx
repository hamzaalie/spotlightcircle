"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PublicNav } from "@/components/public/PublicNav"
import { PublicFooter } from "@/components/public/PublicFooter"
import {
  ArrowRight,
  CheckCircle2,
  UserCheck,
  Send,
  Target,
  Users,
} from "lucide-react"

const steps = [
  {
    icon: UserCheck,
    number: 1,
    title: "Create Your Profile",
    tasks: [
      "Add a short bio",
      "Describe your services",
      "Provide a list of trusted referral partners",
    ],
    result: "Your profile is created",
  },
  {
    icon: Send,
    number: 2,
    title: "Invite Your Referral Partners",
    tasks: [
      "We notify your referral partners",
      "They create their own profile",
    ],
    result: "Your circle begins to grow",
  },
  {
    icon: Target,
    number: 3,
    title: "Share With Clients",
    tasks: [
      "Send client leads through the portal",
      "Create a referral poster for your lobby or waiting area",
      "Create a QR code/Referral Link to include in marketing material",
    ],
    result: "Clients access your circle",
  },
  {
    icon: CheckCircle2,
    number: 4,
    title: "Clients Choose, We Track",
    tasks: [
      "Clients click a link or scan a code",
      "We track every referral",
    ],
    result: "Both parties are notified",
  },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* How It Works Section */}
      <section className="py-24 pt-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-teal-500/5 blur-3xl"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-brand-gold-500/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              How Spotlight Circles Works
            </h1>
            <p className="text-xl text-gray-700 font-medium leading-relaxed">
              A simple framework designed to help you connect, grow, and succeed effortlessly.
            </p>
          </div>

          {/* Steps Container - 2x2 Grid */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col group">
                <div className="flex-1 w-full bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col relative">
                  <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-brand-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-lg border-4 border-white">
                    {step.number}
                  </div>

                  <h4 className="text-xl font-bold text-gray-900 mb-4 mt-2">
                    {step.title}
                  </h4>

                  <ul className="space-y-3 mb-6 flex-1">
                    {step.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="flex items-start gap-3 text-base text-gray-700">
                        <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug font-bold text-gray-900 text-base">{task}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-gray-100 mt-auto">
                    <div className="rounded-lg overflow-hidden">
                      {step.number === 1 && (
                        <img src="/images/woman at computer.jpg" alt="Woman at computer with Spotlight Circles" className="w-full h-auto" />
                      )}
                      {step.number === 2 && (
                        <img src="/images/Woman thinking about Referrals v02.jpg" alt="Woman thinking about referrals" className="w-full h-auto" />
                      )}
                      {step.number === 3 && (
                        <img src="/images/woman scanning - poster v.02.jpg" alt="Woman scanning QR code poster" className="w-full h-auto" />
                      )}
                      {step.number === 4 && (
                        <img src="/images/Analytics v.03.jpg" alt="Analytics and tracking" className="w-full h-auto" />
                      )}
                    </div>
                  </div>
                </div>

                {index !== steps.length - 1 && (
                  <div className="lg:hidden absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-gray-300">
                    <ArrowRight className="w-6 h-6 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <Link href="/auth/signup">
              <Button className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-brand-teal-600 rounded-full hover:bg-brand-teal-700 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-teal-500">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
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
