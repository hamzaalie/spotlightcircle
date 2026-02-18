"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, Loader2, FileImage, Printer, Users, AlertTriangle } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { OrderPrintModal } from "./OrderPrintModal"

interface PartnerInfo {
  id: string
  name: string
  profession: string
  companyName: string | null
  photo: string | null
  city: string
  state: string | null
  profileUrl: string
  qrCode: string | null
}

interface PosterData {
  profile: {
    firstName: string
    lastName: string
    profession: string
    companyName: string | null
    phone: string | null
    website: string | null
    email: string
    photo: string | null
    city: string
    state: string | null
  }
  partners: PartnerInfo[]
  qrCode: string | null
  profileUrl: string
}

interface AvailablePartner {
  id: string
  name: string
  profession: string
  photo: string | null
}

export default function PosterGenerator() {
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [posterData, setPosterData] = useState<PosterData | null>(null)
  const [allPartners, setAllPartners] = useState<AvailablePartner[]>([])
  const [selectedPartnerIds, setSelectedPartnerIds] = useState<string[]>([])
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [posterImageUrl, setPosterImageUrl] = useState("")
  const posterRef = useRef<HTMLDivElement>(null)

  const MIN_PARTNERS = 4
  const MAX_PARTNERS = 10

  const generatePosterData = async (partnerIds?: string[]) => {
    setLoading(true)
    try {
      const res = await fetch("/api/poster/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedPartnerIds: partnerIds || selectedPartnerIds,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setPosterData(data.posterData)
        setAllPartners(data.allPartners || [])
        // Auto-select all partners on first load
        if (!partnerIds && selectedPartnerIds.length === 0 && data.allPartners) {
          const ids = data.allPartners.slice(0, MAX_PARTNERS).map((p: AvailablePartner) => p.id)
          setSelectedPartnerIds(ids)
        }
      } else {
        alert(data.error || "Failed to generate poster")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Failed to generate poster")
    } finally {
      setLoading(false)
    }
  }

  const togglePartner = (id: string) => {
    setSelectedPartnerIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(pid => pid !== id)
      }
      if (prev.length >= MAX_PARTNERS) return prev
      return [...prev, id]
    })
  }

  const handleUpdatePreview = () => {
    generatePosterData(selectedPartnerIds)
  }

  const downloadPoster = async (format: "png" | "pdf") => {
    if (!posterRef.current) return

    setGenerating(true)
    try {
      const posterElement = posterRef.current
      const clone = posterElement.cloneNode(true) as HTMLElement
      clone.style.position = 'absolute'
      clone.style.left = '-9999px'
      clone.style.width = '2550px'
      clone.style.height = '3300px'
      clone.style.maxWidth = '2550px'
      clone.style.transform = 'none'
      document.body.appendChild(clone)

      const images = clone.getElementsByTagName('img')
      await Promise.all(
        Array.from(images).map(img => {
          if (img.complete) return Promise.resolve()
          return new Promise((resolve) => {
            img.onload = resolve
            img.onerror = resolve
          })
        })
      )

      const canvas = await html2canvas(clone, {
        scale: 1,
        width: 2550,
        height: 3300,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
        allowTaint: true,
      })

      document.body.removeChild(clone)

      if (format === "png") {
        const link = document.createElement("a")
        link.download = `referral-poster-${Date.now()}.png`
        link.href = canvas.toDataURL("image/png")
        link.click()
      } else {
        const imgData = canvas.toDataURL("image/png")
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "in",
          format: "letter",
        })
        pdf.addImage(imgData, "PNG", 0, 0, 8.5, 11)
        pdf.save(`referral-poster-${Date.now()}.pdf`)
      }
    } catch (error) {
      console.error("Download error:", error)
      alert("Failed to download poster")
    } finally {
      setGenerating(false)
    }
  }

  const orderPrint = async () => {
    if (!posterRef.current) return

    setGenerating(true)
    try {
      const posterElement = posterRef.current
      const clone = posterElement.cloneNode(true) as HTMLElement
      clone.style.position = 'absolute'
      clone.style.left = '-9999px'
      clone.style.width = '2550px'
      clone.style.height = '3300px'
      clone.style.maxWidth = '2550px'
      clone.style.transform = 'none'
      document.body.appendChild(clone)

      const images = clone.getElementsByTagName('img')
      await Promise.all(
        Array.from(images).map(img => {
          if (img.complete) return Promise.resolve()
          return new Promise((resolve) => {
            img.onload = resolve
            img.onerror = resolve
          })
        })
      )

      const canvas = await html2canvas(clone, {
        scale: 1,
        width: 2550,
        height: 3300,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
        allowTaint: true,
      })

      document.body.removeChild(clone)

      const imageData = canvas.toDataURL("image/png")
      setPosterImageUrl(imageData)
      setShowOrderModal(true)
    } catch (error) {
      console.error("Print preparation error:", error)
      alert("Failed to prepare print file")
    } finally {
      setGenerating(false)
    }
  }

  useEffect(() => {
    generatePosterData()
  }, [])

  const canGenerate = selectedPartnerIds.length >= MIN_PARTNERS && selectedPartnerIds.length <= MAX_PARTNERS

  return (
    <div className="space-y-6">
      {/* Partner Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Select Partners for Poster
          </CardTitle>
          <CardDescription>
            Choose which partners to feature on your poster. 
            We recommend a minimum of {MIN_PARTNERS} partners with a maximum of {MAX_PARTNERS}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {allPartners.length < MIN_PARTNERS && (
            <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-800">Not Enough Partners</p>
                <p className="text-sm text-yellow-700">
                  We recommend a minimum of {MIN_PARTNERS} active partners to create a poster. 
                  You currently have {allPartners.length}. Invite more partners to get started!
                </p>
              </div>
            </div>
          )}

          {allPartners.length >= MIN_PARTNERS && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {allPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedPartnerIds.includes(partner.id)
                        ? "border-brand-teal-500 bg-brand-teal-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => togglePartner(partner.id)}
                  >
                    <Checkbox
                      checked={selectedPartnerIds.includes(partner.id)}
                      onCheckedChange={() => togglePartner(partner.id)}
                      disabled={!selectedPartnerIds.includes(partner.id) && selectedPartnerIds.length >= MAX_PARTNERS}
                    />
                    <div className="flex items-center gap-3 flex-1">
                      {partner.photo ? (
                        <img src={partner.photo} alt={partner.name} className="w-10 h-10 rounded-full object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-brand-teal-100 flex items-center justify-center">
                          <span className="text-sm font-bold text-brand-teal-600">
                            {partner.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-sm">{partner.name}</p>
                        <p className="text-xs text-gray-500">{partner.profession}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-gray-500">
                  {selectedPartnerIds.length} of {MAX_PARTNERS} selected
                  {selectedPartnerIds.length < MIN_PARTNERS && (
                    <span className="text-yellow-600 ml-2">(need at least {MIN_PARTNERS})</span>
                  )}
                </p>
                <Button
                  onClick={handleUpdatePreview}
                  disabled={loading || !canGenerate}
                  className="bg-brand-gold-400 hover:bg-brand-gold-500"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileImage className="h-4 w-4 mr-2" />
                      Update Preview
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Preview */}
      {posterData && canGenerate && (
        <Card>
          <CardHeader>
            <CardTitle>Poster Preview</CardTitle>
            <CardDescription>
              Preview your poster before downloading. Each partner includes their QR code and profile link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-4">
              {/* Poster Preview */}
              <div
                ref={posterRef}
                className="w-full max-w-2xl aspect-[8.5/11] bg-white border-2 border-gray-200 shadow-lg overflow-hidden"
              >
                <PosterTemplate data={posterData} />
              </div>

              {/* Download Buttons */}
              <div className="flex flex-wrap gap-3 justify-center">
                <Button
                  onClick={() => downloadPoster("png")}
                  disabled={generating}
                  variant="outline"
                >
                  {generating ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  Download PNG
                </Button>
                <Button
                  onClick={() => downloadPoster("pdf")}
                  disabled={generating}
                  variant="outline"
                >
                  {generating ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  Download PDF
                </Button>
                <Button
                  onClick={orderPrint}
                  disabled={generating}
                  className="bg-brand-gold-400 hover:bg-brand-gold-500 text-white"
                >
                  {generating ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Printer className="h-4 w-4 mr-2" />
                  )}
                  Order Print via Artelo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Order Print Modal */}
      {posterImageUrl && (
        <OrderPrintModal
          open={showOrderModal}
          onClose={() => setShowOrderModal(false)}
          posterImageUrl={posterImageUrl}
        />
      )}
    </div>
  )
}

// Single poster template with partner QR codes and profile URLs
function PosterTemplate({ data }: { data: PosterData }) {
  const personName = `${data.profile.firstName} ${data.profile.lastName}`
  const partners = data.partners.slice(0, 10)

  return (
    <div className="h-full bg-white px-6 py-6 flex flex-col items-center justify-start">
      {/* Title Section */}
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-[#0A2540] mb-2">
          Trusted Referral Partners of<br />{data.profile.companyName || personName}
        </h2>
        <p className="text-sm text-gray-700">
          These professionals are part of our extended care network &ndash;<br />providers we trust and recommend for our clients and families.
        </p>
      </div>

      {/* Partner Cards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4 w-full max-w-3xl">
        {partners.map((partner, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-row min-h-[120px]">
            {/* Photo - Left side */}
            <div className="w-24 h-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              {partner.photo ? (
                <img src={partner.photo} alt={partner.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-14 h-14 bg-gray-300 rounded flex items-center justify-center">
                  <span className="text-gray-600 font-bold text-lg">
                    {partner.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            {/* Info - Right side */}
            <div className="p-2 flex-1 flex flex-col justify-center">
              <h3 className="font-bold text-gray-900 text-xs mb-0.5 leading-tight">{partner.name}</h3>
              {partner.companyName && (
                <p className="text-[10px] font-medium text-gray-700 mb-0.5 leading-tight">{partner.companyName}</p>
              )}
              <div className="bg-gray-50 px-1.5 py-0.5 rounded mb-0.5">
                <p className="text-[10px] text-gray-600 leading-tight">{partner.profession}</p>
              </div>
              {(partner.city || partner.state) && (
                <p className="text-[10px] text-gray-500 leading-tight">
                  {partner.city && partner.state ? `${partner.city}, ${partner.state}` : partner.city || partner.state}
                </p>
              )}
              {/* Partner QR code and URL */}
              <div className="flex items-center gap-1 mt-1">
                {partner.qrCode && (
                  <img src={partner.qrCode} alt="QR" className="w-10 h-10" />
                )}
                <span className="text-[8px] text-gray-400 break-all leading-tight">{partner.profileUrl}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Why We Refer Section */}
      <div className="mb-4 w-full max-w-3xl text-left">
        <h2 className="text-base font-bold text-[#0A2540] mb-1">Why We Refer</h2>
        <p className="text-xs text-gray-700 leading-relaxed">
          We only recommend professionals we <span className="font-semibold">personally</span> know and trust.
          These aren&apos;t paid placements &mdash; just great people who do great work.
        </p>
      </div>

      {/* Main QR Code Section */}
      {data.qrCode && (
        <div className="w-full max-w-3xl flex items-center justify-between mt-auto">
          <div className="flex flex-col items-start">
            <p className="text-xs text-gray-700 mb-1 max-w-xs">
              To reach our Referral Partners, scan the QR code or enter the link below
            </p>
            <span className="text-[10px] text-gray-600">{data.profileUrl}</span>
          </div>
          <div className="bg-white p-2 border border-gray-300 rounded">
            <img src={data.qrCode} alt="QR Code" className="w-20 h-20" />
          </div>
        </div>
      )}
    </div>
  )
}
