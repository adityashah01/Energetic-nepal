import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Award } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To deliver exceptional construction services that exceed client expectations while contributing to Nepal's infrastructure development.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To be Nepal's most trusted and innovative construction company, setting new standards in quality and sustainability.",
    },
    {
      icon: Award,
      title: "Our Values",
      description: "Integrity, excellence, safety, and sustainability guide every project we undertake.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-balance">About Energetic Nepal</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Building excellence since 2008, we've grown from a small team to Nepal's premier construction company
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
              <img src="/construction-team-nepal.jpg" alt="Our team" className="relative rounded-2xl shadow-2xl w-full" />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-balance">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2008, Energetic Nepal began with a simple vision: to transform the construction landscape
                  in Nepal through quality workmanship and innovative solutions.
                </p>
                <p>
                  Over the past 15 years, we've completed over 500 projects ranging from residential homes to
                  large-scale commercial developments and critical infrastructure projects.
                </p>
                <p>
                  Our team of 50+ experienced professionals brings together traditional Nepali craftsmanship with modern
                  construction techniques, ensuring every project meets international standards while respecting local
                  culture and environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Our Mission & Values</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Guided by principles that drive excellence in everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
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
