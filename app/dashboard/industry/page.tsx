"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Briefcase, Users, FileText, Plus, TrendingUp, Eye } from "lucide-react"
import Link from "next/link"

const navItems = [
  { href: "/dashboard/industry", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/industry/opportunities", label: "My Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/industry/applications", label: "Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/industry/candidates", label: "Candidates", icon: <Users className="h-4 w-4" /> },
]

export default function IndustryDashboard() {
  const stats = {
    activeOpportunities: 5,
    totalApplications: 47,
    shortlisted: 12,
    totalViews: 234,
  }

  const recentApplications = [
    {
      id: "1",
      candidateName: "Rahul Sharma",
      position: "Full Stack Developer Intern",
      appliedDate: "2025-01-15",
      status: "pending",
    },
    {
      id: "2",
      candidateName: "Priya Patel",
      position: "AI/ML Research Project",
      appliedDate: "2025-01-14",
      status: "shortlisted",
    },
    {
      id: "3",
      candidateName: "Amit Kumar",
      position: "Frontend Developer Intern",
      appliedDate: "2025-01-13",
      status: "pending",
    },
  ]

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Manage your opportunities and applications</p>
          </div>
          <Link href="/dashboard/industry/opportunities/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Post Opportunity
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Opportunities</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeOpportunities}</div>
              <p className="text-xs text-muted-foreground">Currently open</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalApplications}</div>
              <p className="text-xs text-muted-foreground">Across all opportunities</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{stats.shortlisted}</div>
              <p className="text-xs text-muted-foreground">Candidates selected</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalViews}</div>
              <p className="text-xs text-muted-foreground">Opportunity views</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Latest candidates who applied to your opportunities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentApplications.map((app) => (
              <div key={app.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                <div className="space-y-1">
                  <h3 className="font-semibold">{app.candidateName}</h3>
                  <p className="text-sm text-muted-foreground">{app.position}</p>
                  <p className="text-xs text-muted-foreground">
                    Applied on {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={app.status === "shortlisted" ? "secondary" : "outline"}>{app.status}</Badge>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </div>
              </div>
            ))}
            <Link href="/dashboard/industry/applications">
              <Button variant="outline" className="w-full bg-transparent">
                View All Applications
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <Link href="/dashboard/industry/opportunities/new">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-primary" />
                  Post New Opportunity
                </CardTitle>
                <CardDescription>Create internship, project, or placement listing</CardDescription>
              </CardHeader>
            </Link>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <Link href="/dashboard/industry/candidates">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Browse Candidates
                </CardTitle>
                <CardDescription>Find talented students matching your requirements</CardDescription>
              </CardHeader>
            </Link>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
