"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutDashboard, Briefcase, FileText, User, Search, MapPin, Calendar } from "lucide-react"
import { mockOpportunities } from "@/lib/mock-data"
import { useState } from "react"

const navItems = [
  { href: "/dashboard/student", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/student/opportunities", label: "Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/student/applications", label: "My Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
]

export default function OpportunitiesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")

  const filteredOpportunities = mockOpportunities.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || opp.type === typeFilter
    return matchesSearch && matchesType
  })

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Opportunities</h1>
          <p className="text-muted-foreground">Browse and apply to internships, projects, and placements</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="internship">Internships</SelectItem>
              <SelectItem value="project">Projects</SelectItem>
              <SelectItem value="placement">Placements</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Opportunities List */}
        <div className="grid gap-4">
          {filteredOpportunities.map((opp) => (
            <Card key={opp.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-xl">{opp.title}</CardTitle>
                      <Badge
                        variant={
                          opp.type === "internship" ? "default" : opp.type === "project" ? "secondary" : "outline"
                        }
                      >
                        {opp.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{opp.company}</CardDescription>
                  </div>
                  <Button>Apply Now</Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{opp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {opp.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{opp.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{opp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium text-accent">
                    <span>Stipend:</span>
                    <span>{opp.stipend}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span>Deadline:</span>
                    <span>{new Date(opp.deadline).toLocaleDateString()}</span>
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
