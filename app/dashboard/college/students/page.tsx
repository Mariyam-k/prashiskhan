"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutDashboard, Users, Award, Building2, Search, Eye } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/dashboard/college", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/college/students", label: "Students", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/college/placements", label: "Placements", icon: <Award className="h-4 w-4" /> },
  { href: "/dashboard/college/companies", label: "Companies", icon: <Building2 className="h-4 w-4" /> },
]

const mockStudents = [
  {
    id: "1",
    name: "Rahul Sharma",
    rollNo: "CS2021001",
    department: "Computer Science",
    year: "3rd Year",
    cgpa: "8.5",
    applications: 5,
    status: "placed",
    company: "TechCorp Solutions",
  },
  {
    id: "2",
    name: "Priya Patel",
    rollNo: "AI2021045",
    department: "AI & ML",
    year: "4th Year",
    cgpa: "9.2",
    applications: 8,
    status: "placed",
    company: "DataScience Labs",
  },
  {
    id: "3",
    name: "Amit Kumar",
    rollNo: "CS2021089",
    department: "Computer Science",
    year: "3rd Year",
    cgpa: "8.8",
    applications: 6,
    status: "active",
    company: null,
  },
  {
    id: "4",
    name: "Sneha Reddy",
    rollNo: "EC2021023",
    department: "Electronics",
    year: "4th Year",
    cgpa: "8.3",
    applications: 4,
    status: "active",
    company: null,
  },
]

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || student.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Students</h1>
          <p className="text-muted-foreground">Monitor student applications and placement status</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, roll number, or department..."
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
              <SelectItem value="all">All Students</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="placed">Placed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Students List */}
        <div className="grid gap-4">
          {filteredStudents.map((student) => (
            <Card key={student.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-xl">{student.name}</CardTitle>
                      <Badge variant={student.status === "placed" ? "default" : "secondary"}>
                        {student.status === "placed" ? "Placed" : "Active"}
                      </Badge>
                    </div>
                    <CardDescription>
                      {student.rollNo} • {student.department} • {student.year}
                    </CardDescription>
                    {student.status === "placed" && student.company && (
                      <p className="text-sm font-medium text-primary">Placed at {student.company}</p>
                    )}
                  </div>
                  <Badge variant="outline" className="text-sm">
                    CGPA: {student.cgpa}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <p className="text-sm text-muted-foreground">{student.applications} applications submitted</p>
                  <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                    <Eye className="h-3 w-3" />
                    View Profile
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
