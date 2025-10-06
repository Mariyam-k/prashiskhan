"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Building2, GraduationCap, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push(`/dashboard/${user.role}`)
    }
  }, [user, router])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Prashiskshan</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-balance leading-tight">Bridging Academia and Industry</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Connect students with real-world opportunities. Empower industries to find talented interns. Enable
              colleges to track placements seamlessly.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Link href="/signup">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://www.shutterstock.com/image-photo/group-students-leaned-desk-full-600nw-2449569173.jpg"
              alt="Students and professionals collaborating"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Who We Serve</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
              <Image src="https://www.shutterstock.com/image-photo/university-student-writing-while-using-600nw-2442495581.jpg" alt="Student" fill className="object-cover" />
            </div>
            <div className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold">Students</h4>
              <p className="text-muted-foreground">
                Discover internships, projects, and placement opportunities. Build your profile and get AI-powered
                recommendations.
              </p>
              <Link href="/signup?role=student" className="block">
                <Button className="w-full gap-2">
                  Join as Student <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
              <Image src="https://www.shutterstock.com/image-photo/school-young-asian-male-teacher-600nw-2472502783.jpg" alt="Industry" fill className="object-cover" />
            </div>
            <div className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-accent" />
              </div>
              <h4 className="text-xl font-semibold">Industries</h4>
              <p className="text-muted-foreground">
                Post opportunities, find talented candidates, and manage applications efficiently with smart matching.
              </p>
              <Link href="/signup?role=industry" className="block">
                <Button className="w-full gap-2" variant="default">
                  Join as Industry <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
              <Image src="https://www.shutterstock.com/image-photo/college-friends-walk-class-together-600nw-2265333781.jpg" alt="College" fill className="object-cover" />
            </div>
            <div className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold">Colleges</h4>
              <p className="text-muted-foreground">
                Track student placements, verify opportunities, and access comprehensive analytics and reports.
              </p>
              <Link href="/signup?role=college" className="block">
                <Button className="w-full gap-2">
                  Join as College <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Active Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-primary-foreground/80">Partner Companies</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-foreground/80">Colleges</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-primary-foreground/80">Opportunities</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="text-3xl font-bold">Ready to Get Started?</h3>
          <p className="text-lg text-muted-foreground">
            Join thousands of students, companies, and colleges already using Prashiskshan
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2">
              Create Your Account <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 Prashiskshan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
