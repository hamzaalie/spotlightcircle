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

    // Wait for all images to load
    const images = posterElement.getElementsByTagName("img")
    await Promise.all(
      Array.from(images).map((img) => {
        if (img.complete) return Promise.resolve()
        return new Promise((resolve) => {
          img.onload = resolve
          img.onerror = resolve
        })
      })
    )

    // Capture the visible poster at high scale to preserve layout exactly
    const canvas = await html2canvas(posterElement, {
      scale: 4,
      backgroundColor: "#ffffff",
      logging: false,
      useCORS: true,
      allowTaint: true,
    })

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
                src="/images/poster_light_Top.png"
                alt="Poster top section"
                className="w-full block"
                draggable={false}
              />

              {/* Part 2: Dynamic QR code + Scan to Connect section */}
              <div
                className="w-full"
                style={{ backgroundColor: "#ffffff" }}
              >
                <div
                  className="flex items-start px-[7%] py-[5%]"
                  style={{ gap: "6%" }}
                >
                  {/* Left side: QR Code */}
                  <div className="flex-shrink-0" style={{ width: "24%" }}>
                    <div
                      style={{
                        backgroundColor: "#f0f0f0",
                        borderRadius: "6px",
                        overflow: "hidden",
                        aspectRatio: "1",
                      }}
                    >
                      {qrCodeUrl ? (
                        <img
                          src={qrCodeUrl}
                          alt="Your QR Code"
                          className="block"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <div
                          className="bg-gray-200 flex items-center justify-center text-gray-400 text-xs"
                          style={{ width: "100%", height: "100%" }}
                        >
                          QR Code
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right side: Scan to Connect + subtitle + URL pill */}
                  <div className="flex flex-col justify-center" style={{ width: "66%" }}>
                    {/* "SCAN TO CONNECT" heading */}
                    <p
                      style={{
                        fontFamily: "'Inter', 'Arial Black', sans-serif",
                        color: "#000000",
                        fontSize: "clamp(1rem, 3.2vw, 2.2rem)",
                        fontWeight: 900,
                        letterSpacing: "0.03em",
                        lineHeight: 1.05,
                        marginBottom: "clamp(2px, 0.4vw, 6px)",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Scan to Connect
                    </p>

                    {/* Subtitle */}
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: "#1a1a1a",
                        fontSize: "clamp(0.55rem, 1.6vw, 1.15rem)",
                        fontWeight: 400,
                        lineHeight: 1.3,
                        marginBottom: "clamp(10px, 2vw, 24px)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      with a trusted professional instantly!
                    </p>

                    {/* "Alternatively, visit:" label */}
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: "#666666",
                        fontSize: "clamp(0.45rem, 1vw, 0.75rem)",
                        fontWeight: 400,
                        marginBottom: "clamp(3px, 0.5vw, 8px)",
                      }}
                    >
                      Alternatively, visit:
                    </p>

                    {/* URL pill with golden/tan rounded border */}
                    <div
                      style={{
                        width: "100%",
                        borderRadius: "999px",
                        border: "1.5px solid #c8a96e",
                        padding: "clamp(6px, 1vw, 14px) clamp(14px, 2.5vw, 30px)",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <p
                        className="text-center"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: "#333333",
                          fontSize: "clamp(0.55rem, 1.3vw, 1rem)",
                          fontWeight: 500,
                          letterSpacing: "0.01em",
                          lineHeight: 1.3,
                        }}
                      >
                        {profileUrl.replace(/^https?:\/\//, "www.")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Part 3: Static footer section */}
              <img
                src="/images/poster_light_footer.png"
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
