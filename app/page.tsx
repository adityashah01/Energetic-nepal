import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Building2, CheckCircle2, Mountain } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const services = [
    {
      title: "Residential Construction",
      description: "Building dream homes with precision, care, and traditional Nepali craftsmanship",
      icon: Building2,
    },
    {
      title: "Commercial Projects",
      description: "Creating modern business spaces that drive success and growth",
      icon: Building2,
    },
    {
      title: "Infrastructure Development",
      description: "Strengthening Nepal's foundation with earthquake-resistant structures",
      icon: Mountain,
    },
  ]

  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "15+", label: "Years Experience" },
    { value: "300+", label: "Happy Clients" },
    { value: "50+", label: "Expert Team" },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 nepal-pattern" />
        <div className="absolute top-20 right-20 h-96 w-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 h-96 w-96 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="inline-block">
                <Mountain className="h-16 w-16 text-primary mx-auto mb-4 animate-in zoom-in duration-1000 delay-200" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
                Building Nepal's
                <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-in fade-in duration-1000 delay-300">
                  Future Together
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
                Premier construction company delivering excellence in residential, commercial, and infrastructure
                projects across Nepal with traditional values and modern innovation
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold px-8 h-14 text-lg group shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg font-semibold bg-transparent border-2 hover:bg-muted transition-all duration-300"
                >
                  View Projects
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2 group cursor-default">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 nepal-pattern opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Our Services</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Comprehensive construction solutions tailored to Nepal's unique landscape and needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 border-border hover:border-primary/50 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 space-y-4 relative z-10">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:from-primary group-hover:to-accent group-hover:text-primary-foreground transition-all duration-500 mandala-glow">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-balance">Why Choose Energetic Nepal?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We combine traditional Nepali craftsmanship with modern technology to deliver exceptional results that
                stand the test of time and nature.
              </p>

              <div className="space-y-4">
                {[
                  "Earthquake-resistant construction standards",
                  "Quality materials and expert craftsmanship",
                  "On-time project delivery guaranteed",
                  "Transparent pricing and communication",
                  "Licensed and insured professionals",
                  "Sustainable building practices",
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 group cursor-default">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-foreground group-hover:text-primary transition-colors">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="mt-4 font-semibold bg-transparent border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 rounded-2xl blur-3xl mandala-glow" />
              <img
                src="/modern-construction-building-nepal-mountains.jpg"
                alt="Construction site"
                className="relative rounded-2xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary" />
        <div className="absolute inset-0 nepal-pattern opacity-20" />
        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground text-balance">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            Let's bring your vision to life. Contact us today for a free consultation with our expert team.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="h-14 px-8 text-lg font-semibold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
            >
              Contact Us Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
