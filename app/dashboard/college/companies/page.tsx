"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { LayoutDashboard, Users, Award, Building2, Search, CheckCircle2, Clock } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/dashboard/college", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/college/students", label: "Students", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/college/placements", label: "Placements", icon: <Award className="h-4 w-4" /> },
  { href: "/dashboard/college/companies", label: "Companies", icon: <Building2 className="h-4 w-4" /> },
]

const mockCompanies = [
  {
    id: "1",
    name: "TechCorp Solutions",
    opportunities: 3,
    applications: 25,
    hired: 5,
    status: "verified",
  },
  {
    id: "2",
    name: "DataScience Labs",
    opportunities: 2,
    applications: 18,
    hired: 3,
    status: "verified",
  },
  {
    id: "3",
    name: "WebWorks Studio",
    opportunities: 4,
    applications: 32,
    hired: 7,
    status: "verified",
  },
  {
    id: "4",
    name: "InnovateTech",
    opportunities: 2,
    applications: 15,
    hired: 2,
    status: "pending",
  },
]

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCompanies = mockCompanies.filter((company) =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Companies</h1>
          <p className="text-muted-foreground">Manage partner companies and verify opportunities</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Companies List */}
        <div className="grid gap-4">
          {filteredCompanies.map((company) => (
            <Card key={company.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-xl">{company.name}</CardTitle>
                      {company.status === "verified" ? (
                        <Badge variant="default" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="gap-1">
                          <Clock className="h-3 w-3" />
                          Pending Verification
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Opportunities: </span>
                    <span className="font-medium">{company.opportunities}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Applications: </span>
                    <span className="font-medium">{company.applications}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Students Hired: </span>
                    <span className="font-medium text-primary">{company.hired}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  {company.status === "pending" && (
                    <Button size="sm" variant="default">
                      Verify Company
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
