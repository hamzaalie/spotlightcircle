"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-brand-teal-400 transition-all shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-start justify-between gap-4"
      >
        <h3 className="text-lg font-bold text-gray-900 flex-1">{question}</h3>
        <ChevronDown
          className={`w-5 h-5 text-brand-teal-400 flex-shrink-0 mt-1 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-6">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

const faqs = [
  {
    question: "How does Spotlight Circles work?",
    answer:
      "Create your profile, invite trusted non-competing professionals to join your circle, and share your referral link with clients. When clients need services, they can choose from your trusted circle, and both parties get notified.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Spotlight Circles offers flexible pricing plans to match your needs. Check out our pricing page to find the plan that's right for you.",
  },
  {
    question: "What types of professionals can join?",
    answer:
      "Any service-based professional can join—dentists, real estate agents, attorneys, insurance agents, interior designers, hair stylists, and more. The key is building a circle of non-competing professionals.",
  },
  {
    question: "How do I track my referrals?",
    answer:
      "Our platform automatically tracks when clients click your referral links or scan QR codes. You'll receive real-time notifications and can view detailed analytics in your dashboard.",
  },
  {
    question: "Why is there a setup fee?",
    answer:
      "The $9.95 setup fee ensures we attract serious professionals who are committed to building quality partnerships. This investment helps maintain a high-quality network and covers onboarding, verification, and platform access.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes! You can cancel your subscription at any time through the billing portal. You'll continue to have access until the end of your current billing period.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express, Discover) through our secure payment processor, Stripe.",
  },
  {
    question: "How many referrals can I send/receive?",
    answer:
      "Unlimited! There are no limits on the number of partners you can invite or referrals you can exchange. The more you engage, the more value you get.",
  },
]

export function FAQSection() {
  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <FAQItem key={index} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  )
}
