import { redirect } from "next/navigation"

// Redirect /dashboard to /dashboard/my-profile
// Original dashboard code has been moved to page.dashboard-backup.tsx
export default async function DashboardPage() {
  redirect("/dashboard/my-profile")
}
