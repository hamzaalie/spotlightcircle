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
}

export default function PosterGenerator({ profileUrl, qrCodeUrl }: PosterGeneratorProps) {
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
        const pdfWidth = 8.5
        const pdfHeight = (canvas.height / canvas.width) * pdfWidth
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, Math.min(pdfHeight, 11))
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
            {/* Poster Preview - 3 sections stitched together */}
            <div
              ref={posterRef}
              className="w-full max-w-2xl bg-white border-2 border-gray-200 shadow-lg overflow-hidden"
            >
              {/* Part 1: Static top section */}
              <img
                src="/images/Poster%20Final%20v.02%20part%201.png"
                alt="Poster top section"
                className="w-full block"
                draggable={false}
              />

              {/* Part 2: Dynamic QR code section - matches the original poster design */}
              <div
                className="w-full"
                style={{
                  backgroundColor: "#f5f0e8",
                }}
              >
                <div className="flex items-center justify-between px-[6%] py-[3%]">
                  {/* Left side: Text */}
                  <div style={{ width: "28%" }}>
                    <p
                      className="leading-tight"
                      style={{
                        color: "#c8922a",
                        fontSize: "clamp(0.6rem, 1.3vw, 1rem)",
                        fontWeight: 600,
                        lineHeight: 1.35,
                      }}
                    >
                      Scan the QR Code or visit the link below to see our full list of Trusted Referral Partners
                    </p>
                  </div>

                  {/* Center: QR Code with shadow */}
                  <div className="flex-shrink-0" style={{ width: "30%" }}>
                    <div className="flex justify-center">
                      <div
                        className="bg-white rounded-md"
                        style={{
                          padding: "clamp(4px, 0.8vw, 10px)",
                          boxShadow: "0 4px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
                        }}
                      >
                        {qrCodeUrl ? (
                          <img
                            src={qrCodeUrl}
                            alt="Your QR Code"
                            className="block"
                            style={{ width: "clamp(80px, 14vw, 160px)", height: "clamp(80px, 14vw, 160px)" }}
                          />
                        ) : (
                          <div
                            className="bg-gray-200 flex items-center justify-center text-gray-400 text-xs"
                            style={{ width: "clamp(80px, 14vw, 160px)", height: "clamp(80px, 14vw, 160px)" }}
                          >
                            QR Code
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right side: URL */}
                  <div style={{ width: "30%" }}>
                    <p
                      className="break-all"
                      style={{
                        color: "#1a3c5e",
                        fontSize: "clamp(0.5rem, 1vw, 0.8rem)",
                        fontWeight: 500,
                        lineHeight: 1.4,
                      }}
                    >
                      {profileUrl}
                    </p>
                  </div>
                </div>
              </div>

              {/* Part 3: Static footer section */}
              <img
                src="/images/Poster%20Final%20v.02%20footer.png"
                alt="Poster footer section"
                className="w-full block"
                draggable={false}
              />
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
