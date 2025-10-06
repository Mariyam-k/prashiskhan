"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutDashboard, Briefcase, Users, FileText, Search, Download } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/dashboard/industry", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/industry/opportunities", label: "My Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/industry/applications", label: "Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/industry/candidates", label: "Candidates", icon: <Users className="h-4 w-4" /> },
]

const mockApplicationsReceived = [
  {
    id: "1",
    candidateName: "Rahul Sharma",
    email: "rahul@example.com",
    position: "Full Stack Developer Intern",
    appliedDate: "2025-01-15",
    status: "pending",
    skills: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "2",
    candidateName: "Priya Patel",
    email: "priya@example.com",
    position: "AI/ML Research Project",
    appliedDate: "2025-01-14",
    status: "shortlisted",
    skills: ["Python", "TensorFlow", "Machine Learning"],
  },
  {
    id: "3",
    candidateName: "Amit Kumar",
    email: "amit@example.com",
    position: "Frontend Developer Intern",
    appliedDate: "2025-01-13",
    status: "pending",
    skills: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "4",
    candidateName: "Sneha Reddy",
    email: "sneha@example.com",
    position: "Full Stack Developer Intern",
    appliedDate: "2025-01-12",
    status: "rejected",
    skills: ["Vue.js", "Express", "PostgreSQL"],
  },
]

export default function IndustryApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredApplications = mockApplicationsReceived.filter((app) => {
    const matchesSearch =
      app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.position.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Applications</h1>
          <p className="text-muted-foreground">Review and manage candidate applications</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search candidates or positions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="shortlisted">Shortlisted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Applications List */}
        <div className="grid gap-4">
          {filteredApplications.map((app) => (
            <Card key={app.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-xl">{app.candidateName}</CardTitle>
                      <Badge
                        variant={
                          app.status === "shortlisted"
                            ? "secondary"
                            : app.status === "rejected"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {app.status}
                      </Badge>
                    </div>
                    <CardDescription>{app.email}</CardDescription>
                    <p className="text-sm font-medium">{app.position}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {app.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Applied on {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                      <Download className="h-3 w-3" />
                      Resume
                    </Button>
                    {app.status === "pending" && (
                      <>
                        <Button size="sm" variant="outline">
                          Shortlist
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive hover:text-destructive bg-transparent"
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {app.status === "shortlisted" && (
                      <Button size="sm" variant="default">
                        Schedule Interview
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
