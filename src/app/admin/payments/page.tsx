"use client"

import { useState, useEffect } from "react"
import { AdminHeader } from "@/components/admin/AdminHeader"
import { StatCard } from "@/components/admin/StatCard"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DollarSign,
  CreditCard,
  TrendingUp,
  AlertTriangle,
  Search,
  ExternalLink,
  RefreshCw,
} from "lucide-react"

interface SubscriptionRow {
  id: string
  userId: string
  userName: string
  userEmail: string
  profession: string
  status: string
  plan: string
  setupFeePaid: boolean
  stripeSubscriptionId: string | null
  stripeCustomerId: string | null
  currentPeriodEnd: string | null
  createdAt: string
  updatedAt: string
}

interface Payment {
  id: string
  amount: number
  currency: string
  status: string
  created: number
  customerEmail: string | null
  description: string | null
  receiptUrl: string | null
}

interface Stats {
  total: number
  active: number
  canceled: number
  pastDue: number
  trialing: number
  mrr: number
}

export default function AdminPaymentsPage() {
  const [subscriptions, setSubscriptions] = useState<SubscriptionRow[]>([])
  const [recentPayments, setRecentPayments] = useState<Payment[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState<"subscriptions" | "payments">(
    "subscriptions"
  )

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/payments")
      const data = await response.json()
      if (response.ok) {
        setSubscriptions(data.subscriptions)
        setRecentPayments(data.recentPayments)
        setStats(data.stats)
      }
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesSearch =
      !search ||
      sub.userName.toLowerCase().includes(search.toLowerCase()) ||
      sub.userEmail.toLowerCase().includes(search.toLowerCase()) ||
      sub.profession.toLowerCase().includes(search.toLowerCase())
    const matchesStatus =
      statusFilter === "all" || sub.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-700"
      case "CANCELED":
        return "bg-red-100 text-red-700"
      case "PAST_DUE":
        return "bg-amber-100 text-amber-700"
      case "TRIALING":
        return "bg-blue-100 text-blue-700"
      case "INCOMPLETE":
        return "bg-gray-100 text-gray-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  const chargeStatusColor = (status: string) => {
    switch (status) {
      case "succeeded":
        return "bg-green-100 text-green-700"
      case "pending":
        return "bg-amber-100 text-amber-700"
      case "failed":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <AdminHeader
          title="Payments & Subscriptions"
          description="Track subscriptions, revenue, and payment history"
        />
        <Button variant="outline" onClick={fetchPayments} disabled={loading}>
          <RefreshCw
            className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div onClick={() => { setStatusFilter("ACTIVE"); setActiveTab("subscriptions"); }} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Active Subscriptions"
              value={stats.active}
              icon={CreditCard}
              colorClass="bg-green-100 text-green-600"
            />
          </div>
          <StatCard
            title="Monthly Revenue"
            value={`$${stats.mrr.toFixed(2)}`}
            icon={DollarSign}
            colorClass="bg-brand-teal-100 text-brand-teal-600"
          />
          <div onClick={() => { setStatusFilter("PAST_DUE"); setActiveTab("subscriptions"); }} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Past Due"
              value={stats.pastDue}
              icon={AlertTriangle}
              colorClass="bg-amber-100 text-amber-600"
            />
          </div>
          <div onClick={() => { setStatusFilter("CANCELED"); setActiveTab("subscriptions"); }} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Canceled"
              value={stats.canceled}
              icon={TrendingUp}
              colorClass="bg-red-100 text-red-600"
            />
          </div>
          <div onClick={() => { setStatusFilter("all"); setActiveTab("subscriptions"); }} className="cursor-pointer transition-transform hover:scale-105">
            <StatCard
              title="Total Subscriptions"
              value={stats.total}
              icon={CreditCard}
              colorClass="bg-purple-100 text-purple-600"
            />
          </div>
        </div>
      )}

      {/* Tab Toggle */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={activeTab === "subscriptions" ? "default" : "outline"}
          onClick={() => setActiveTab("subscriptions")}
          className={
            activeTab === "subscriptions"
              ? "bg-brand-teal-600 hover:bg-brand-teal-700"
              : ""
          }
        >
          Subscriptions
        </Button>
        <Button
          variant={activeTab === "payments" ? "default" : "outline"}
          onClick={() => setActiveTab("payments")}
          className={
            activeTab === "payments"
              ? "bg-brand-teal-600 hover:bg-brand-teal-700"
              : ""
          }
        >
          Recent Payments
        </Button>
      </div>

      {/* Subscriptions Tab */}
      {activeTab === "subscriptions" && (
        <>
          {/* Filters */}
          <Card className="mb-6 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search by name, email, or profession..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="CANCELED">Canceled</SelectItem>
                  <SelectItem value="PAST_DUE">Past Due</SelectItem>
                  <SelectItem value="TRIALING">Trialing</SelectItem>
                  <SelectItem value="INCOMPLETE">Incomplete</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Subscriptions Table */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Profession
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Plan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Setup Fee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Period End
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Stripe
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        Loading subscriptions...
                      </td>
                    </tr>
                  ) : filteredSubscriptions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        No subscriptions found
                      </td>
                    </tr>
                  ) : (
                    filteredSubscriptions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-gray-50">
                        <td className="whitespace-nowrap px-6 py-4">
                          <div>
                            <div className="font-medium text-gray-900">
                              {sub.userName}
                            </div>
                            <div className="text-sm text-gray-500">
                              {sub.userEmail}
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                          {sub.profession}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="text-sm font-medium capitalize text-gray-900">
                            {sub.plan}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <Badge className={statusColor(sub.status)}>
                            {sub.status}
                          </Badge>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          {sub.setupFeePaid ? (
                            <Badge className="bg-green-100 text-green-700">
                              Paid
                            </Badge>
                          ) : (
                            <Badge className="bg-gray-100 text-gray-500">
                              No
                            </Badge>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                          {sub.currentPeriodEnd
                            ? new Date(
                                sub.currentPeriodEnd
                              ).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                          {sub.stripeCustomerId ? (
                            <a
                              href={`https://dashboard.stripe.com/customers/${sub.stripeCustomerId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-brand-teal-600 hover:text-brand-teal-800"
                            >
                              View
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {/* Recent Payments Tab */}
      {activeTab === "payments" && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Stripe Payments</CardTitle>
            <CardDescription>
              Last 50 charges from your Stripe account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Receipt
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        Loading payments...
                      </td>
                    </tr>
                  ) : recentPayments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        No payments found. Payments will appear here once users
                        subscribe.
                      </td>
                    </tr>
                  ) : (
                    recentPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                          {new Date(
                            payment.created * 1000
                          ).toLocaleDateString()}{" "}
                          {new Date(
                            payment.created * 1000
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                          {payment.customerEmail || "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                          ${(payment.amount / 100).toFixed(2)}{" "}
                          <span className="text-gray-400 uppercase text-xs">
                            {payment.currency}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <Badge
                            className={chargeStatusColor(payment.status)}
                          >
                            {payment.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                          {payment.description || "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                          {payment.receiptUrl ? (
                            <a
                              href={payment.receiptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-brand-teal-600 hover:text-brand-teal-800"
                            >
                              View
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stripe Dashboard Link */}
      <Card className="mt-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              Full Payment Management
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              For detailed payment reports, refunds, and dispute management,
              visit your Stripe Dashboard.
            </p>
          </div>
          <a
            href="https://dashboard.stripe.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="gap-2">
              Open Stripe Dashboard
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </Card>
    </div>
  )
}
