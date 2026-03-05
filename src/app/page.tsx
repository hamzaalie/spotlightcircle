"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PublicNav } from "@/components/public/PublicNav"
import { PublicFooter } from "@/components/public/PublicFooter"
import {
  Users,
  Brain,
  TrendingUp,
  Shield,
  Zap,
  Target,
  ArrowRight,
  CheckCircle2,
  Building2,
  BarChart3,
  Clock,
  UserCheck,
  Star,
  Send,
  Home,
  Briefcase,
  GraduationCap,
  Heart,
  Smartphone,
  DollarSign,
  Award,
  Globe,
  UserPlus,
  Share2,
} from "lucide-react"

export default function HomePage() {
  const [animationStarted, setAnimationStarted] = useState(false)

  // Start animation after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setAnimationStarted(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const circleProfessionals = [
    { img: "/landing-page/images/Insurance agent.png", label: "Insurance Agent" },
    { img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80", label: "Dentist" },
    { img: "/landing-page/images/realtor.png", label: "Realtor" },
    { img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80", label: "Veterinarian" },
    { img: "/landing-page/images/interior designer.jpg", label: "Interior Designer" },
    { img: "/landing-page/images/Hair stylist.jpg", label: "Hair Stylist" },
  ]

  // Rotating professionals for the animation section
  const [currentProfessionalIndex, setCurrentProfessionalIndex] = useState(0)
  const rotatingSampleProfessionals = [
    { name: "Dr. Sarah Chen", title: "Dentist", referralsSent: 47, referralsReceived: 52, icon: Heart },
    { name: "Maria ", title: "Interior Designer", referralsSent: 38, referralsReceived: 41, icon: Home },
    { name: "James Miller", title: "Insurance Agent", referralsSent: 55, referralsReceived: 49, icon: Shield },
  ]

  // Rotate through professionals every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProfessionalIndex((prev) => (prev + 1) % rotatingSampleProfessionals.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const sectors = [
    { icon: Briefcase, label: "Real Estate", count: 12 },
    { icon: DollarSign, label: "Finance", count: 8 },
    { icon: Shield, label: "Insurance", count: 6 },
    { icon: Heart, label: "Health", count: 10 },
    { icon: GraduationCap, label: "Education", count: 7 },
    { icon: Smartphone, label: "Technology", count: 9 },
    { icon: Home, label: "Home Services", count: 5 },
    { icon: Globe, label: "Travel", count: 4 },
  ]

  const steps = [
    {
      icon: UserCheck,
      number: 1,
      title: "Create Your Profile",
      tasks: [
        "Add a short bio",
        "Describe your services",
        "Provide a list of trusted referral partners"
      ],
      result: "Your profile is created",
    },
    {
      icon: Send,
      number: 2,
      title: "Invite Your Referral Partners",
      tasks: [
        "We notify your referral partners",
        "They create their own profile"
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
        "Create a QR code/Referral Link to include in marketing material"
      ],
      result: "Clients access your circle",
    },
    {
      icon: CheckCircle2,
      number: 4,
      title: "Clients Choose, We Track",
      tasks: [
        "Clients click a link or scan a code",
        "We track every referral"
      ],
      result: "Both parties are notified",
    },
  ]

  const testimonials = [
    {
      name: "Dr. Emily Carter",
      role: "Dentist",
      company: "Smile Dental Care",
      content:
        "Spotlight Circles has transformed how I connect with clients. The referrals from my network are high-quality and perfectly aligned with my practice.",
      rating: 5,
    },
    {
      name: "Ahmed Khan",
      role: "Real Estate Agent",
      company: "Prime Realty Group",
      content:
        "Building my referral circle was effortless. I've seen a 40% increase in qualified leads without spending a dime on advertising.",
      rating: 5,
    },
    {
      name: "Sophia Laurent",
      role: "Attorney",
      company: "Laurent Legal Services",
      content:
        "The platform makes it easy to track referrals and stay connected with my professional network. It's been invaluable for growing my practice.",
      rating: 5,
    },
  ]



  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* Hero Section - Split Layout */}
      <section className="relative pt-28 lg:pt-36 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left - Headline & CTA */}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Grow Your Business Through Trusted Referral Circles
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                Spotlight Circles, a digital referral network that connects trusted, non-competing professionals
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="px-8 py-6 bg-brand-teal-600 hover:bg-brand-teal-700 text-white rounded-full font-bold text-lg shadow-xl"
                  >
                    Build Your Circle
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button
                    size="lg"
                    variant="outline"
                    className="px-8 py-6 rounded-full font-bold text-lg border-2 border-gray-300 hover:border-gray-400"
                  >
                    How It Works
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right - The Power of Circles Video */}
            <div className="rounded-2xl overflow-hidden shadow-xl bg-black">
              <video
                className="w-full h-auto"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/images/circles V5.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Built Around the Clients You Already Serve */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12">
            Built Around the Clients You Already Serve
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed">
              Spotlight Circles turns your existing client relationships into a shared growth network.
            </p>
            <div className="bg-gray-200 rounded-2xl p-8">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-gray-700 mt-1">○</span>
                  <span className="text-lg text-gray-900">You invite trusted professionals.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-700 mt-1">○</span>
                  <span className="text-lg text-gray-900">They do the same.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-700 mt-1">○</span>
                  <span className="text-lg text-gray-900">Your clients gain access to vetted recommendations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-700 mt-1">○</span>
                  <span className="text-lg text-gray-900">You receive reciprocal referrals in return.</span>
                </li>
              </ul>
            </div>
          </div>


        </div>
      </section>

      {/* Hero Banner Section - COMMENTED OUT
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-gradient-to-br from-brand-teal-50 to-brand-gold-50">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(74, 144, 164, 0.15) 2px, transparent 2px)',
          backgroundSize: '50px 50px'
        }}></div>

        <div className="absolute top-20 left-20 w-32 h-32 bg-brand-teal-200/40 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-40 w-48 h-48 bg-brand-gold-200/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-brand-teal-100/40 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-8">
                <span className="text-xs font-semibold text-brand-teal-600 bg-brand-teal-500/10 px-5 py-2.5 rounded-full border border-brand-teal-500/30 uppercase tracking-wider">
                  A Professional Networking Platform
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-5 leading-tight">
                Grow Your Revenues
                <br />
                by <span className="text-brand-teal-600">Creating a Circle</span>
                <br />
                <span className="text-brand-teal-600">of Trusted Professionals</span>
              </h1>

              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Generate referrals through trusted, non-competing partners – without the cost of expensive advertising.
              </p>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 max-w-lg shadow-lg transition-all duration-500">
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-teal-500 to-brand-teal-600 flex items-center justify-center flex-shrink-0">
                      {(() => {
                        const CurrentIcon = rotatingSampleProfessionals[currentProfessionalIndex].icon
                        return <CurrentIcon className="w-7 h-7 text-white" />
                      })()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {rotatingSampleProfessionals[currentProfessionalIndex].name}
                      </h3>
                      <p className="text-brand-teal-600 font-semibold text-sm">
                        {rotatingSampleProfessionals[currentProfessionalIndex].title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pl-6 border-l border-gray-200">
                    <div className="text-center">
                      <div className="text-xl font-bold text-brand-teal-600">
                        {rotatingSampleProfessionals[currentProfessionalIndex].referralsSent}
                      </div>
                      <div className="text-xs text-gray-600 whitespace-nowrap">Referrals Sent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-brand-gold-600">
                        {rotatingSampleProfessionals[currentProfessionalIndex].referralsReceived}
                      </div>
                      <div className="text-xs text-gray-600 whitespace-nowrap">Referrals Received</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="text-base px-10 py-6 bg-brand-gold-400 hover:bg-brand-gold-500 text-white shadow-2xl shadow-brand-gold-400/50 rounded-full font-semibold transition-all hover:scale-105"
                  >
                    Create Your Circle
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative h-[450px] lg:h-[550px] flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {circleProfessionals.map((_, index) => {
                  const angle = (index * 360) / 6 - 90
                  const radian = (angle * Math.PI) / 180
                  const lineLengthFactor = 35
                  const x2 = 50 + Math.cos(radian) * lineLengthFactor
                  const y2 = 50 + Math.sin(radian) * lineLengthFactor
                  return (
                    <line
                      key={index}
                      x1="50%"
                      y1="50%"
                      x2={`${x2}%`}
                      y2={`${y2}%`}
                      stroke="#cbd5e1"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      style={{
                        opacity: animationStarted ? 1 : 0,
                        transition: 'opacity 0.5s ease-out',
                        transitionDelay: `${800 + index * 100}ms`,
                      }}
                    />
                  )
                })}
              </svg>

              {circleProfessionals.map((professional, index) => {
                const angle = (index * 360) / 6
                const radius = 180
                const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius
                const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius

                return (
                  <div
                    key={index}
                    className="absolute z-10 transition-all duration-1000 ease-out"
                    style={{
                      transform: animationStarted
                        ? `translate(${x}px, ${y}px) scale(1)`
                        : `translate(0px, 0px) scale(0.5)`,
                      opacity: animationStarted ? 1 : 0,
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <div className="bg-white p-1.5 rounded-full shadow-xl transition-all hover:scale-110 hover:shadow-2xl cursor-pointer w-20 h-20 lg:w-24 lg:h-24">
                        <div className="w-full h-full rounded-full overflow-hidden">
                          <img 
                            src={professional.img} 
                            alt={professional.label}
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-gray-700 mt-2 whitespace-nowrap">{professional.label}</span>
                    </div>
                  </div>
                )
              })}

              <div 
                className="absolute z-20 bg-white rounded-full shadow-2xl p-2 transition-all duration-1000 w-28 h-28 lg:w-36 lg:h-36"
                style={{
                  opacity: animationStarted ? 1 : 0,
                  transform: animationStarted ? 'scale(1)' : 'scale(0)',
                  transitionDelay: '600ms',
                }}
              >
                <div className="w-full h-full rounded-full overflow-hidden relative border-4 border-white">
                  <img 
                    src="/landing-page/images/Center photo.png" 
                    alt="Host" 
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-brand-teal-200 animate-ping opacity-20 -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      END Hero Banner Section - COMMENTED OUT */}

      {/* Homepage Video Section */}
      <section className="relative pt-16 pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-2xl md:text-3xl font-bold text-gray-900">
              The circle grows. So does your reach.
            </p>
          </div>

          {/* Large Homepage Video */}
          <div className="rounded-[2rem] overflow-hidden shadow-xl max-w-6xl mx-auto bg-black">
            <video 
              className="w-full h-auto"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/images/Homepage video 3.5.26.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Spotlight Circles vs. Traditional Networking */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12">
            <span className="text-brand-teal-600">Spotlight Circles</span> vs. Traditional Networking
          </h2>

          <div className="grid grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            {/* Column Headers */}
            <div className="bg-brand-teal-600 px-6 py-4 text-center">
              <h3 className="text-lg md:text-xl font-bold text-white">Spotlight Circles</h3>
            </div>
            <div className="bg-gray-700 px-6 py-4 text-center">
              <h3 className="text-lg md:text-xl font-bold text-white">Networking Groups</h3>
            </div>

            {/* Row 1 */}
            <div className="flex items-center gap-3 px-6 py-4 bg-brand-teal-50 border-b border-brand-teal-100">
              <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0" />
              <span className="font-semibold text-gray-900">No Meetings</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span className="font-semibold text-gray-900">Weekly Meetings</span>
            </div>

            {/* Row 2 */}
            <div className="flex items-center gap-3 px-6 py-4 bg-brand-teal-50 border-b border-brand-teal-100">
              <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0" />
              <span className="font-semibold text-gray-900">Automated Referrals</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span className="font-semibold text-gray-900">Manual Referrals</span>
            </div>

            {/* Row 3 */}
            <div className="flex items-center gap-3 px-6 py-4 bg-brand-teal-50 border-b border-brand-teal-100">
              <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0" />
              <span className="font-semibold text-gray-900">Digital Tracking</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span className="font-semibold text-gray-900">Time Intensive</span>
            </div>

            {/* Row 4 */}
            <div className="flex items-center gap-3 px-6 py-4 bg-brand-teal-50 border-b border-brand-teal-100">
              <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0" />
              <span className="font-semibold text-gray-900">No Advertising Spend</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span className="font-semibold text-gray-900">Expensive Dues &amp; Fees</span>
            </div>

            {/* Row 5 */}
            <div className="flex items-center gap-3 px-6 py-4 bg-brand-teal-50">
              <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0" />
              <span className="font-semibold text-gray-900">Trusted Professionals</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-gray-50">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              <span className="font-semibold text-gray-900">Cold Networking</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Background decoration - Subtle gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-teal-500/5 blur-3xl"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-brand-gold-500/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              How Spotlight Circles Works
            </h3>
            <p className="text-xl text-gray-700 font-medium leading-relaxed">
              A simple framework designed to help you connect, grow, and succeed effortlessly.
            </p>
          </div>

          {/* Steps Container - 2x2 Grid */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-5xl mx-auto">

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex flex-col group">

                  {/* Content Card */}
                  <div className="flex-1 w-full bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col relative">
                    
                    {/* Number Badge in Top Left */}
                    <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-brand-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-lg border-4 border-white">
                      {step.number}
                    </div>
                    
                    <h4 className="text-xl font-bold text-gray-900 mb-4 mt-2">
                      {step.title}
                    </h4>
                    
                    {/* Tasks List */}
                    <ul className="space-y-3 mb-6 flex-1">
                      {step.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-start gap-3 text-base text-gray-700">
                          <CheckCircle2 className="w-6 h-6 text-brand-teal-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug font-bold text-gray-900 text-base">{task}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Image Display */}
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <div className="rounded-lg overflow-hidden">
                        {step.number === 1 && (
                          <img 
                            src="/images/woman at computer.jpg" 
                            alt="Woman at computer with Spotlight Circles"
                            className="w-full h-auto"
                          />
                        )}
                        {step.number === 2 && (
                          <img 
                            src="/images/Woman thinking about Referrals v02.jpg" 
                            alt="Woman thinking about referrals"
                            className="w-full h-auto"
                          />
                        )}
                        {step.number === 3 && (
                          <img 
                            src="/images/woman scanning - poster v.02.jpg" 
                            alt="Woman scanning QR code poster"
                            className="w-full h-auto"
                          />
                        )}
                        {step.number === 4 && (
                          <img 
                            src="/images/Analytics v.03.jpg" 
                            alt="Analytics and tracking"
                            className="w-full h-auto"
                          />
                        )}
                      </div>
                    </div>
                    
                  </div>

                  {/* Mobile Connector Arrow */}
                  {index !== steps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-gray-300">
                      <ArrowRight className="w-6 h-6 rotate-90" />
                    </div>
                  )}
                </div>
              );
            })}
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
              We've streamlined the process to ensure seamless connections and reliable results.
            </p>
          </div>

          {/* Steps Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            
            {/* Step 1 - Get Recommendations */}
            <div className="relative flex flex-col items-center text-center group">
              
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gray-100 z-0">
                <div className="absolute right-0 -top-1.5 text-gray-200">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Icon Container */}
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <Users className="w-10 h-10 text-brand-teal-600" />
                </div>
                {/* Step Number Bubble */}
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">
                  1
                </div>
              </div>

              {/* Text Content */}
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">
                  Get Recommendations
                </h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">
                  Receive referrals from a trusted professional within your network.
                </p>
              </div>

              {/* Mobile Connector (Arrow Down) */}
              <div className="md:hidden mt-8 text-gray-300">
                <ArrowRight className="w-6 h-6 rotate-90" />
              </div>
            </div>

            {/* Step 2 - Client Chooses */}
            <div className="relative flex flex-col items-center text-center group">
              
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gray-100 z-0">
                <div className="absolute right-0 -top-1.5 text-gray-200">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Icon Container */}
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <CheckCircle2 className="w-10 h-10 text-brand-teal-600" />
                </div>
                {/* Step Number Bubble */}
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">
                  2
                </div>
              </div>

              {/* Text Content */}
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">
                  Client Chooses
                </h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">
                  Select a provider based on your specific needs and preferences.
                </p>
              </div>

              {/* Mobile Connector (Arrow Down) */}
              <div className="md:hidden mt-8 text-gray-300">
                <ArrowRight className="w-6 h-6 rotate-90" />
              </div>
            </div>

            {/* Step 3 - Receive Notifications */}
            <div className="relative flex flex-col items-center text-center group">
              
              {/* Icon Container */}
              <div className="relative z-10 mb-6 transition-transform duration-300 group-hover:scale-110">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-teal-50 shadow-xl flex items-center justify-center group-hover:border-brand-teal-100 group-hover:shadow-brand-teal-200/50 transition-all duration-300">
                  <Send className="w-10 h-10 text-brand-teal-600" />
                </div>
                {/* Step Number Bubble */}
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm border-2 border-white">
                  3
                </div>
              </div>

              {/* Text Content */}
              <div className="relative z-10 max-w-xs">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-teal-700 transition-colors">
                  Receive Notifications
                </h3>
                <p className="text-gray-900 leading-relaxed font-bold text-lg">
                  Both you and the provider get notified instantly to start the connection.
                </p>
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

