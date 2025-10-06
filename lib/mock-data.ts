export interface Opportunity {
  id: string
  title: string
  company: string
  type: "internship" | "project" | "placement"
  location: string
  duration: string
  stipend: string
  skills: string[]
  description: string
  postedDate: string
  deadline: string
}

export interface Application {
  id: string
  opportunityId: string
  opportunityTitle: string
  company: string
  type: "internship" | "project" | "placement"
  status: "pending" | "shortlisted" | "rejected" | "accepted"
  appliedDate: string
}

export const mockOpportunities: Opportunity[] = [
  {
    id: "1",
    title: "Full Stack Developer Intern",
    company: "TechCorp Solutions",
    type: "internship",
    location: "Bangalore, India",
    duration: "3 months",
    stipend: "₹15,000/month",
    skills: ["React", "Node.js", "MongoDB"],
    description: "Work on building scalable web applications using modern technologies.",
    postedDate: "2025-01-05",
    deadline: "2025-02-15",
  },
  {
    id: "2",
    title: "AI/ML Research Project",
    company: "DataScience Labs",
    type: "project",
    location: "Remote",
    duration: "2 months",
    stipend: "₹20,000",
    skills: ["Python", "TensorFlow", "Machine Learning"],
    description: "Research and develop machine learning models for predictive analytics.",
    postedDate: "2025-01-08",
    deadline: "2025-02-20",
  },
  {
    id: "3",
    title: "Software Engineer",
    company: "InnovateTech",
    type: "placement",
    location: "Hyderabad, India",
    duration: "Full-time",
    stipend: "₹8 LPA",
    skills: ["Java", "Spring Boot", "Microservices"],
    description: "Join our engineering team to build enterprise-level applications.",
    postedDate: "2025-01-10",
    deadline: "2025-03-01",
  },
  {
    id: "4",
    title: "Frontend Developer Intern",
    company: "WebWorks Studio",
    type: "internship",
    location: "Mumbai, India",
    duration: "4 months",
    stipend: "₹12,000/month",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    description: "Create beautiful and responsive user interfaces for web applications.",
    postedDate: "2025-01-12",
    deadline: "2025-02-25",
  },
  {
    id: "5",
    title: "Mobile App Development Project",
    company: "AppBuilders Inc",
    type: "project",
    location: "Pune, India",
    duration: "3 months",
    stipend: "₹25,000",
    skills: ["React Native", "Firebase", "REST APIs"],
    description: "Develop a cross-platform mobile application for e-commerce.",
    postedDate: "2025-01-15",
    deadline: "2025-02-28",
  },
]

export const mockApplications: Application[] = [
  {
    id: "1",
    opportunityId: "1",
    opportunityTitle: "Full Stack Developer Intern",
    company: "TechCorp Solutions",
    type: "internship",
    status: "shortlisted",
    appliedDate: "2025-01-06",
  },
  {
    id: "2",
    opportunityId: "2",
    opportunityTitle: "AI/ML Research Project",
    company: "DataScience Labs",
    type: "project",
    status: "pending",
    appliedDate: "2025-01-09",
  },
  {
    id: "3",
    opportunityId: "4",
    opportunityTitle: "Frontend Developer Intern",
    company: "WebWorks Studio",
    type: "internship",
    status: "accepted",
    appliedDate: "2025-01-13",
  },
]
