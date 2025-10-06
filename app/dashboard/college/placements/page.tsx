"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, Award, Building2, Download } from "lucide-react"

const navItems = [
  { href: "/dashboard/college", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/college/students", label: "Students", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/college/placements", label: "Placements", icon: <Award className="h-4 w-4" /> },
  { href: "/dashboard/college/companies", label: "Companies", icon: <Building2 className="h-4 w-4" /> },
]

const placementRecords = [
  {
    id: "1",
    studentName: "Rahul Sharma",
    rollNo: "CS2021001",
    company: "TechCorp Solutions",
    position: "Software Engineer",
    package: "₹8 LPA",
    type: "placement",
    date: "2025-01-15",
  },
  {
    id: "2",
    studentName: "Priya Patel",
    rollNo: "AI2021045",
    company: "DataScience Labs",
    position: "Data Analyst",
    package: "₹7 LPA",
    type: "placement",
    date: "2025-01-14",
  },
  {
    id: "3",
    studentName: "Amit Kumar",
    rollNo: "CS2021089",
    company: "WebWorks Studio",
    position: "Frontend Developer Intern",
    package: "₹12,000/month",
    type: "internship",
    date: "2025-01-13",
  },
  {
    id: "4",
    studentName: "Sneha Reddy",
    rollNo: "EC2021023",
    company: "InnovateTech",
    position: "Software Engineer",
    package: "₹6.5 LPA",
    type: "placement",
    date: "2025-01-12",
  },
]

export default function PlacementsPage() {
  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Placements</h1>
            <p className="text-muted-foreground">Track and manage student placement records</p>
          </div>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Placements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">135</div>
              <p className="text-xs text-muted-foreground">This academic year</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Average Package</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">₹7.2 LPA</div>
              <p className="text-xs text-muted-foreground">Across all placements</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Highest Package</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">₹15 LPA</div>
              <p className="text-xs text-muted-foreground">This year</p>
            </CardContent>
          </Card>
        </div>

        {/* Placement Records */}
        <Card>
          <CardHeader>
            <CardTitle>Placement Records</CardTitle>
            <CardDescription>Complete list of student placements and internships</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {placementRecords.map((record) => (
              <div
                key={record.id}
                className="flex items-start justify-between border-b border-border pb-4 last:border-0"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{record.studentName}</h3>
                    <Badge variant={record.type === "placement" ? "default" : "secondary"}>{record.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{record.rollNo}</p>
                  <p className="text-sm font-medium">
                    {record.position} at {record.company}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Placed on {new Date(record.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant="secondary" className="text-sm font-semibold">
                  {record.package}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
