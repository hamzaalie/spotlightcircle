import { PublicNav } from "@/components/public/PublicNav"
import { PublicFooter } from "@/components/public/PublicFooter"
import { Clock, BarChart3, ShieldCheck } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-brand-teal-50 to-brand-gold-50">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(74, 144, 164, 0.15) 2px, transparent 2px)',
          backgroundSize: '50px 50px'
        }}></div>
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-brand-teal-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold-200/30 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-8">
              <span className="text-xs font-semibold text-brand-teal-400 bg-brand-teal-500/10 px-5 py-2.5 rounded-full border border-brand-teal-500/30 uppercase tracking-wider">
                About Us
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              Built by Professionals,
              <br />
              <span className="text-brand-teal-600">for Professionals</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Opening Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Great referrals don’t happen by accident — they happen between people who genuinely trust each other.
            </p>
            <p>
              We built this because we kept watching talented professionals struggle to maintain the relationships that matter most to their work. Not from lack of care, but lack of the right tools.
            </p>
            <p>
              The old options never quite fit. Rigid networking groups demanded your time whether it was working or not. Spreadsheets and follow-up reminders were a patchwork at best. Neither was built for the way real professional relationships actually grow.
            </p>
            <p>
              This is something different. A simpler, more human way to build and sustain the referral relationships that move your career — and other people’s careers — forward.
            </p>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            The Problem with the "Status Quo"
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Traditional networking is often more about the "meet-and-greet" than the actual
            result. It requires your most valuable asset—your time—without offering a clear,
            automated way to track the trust you've built.
          </p>
        </div>
      </section>

      {/* The Spotlight Answer */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            The Spotlight Answer
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-12">
            Spotlight Circles is the platform I wish existed when I was building my own
            network. It isn't a social club; it's a high-performance utility designed to
            automate the warm introduction between trusted partners.
          </p>

          <p className="text-xl font-semibold text-gray-900 mb-8">We prioritize:</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-brand-teal-500 flex items-center justify-center mx-auto mb-5">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Asynchronous Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                No weekly meetings. Your circle works for you 24/7.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-brand-teal-500 flex items-center justify-center mx-auto mb-5">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Data-Driven Trust</h3>
              <p className="text-gray-600 leading-relaxed">
                Real-time tracking of every referral and interaction.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-brand-teal-500 flex items-center justify-center mx-auto mb-5">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Privacy First</h3>
              <p className="text-gray-600 leading-relaxed">
                Your data is never sold, and your circle is private and invite-only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
            If you're a professional who believes in the power of relationships but values
            your time, I built this for you.
          </p>
          <div className="mt-12">
            <a
              href="/auth/signup"
              className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-brand-gold-400 hover:bg-brand-gold-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Start Your Circle
            </a>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}

