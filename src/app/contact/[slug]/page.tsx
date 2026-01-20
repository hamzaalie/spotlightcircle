"use client"

import { useState, useEffect, Suspense } from "react"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, CheckCircle, Mail, Users } from "lucide-react"
import Link from "next/link"

function ContactContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const slug = params.slug as string
  const contactType = searchParams.get("type") || "client"
  
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [professional, setProfessional] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    async function loadProfessional() {
      try {
        const res = await fetch(`/api/directory/profile/${slug}`)
        if (!res.ok) {
          throw new Error("Professional not found")
        }
        const data = await res.json()
        setProfessional(data.profile)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadProfessional()
  }, [slug])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch("/api/contact-professional", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          professionalSlug: slug,
          contactType,
          ...formData,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to send message")
      }

      setSubmitted(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-teal-50 to-brand-gold-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-brand-teal-600" />
              <span className="ml-2">Loading...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error && !professional) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-teal-50 to-brand-gold-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{error}</p>
            <Link href="/directory">
              <Button className="w-full">Back to Directory</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-teal-50 to-brand-gold-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Message Sent!</CardTitle>
            <CardDescription>
              {contactType === "client" 
                ? `${professional?.firstName} ${professional?.lastName} will receive your message and get back to you soon.`
                : `Your partnership request has been sent to ${professional?.firstName} ${professional?.lastName}.`
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href={`/p/${slug}`}>
              <Button variant="outline" className="w-full">
                Back to Profile
              </Button>
            </Link>
            <Link href="/directory">
              <Button className="w-full bg-brand-teal-600 hover:bg-brand-teal-700">
                Browse More Professionals
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-teal-50 to-brand-gold-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              contactType === "client" ? "bg-blue-100" : "bg-brand-teal-100"
            }`}>
              {contactType === "client" ? (
                <Mail className={`h-6 w-6 text-blue-600`} />
              ) : (
                <Users className={`h-6 w-6 text-brand-teal-600`} />
              )}
            </div>
            <div>
              <CardTitle>
                {contactType === "client" ? "Contact Professional" : "Request Partnership"}
              </CardTitle>
              <CardDescription>
                Reaching out to {professional?.firstName} {professional?.lastName}
                {professional?.companyName && ` at ${professional.companyName}`}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Smith"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Your Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">
                {contactType === "client" ? "How can they help you?" : "Tell them about yourself"}
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={
                  contactType === "client"
                    ? "Describe what services you're looking for..."
                    : "Share your profession and why you'd like to connect..."
                }
                rows={4}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Link href={`/p/${slug}`} className="flex-1">
                <Button type="button" variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
              <Button 
                type="submit" 
                disabled={submitting}
                className={`flex-1 ${
                  contactType === "client" 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "bg-brand-teal-600 hover:bg-brand-teal-700"
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function ContactProfessionalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-brand-teal-50 to-brand-gold-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand-teal-600" />
      </div>
    }>
      <ContactContent />
    </Suspense>
  )
}
