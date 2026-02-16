"use client"

import { useState } from "react"
import { Card, CardHeader, CardDescription, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp } from "lucide-react"

interface CategoriesCoveredCardProps {
  count: number
  categories: string[]
}

export function CategoriesCoveredCard({ count, categories }: CategoriesCoveredCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md"
      onClick={() => setExpanded(!expanded)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription>Categories Covered</CardDescription>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-gray-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-400" />
          )}
        </div>
        <CardTitle className="text-3xl">{count}</CardTitle>
      </CardHeader>
      {expanded && (
        <CardContent className="pt-0">
          {categories.length > 0 ? (
            <div className="flex flex-wrap gap-2 mb-3">
              {categories.sort().map((cat) => (
                <Badge
                  key={cat}
                  variant="outline"
                  className="bg-brand-teal-50 text-brand-teal-700 border-brand-teal-200"
                >
                  {cat}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 mb-3">No categories yet</p>
          )}
          <p className="text-xs text-gray-500 italic">
            Grow your business by adding more non-competing professionals (suggested: realtors, veterinarians, dentists, physical therapists, interior designers, etc)
          </p>
        </CardContent>
      )}
    </Card>
  )
}
