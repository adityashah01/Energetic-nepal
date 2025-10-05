import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Himalayan Heights Residency",
      category: "Residential",
      location: "Kathmandu",
      image: "/modern-apartment-building-nepal.jpg",
      description: "50-unit luxury apartment complex with modern amenities",
    },
    {
      title: "Everest Business Center",
      category: "Commercial",
      location: "Pokhara",
      image: "/modern-office-building.png",
      description: "10-story commercial building with state-of-the-art facilities",
    },
    {
      title: "Mountain View Villa",
      category: "Residential",
      location: "Lalitpur",
      image: "/luxury-villa-mountains.jpg",
      description: "Premium villa with panoramic mountain views",
    },
    {
      title: "Heritage Hotel Renovation",
      category: "Renovation",
      location: "Bhaktapur",
      image: "/heritage-hotel-nepal.jpg",
      description: "Restoration of historic property into boutique hotel",
    },
    {
      title: "Tech Park Complex",
      category: "Commercial",
      location: "Kathmandu",
      image: "/modern-tech-campus.png",
      description: "Modern technology park with multiple buildings",
    },
    {
      title: "Community School",
      category: "Infrastructure",
      location: "Chitwan",
      image: "/modern-school-building.png",
      description: "Earthquake-resistant school building for 500 students",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-balance">Our Projects</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Showcasing our commitment to excellence through completed works across Nepal
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">{project.category}</Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{project.location}</p>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
