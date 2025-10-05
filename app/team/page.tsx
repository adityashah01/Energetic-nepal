import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Award, Briefcase } from "lucide-react"

export default function TeamPage() {
  const teamMembers = [
    {
      name: "Aditya Raj Shah",
      role: "Founder & CEO",
      image: "/professional-nepali-ceo-construction.jpg",
      bio: "Visionary leader with 15+ years of experience in construction and project management. Committed to building Nepal's infrastructure with excellence and innovation.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Project Management", "Strategic Planning", "Client Relations"],
      experience: "15+ Years",
      projects: "200+ Projects",
    },
    {
      name: "Aditya Raj Shah",
      role: "Chief Engineer",
      image: "/nepali-civil-engineer-professional.jpg",
      bio: "Expert structural engineer specializing in earthquake-resistant designs and sustainable construction practices for Nepal's unique terrain.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Structural Design", "Earthquake Engineering", "Quality Control"],
      experience: "12+ Years",
      projects: "150+ Projects",
    },
    {
      name: "Aditya Raj Shah",
      role: "Project Manager",
      image: "/construction-project-manager-nepal.jpg",
      bio: "Dedicated project manager ensuring timely delivery and exceptional quality across all construction phases.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Project Coordination", "Budget Management", "Team Leadership"],
      experience: "10+ Years",
      projects: "120+ Projects",
    },
    {
      name: "Aditya Raj Shah",
      role: "Architect",
      image: "/nepali-architect-professional.jpg",
      bio: "Creative architect blending traditional Nepali aesthetics with modern design principles to create stunning structures.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Architectural Design", "3D Visualization", "Interior Planning"],
      experience: "11+ Years",
      projects: "180+ Projects",
    },
    {
      name: "Aditya Raj Shah",
      role: "Site Supervisor",
      image: "/construction-site-supervisor-nepal.jpg",
      bio: "Experienced site supervisor ensuring safety standards and quality execution at every construction site.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Site Management", "Safety Compliance", "Quality Assurance"],
      experience: "9+ Years",
      projects: "100+ Projects",
    },
    {
      name: "Aditya Raj Shah",
      role: "Business Development",
      image: "/business-development-manager-nepal.jpg",
      bio: "Strategic business developer fostering partnerships and expanding Energetic Nepal's reach across the nation.",
      phone: "9703900903",
      email: "aditya.shh@gmail.com",
      specialties: ["Client Acquisition", "Partnership Development", "Market Analysis"],
      experience: "8+ Years",
      projects: "90+ Projects",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 nepal-pattern" />
        <div className="absolute top-20 right-10 h-64 w-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 h-64 w-64 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 px-4 py-1">
              Meet Our Team
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
              The Experts Behind
              <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Energetic Nepal
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              A dedicated team of professionals committed to building Nepal's future with excellence, innovation, and
              integrity
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary-foreground">50+</div>
              <div className="text-primary-foreground/80 font-medium">Team Members</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary-foreground">15+</div>
              <div className="text-primary-foreground/80 font-medium">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary-foreground">500+</div>
              <div className="text-primary-foreground/80 font-medium">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary-foreground">98%</div>
              <div className="text-primary-foreground/80 font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="group border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Image Section */}
                  <div className="relative h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content Section */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-primary font-semibold">{member.role}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-sm">{member.bio}</p>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 pt-2 border-t border-border">
                      <div className="flex items-center gap-1 text-sm">
                        <Briefcase className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">{member.experience}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Award className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">{member.projects}</span>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2 pt-2 border-t border-border">
                      <a
                        href={`tel:${member.phone}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/link"
                      >
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <span className="group-hover/link:underline">{member.phone}</span>
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/link"
                      >
                        <Mail className="h-4 w-4 flex-shrink-0" />
                        <span className="group-hover/link:underline break-all">{member.email}</span>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary opacity-95" />
        <div className="absolute inset-0 nepal-pattern opacity-20" />

        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground text-balance">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            Let's collaborate to bring your construction vision to life with our expert team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="h-12 px-8 text-base font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Contact Us
              </Button>
            </a>
            <a href="/projects">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base font-semibold bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300"
              >
                View Our Work
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
