"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Briefcase, FileText, User, Calendar } from "lucide-react"
import { mockApplications } from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/student", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/student/opportunities", label: "Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/student/applications", label: "My Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
]

export default function ApplicationsPage() {
  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Applications</h1>
          <p className="text-muted-foreground">Track all your applications in one place</p>
        </div>

        {/* Applications List */}
        <div className="grid gap-4">
          {mockApplications.map((app) => (
            <Card key={app.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-xl">{app.opportunityTitle}</CardTitle>
                      <Badge
                        variant={
                          app.type === "internship" ? "default" : app.type === "project" ? "secondary" : "outline"
                        }
                      >
                        {app.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{app.company}</CardDescription>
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
                    className="text-sm px-3 py-1"
                  >
                    {app.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Applied on {new Date(app.appliedDate).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {mockApplications.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No applications yet</h3>
              <p className="text-muted-foreground text-center">Start applying to opportunities to see them here</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
