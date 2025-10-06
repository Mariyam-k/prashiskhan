"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Users, Briefcase, Award, Building2, CheckCircle2 } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const navItems = [
  { href: "/dashboard/college", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/college/students", label: "Students", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/college/placements", label: "Placements", icon: <Award className="h-4 w-4" /> },
  { href: "/dashboard/college/companies", label: "Companies", icon: <Building2 className="h-4 w-4" /> },
]

const placementData = [
  { month: "Jan", placements: 12 },
  { month: "Feb", placements: 18 },
  { month: "Mar", placements: 25 },
  { month: "Apr", placements: 30 },
  { month: "May", placements: 22 },
  { month: "Jun", placements: 28 },
]

export default function CollegeDashboard() {
  const stats = {
    totalStudents: 450,
    activeApplications: 89,
    placedStudents: 135,
    partnerCompanies: 45,
  }

  const recentPlacements = [
    {
      id: "1",
      studentName: "Rahul Sharma",
      company: "TechCorp Solutions",
      position: "Software Engineer",
      package: "₹8 LPA",
      date: "2025-01-15",
    },
    {
      id: "2",
      studentName: "Priya Patel",
      company: "DataScience Labs",
      position: "Data Analyst",
      package: "₹7 LPA",
      date: "2025-01-14",
    },
    {
      id: "3",
      studentName: "Amit Kumar",
      company: "WebWorks Studio",
      position: "Frontend Developer",
      package: "₹6.5 LPA",
      date: "2025-01-13",
    },
  ]

  return (
    <DashboardLayout navItems={navItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of placement activities and student progress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">Registered on platform</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Applications</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeApplications}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Placed Students</CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.placedStudents}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((stats.placedStudents / stats.totalStudents) * 100)}% placement rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Partner Companies</CardTitle>
              <Building2 className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{stats.partnerCompanies}</div>
              <p className="text-xs text-muted-foreground">Active partnerships</p>
            </CardContent>
          </Card>
        </div>

        {/* Placement Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Placement Trends</CardTitle>
            <CardDescription>Monthly placement statistics for the current year</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                placements: {
                  label: "Placements",
                  color: "hsl(var(--primary))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={placementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="placements" fill="var(--color-placements)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Placements */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Placements</CardTitle>
            <CardDescription>Latest students placed through the platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPlacements.map((placement) => (
              <div
                key={placement.id}
                className="flex items-center justify-between border-b border-border pb-4 last:border-0"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{placement.studentName}</h3>
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {placement.position} at {placement.company}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Placed on {new Date(placement.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant="secondary" className="text-sm font-semibold">
                  {placement.package}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Department-wise Stats */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Departments</CardTitle>
              <CardDescription>By placement rate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Computer Science</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "85%" }} />
                  </div>
                  <span className="text-sm font-medium">85%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Electronics</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "78%" }} />
                  </div>
                  <span className="text-sm font-medium">78%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Mechanical</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "72%" }} />
                  </div>
                  <span className="text-sm font-medium">72%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Package Distribution</CardTitle>
              <CardDescription>Average packages by range</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">₹10+ LPA</span>
                <Badge variant="default">25 students</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">₹7-10 LPA</span>
                <Badge variant="secondary">48 students</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">₹5-7 LPA</span>
                <Badge variant="secondary">42 students</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Below ₹5 LPA</span>
                <Badge variant="outline">20 students</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
