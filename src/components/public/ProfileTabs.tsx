"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, UserPlus, Users } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"

interface ProfileTabsProps {
  children: {
    profile: React.ReactNode
    buildYourCircle: React.ReactNode
    partners: React.ReactNode
  }
}

export function ProfileTabs({ children }: ProfileTabsProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("profile")
  
  const tabClass = "flex items-center gap-2 data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white data-[state=active]:shadow-none"

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (tab && ["profile", "invite", "partners"].includes(tab)) {
      setActiveTab(tab)
    }
  }, [searchParams])

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    // Optional: Update URL without full refresh to maintain state on page reload
    router.push(`?tab=${value}`, { scroll: false })
  }

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-8">
        <TabsTrigger value="profile" className={tabClass}>
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">Profile</span>
        </TabsTrigger>
        <TabsTrigger value="invite" className={tabClass}>
          <UserPlus className="h-4 w-4" />
          <span className="hidden sm:inline font-semibold">Build your circle</span>
        </TabsTrigger>
        <TabsTrigger value="partners" className={tabClass}>
          <Users className="h-4 w-4" />
          <span className="hidden sm:inline">Partners</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="mt-0">
        {children.profile}
      </TabsContent>

      <TabsContent value="invite" className="mt-0">
        {children.buildYourCircle}
      </TabsContent>

      <TabsContent value="partners" className="mt-0">
        {children.partners}
      </TabsContent>
    </Tabs>
  )
}
