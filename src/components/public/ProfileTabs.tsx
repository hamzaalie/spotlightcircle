"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, UserPlus, Users } from "lucide-react"

interface ProfileTabsProps {
  children: {
    profile: React.ReactNode
    buildYourCircle: React.ReactNode
    partners: React.ReactNode
  }
}

export function ProfileTabs({ children }: ProfileTabsProps) {
  const tabClass = "flex items-center gap-2 data-[state=active]:bg-brand-teal-600 data-[state=active]:text-white data-[state=active]:shadow-none"

  return (
    <Tabs defaultValue="profile" className="w-full">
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
