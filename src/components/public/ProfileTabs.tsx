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
  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-8">
        <TabsTrigger value="profile" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">Profile</span>
        </TabsTrigger>
        <TabsTrigger value="invite" className="flex items-center gap-2 bg-brand-teal-600 text-white data-[state=active]:bg-brand-teal-700 data-[state=active]:text-white">
          <UserPlus className="h-4 w-4" />
          <span className="hidden sm:inline font-semibold">Build your circle</span>
        </TabsTrigger>
        <TabsTrigger value="partners" className="flex items-center gap-2">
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
