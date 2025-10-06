"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Briefcase, Users, FileText, Plus, Edit, Trash2, Eye } from "lucide-react"
import Link from "next/link"
import { mockOpportunities } from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/industry", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/industry/opportunities", label: "My Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/industry/applications", label: "Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/industry/candidates", label: "Candidates", icon: <Users className="h-4 w-4" /> },
]

export default function IndustryOpportunitiesPage() {
  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Opportunities</h1>
            <p className="text-muted-foreground">Manage your posted opportunities</p>
          </div>
          <Link href="/dashboard/industry/opportunities/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Post New
            </Button>
          </Link>
        </div>

        {/* Opportunities List */}
        <div className="grid gap-4">
          {mockOpportunities.map((opp) => (
            <Card key={opp.id}>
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
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Active
                      </Badge>
                    </div>
                    <CardDescription>{opp.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {opp.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="grid sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Location: </span>
                    <span className="font-medium">{opp.location}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Duration: </span>
                    <span className="font-medium">{opp.duration}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Stipend: </span>
                    <span className="font-medium text-accent">{opp.stipend}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>45 views</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      <span>12 applications</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                      <Edit className="h-3 w-3" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 text-destructive hover:text-destructive bg-transparent"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </Button>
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
