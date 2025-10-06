"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Briefcase, FileText, User, TrendingUp, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { mockOpportunities, mockApplications } from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/student", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/student/opportunities", label: "Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/student/applications", label: "My Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
]

export default function StudentDashboard() {
  const stats = {
    totalApplications: mockApplications.length,
    pending: mockApplications.filter((a) => a.status === "pending").length,
    shortlisted: mockApplications.filter((a) => a.status === "shortlisted").length,
    accepted: mockApplications.filter((a) => a.status === "accepted").length,
  }

  const recommendedOpportunities = mockOpportunities.slice(0, 3)

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
              <p className="text-xs text-muted-foreground">Under review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{stats.shortlisted}</div>
              <p className="text-xs text-muted-foreground">Moving forward</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Accepted</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.accepted}</div>
              <p className="text-xs text-muted-foreground">Congratulations!</p>
            </CardContent>
          </Card>
        </div>

        {/* Recommended Opportunities */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended for You</CardTitle>
            <CardDescription>AI-powered opportunities matching your profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendedOpportunities.map((opp) => (
              <div key={opp.id} className="flex items-start justify-between border-b border-border pb-4 last:border-0">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{opp.title}</h3>
                    <Badge
                      variant={opp.type === "internship" ? "default" : opp.type === "project" ? "secondary" : "outline"}
                    >
                      {opp.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{opp.company}</p>
                  <div className="flex flex-wrap gap-2">
                    {opp.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{opp.location}</span>
                    <span>•</span>
                    <span>{opp.stipend}</span>
                  </div>
                </div>
                <Link href={`/dashboard/student/opportunities`}>
                  <Button size="sm">View Details</Button>
                </Link>
              </div>
            ))}
            <Link href="/dashboard/student/opportunities">
              <Button variant="outline" className="w-full bg-transparent">
                View All Opportunities
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Track your application status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockApplications.map((app) => (
              <div key={app.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                <div className="space-y-1">
                  <h3 className="font-semibold">{app.opportunityTitle}</h3>
                  <p className="text-sm text-muted-foreground">{app.company}</p>
                  <p className="text-xs text-muted-foreground">
                    Applied on {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <Badge
                  variant={
                    app.status === "accepted"
                      ? "default"
                      : app.status === "shortlisted"
                        ? "secondary"
                        : app.status === "rejected"
                          ? "destructive"
                          : "outline"
                  }
                >
                  {app.status}
                </Badge>
              </div>
            ))}
            <Link href="/dashboard/student/applications">
              <Button variant="outline" className="w-full bg-transparent">
                View All Applications
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
