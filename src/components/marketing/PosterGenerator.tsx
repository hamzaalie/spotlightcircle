"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Loader2, Printer } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { OrderPrintModal } from "./OrderPrintModal"

interface PosterGeneratorProps {
  profileUrl: string
  qrCodeUrl: string | null
  referralSlug: string
}

export default function PosterGenerator({ profileUrl, qrCodeUrl, referralSlug }: PosterGeneratorProps) {
  const [generating, setGenerating] = useState(false)
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [posterImageUrl, setPosterImageUrl] = useState("")
  const posterRef = useRef<HTMLDivElement>(null)

  const captureHighRes = async (): Promise<HTMLCanvasElement> => {
    if (!posterRef.current) throw new Error("Poster ref not available")

    const posterElement = posterRef.current
    const clone = posterElement.cloneNode(true) as HTMLElement
    clone.style.position = "absolute"
    clone.style.left = "-9999px"
    clone.style.width = "2550px"
    clone.style.height = "3300px"
    clone.style.maxWidth = "2550px"
    clone.style.transform = "none"
    document.body.appendChild(clone)

    const images = clone.getElementsByTagName("img")
    await Promise.all(
      Array.from(images).map((img) => {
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
    return canvas
  }

  const downloadPoster = async (format: "png" | "pdf") => {
    setGenerating(true)
    try {
      const canvas = await captureHighRes()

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
    setGenerating(true)
    try {
      const canvas = await captureHighRes()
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

  return (
    <div className="space-y-6">
      {/* Poster Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Your Poster</CardTitle>
          <p className="text-sm text-gray-600">
            This poster includes your personal QR code and profile link. Clients can scan to see your trusted referral partners.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-6">
            {/* Poster Preview */}
            <div
              ref={posterRef}
              className="w-full max-w-2xl aspect-[8.5/11] bg-white border-2 border-gray-200 shadow-lg overflow-hidden relative"
            >
              {/* Base poster image */}
              <img
                src="/images/Poster%20Final%20v.02.png"
                alt="Referral Poster"
                className="w-full h-full object-contain"
              />

              {/* QR Code overlay - positioned at bottom-right area of poster */}
              {qrCodeUrl && (
                <div className="absolute bottom-[6%] right-[5%] w-[14%] aspect-square bg-white p-[2px] rounded">
                  <img
                    src={qrCodeUrl}
                    alt="Your QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Profile URL overlay - positioned near bottom */}
              <div className="absolute bottom-[3.5%] right-[3%] w-[20%] text-center">
                <span className="text-[0.55vw] text-gray-700 font-medium leading-tight break-all">
                  {profileUrl}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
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
