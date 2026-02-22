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

              {/* Part 2: Dynamic QR code section - matches the original poster design exactly */}
              <div
                className="w-full"
                style={{
                  backgroundColor: "#f7f7f7",
                  borderTop: "2px solid #1a6b8a",
                }}
              >
                <div className="flex items-center px-[5%] py-[3%]" style={{ gap: "4%" }}>
                  {/* Left side: QR Code with golden border */}
                  <div className="flex-shrink-0" style={{ width: "28%" }}>
                    <div
                      className="flex justify-center items-center"
                      style={{
                        border: "3px solid #d4a843",
                        borderRadius: "8px",
                        padding: "clamp(6px, 1vw, 14px)",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      {qrCodeUrl ? (
                        <img
                          src={qrCodeUrl}
                          alt="Your QR Code"
                          className="block"
                          style={{ width: "100%", height: "auto" }}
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

                  {/* Right side: Scan to Connect + URL pill */}
                  <div className="flex flex-col items-center justify-center" style={{ width: "68%" }}>
                    {/* "Scan to Connect" heading */}
                    <p
                      style={{
                        color: "#1a3050",
                        fontSize: "clamp(1rem, 2.8vw, 2rem)",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                        marginBottom: "clamp(2px, 0.4vw, 6px)",
                      }}
                    >
                      Scan to Connect
                    </p>

                    {/* "or visit" divider */}
                    <div className="flex items-center w-full" style={{ margin: "clamp(2px, 0.5vw, 8px) 0", gap: "clamp(4px, 0.8vw, 12px)" }}>
                      <div style={{ flex: 1, height: "2px", backgroundColor: "#c8922a" }} />
                      <span
                        style={{
                          color: "#1a3050",
                          fontSize: "clamp(0.55rem, 1.2vw, 0.95rem)",
                          fontWeight: 500,
                          whiteSpace: "nowrap",
                        }}
                      >
                        or visit
                      </span>
                      <div style={{ flex: 1, height: "2px", backgroundColor: "#c8922a" }} />
                    </div>

                    {/* URL gradient pill with golden arrow/flare */}
                    <div
                      className="relative overflow-hidden"
                      style={{
                        marginTop: "clamp(2px, 0.5vw, 8px)",
                        width: "100%",
                        borderRadius: "999px",
                        background: "linear-gradient(90deg, #1a3050 0%, #1a6b8a 60%, #2a98b8 100%)",
                        padding: "clamp(6px, 1vw, 14px) clamp(10px, 2vw, 24px)",
                        position: "relative",
                      }}
                    >
                      {/* Golden arrow/flare on the left side */}
                      <div
                        style={{
                          position: "absolute",
                          left: "-2px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "clamp(14px, 3vw, 36px)",
                          height: "clamp(14px, 3vw, 36px)",
                          borderRadius: "50%",
                          background: "radial-gradient(circle, #d4a843 0%, #c8922a 40%, transparent 70%)",
                          filter: "blur(1px)",
                          opacity: 0.9,
                        }}
                      />
                      {/* Golden flare on the right bottom */}
                      <div
                        style={{
                          position: "absolute",
                          right: "15%",
                          bottom: "-4px",
                          width: "clamp(20px, 4vw, 50px)",
                          height: "clamp(10px, 2vw, 24px)",
                          borderRadius: "50%",
                          background: "radial-gradient(ellipse, rgba(212,168,67,0.6) 0%, transparent 70%)",
                          filter: "blur(2px)",
                        }}
                      />
                      <p
                        className="text-center relative"
                        style={{
                          color: "#ffffff",
                          fontSize: "clamp(0.55rem, 1.4vw, 1.1rem)",
                          fontWeight: 700,
                          letterSpacing: "0.01em",
                          lineHeight: 1.2,
                          zIndex: 1,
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
