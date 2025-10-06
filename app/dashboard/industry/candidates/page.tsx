"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { LayoutDashboard, Briefcase, Users, FileText, Search, Mail } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/dashboard/industry", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/industry/opportunities", label: "My Opportunities", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/industry/applications", label: "Applications", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/industry/candidates", label: "Candidates", icon: <Users className="h-4 w-4" /> },
]

const mockCandidates = [
  {
    id: "1",
    name: "Rahul Sharma",
    college: "IIT Delhi",
    degree: "B.Tech Computer Science",
    year: "3rd Year",
    skills: ["React", "Node.js", "MongoDB", "Python"],
    cgpa: "8.5",
  },
  {
    id: "2",
    name: "Priya Patel",
    college: "NIT Trichy",
    degree: "B.Tech AI & ML",
    year: "4th Year",
    skills: ["Python", "TensorFlow", "Machine Learning", "Data Science"],
    cgpa: "9.2",
  },
  {
    id: "3",
    name: "Amit Kumar",
    college: "BITS Pilani",
    degree: "B.Tech CSE",
    year: "3rd Year",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    cgpa: "8.8",
  },
]

export default function CandidatesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCandidates = mockCandidates.filter(
    (candidate) =>
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Candidates</h1>
          <p className="text-muted-foreground">Browse talented students and reach out to potential candidates</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, college, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Candidates List */}
        <div className="grid gap-4">
          {filteredCandidates.map((candidate) => (
            <Card key={candidate.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <CardTitle className="text-xl">{candidate.name}</CardTitle>
                    <CardDescription>
                      {candidate.degree} • {candidate.year}
                    </CardDescription>
                    <p className="text-sm font-medium text-muted-foreground">{candidate.college}</p>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    CGPA: {candidate.cgpa}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                    View Profile
                  </Button>
                  <Button size="sm" className="gap-2">
                    <Mail className="h-3 w-3" />
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
