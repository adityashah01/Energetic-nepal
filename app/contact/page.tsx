"use client" // ✅ Make the whole page a client component

import { useRef, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin, Phone, Clock } from "lucide-react"
import emailjs from "@emailjs/browser"

export default function ContactPage() {
  const form = useRef<HTMLFormElement>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(false)

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.current) return

    setLoading(true)
    setSuccess(false)
    setError(false)

    try {
      const result = await emailjs.sendForm(
        "service_dz061on",
        "template_y0to7t3",
        form.current,
        "Ygz-BCYJ3ExPGeLqC"
      )
      console.log(result.text)
      setSuccess(true)
      form.current.reset()
    } catch (err) {
      console.error(err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { icon: Phone, title: "Phone", details: ["9703900903", "+977 9703900903"] },
    { icon: Mail, title: "Email", details: ["aditya.shh@gmail.com", "info@energeticnepal.com"] },
    { icon: MapPin, title: "Office Location", details: ["Kathmandu, Nepal", "Thamel, Ward No. 26"] },
    { icon: Clock, title: "Business Hours", details: ["Sunday - Friday: 9:00 AM - 6:00 PM", "Saturday: Closed"] },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-16 container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
        {contactInfo.map((item, index) => (
          <Card key={index} className="hover:shadow-lg transition-all border-border">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              {item.details.map((d, i) => (
                <p key={i} className="text-sm text-muted-foreground">{d}</p>
              ))}
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="py-20 container mx-auto px-4 grid lg:grid-cols-2 gap-12 max-w-6xl">
        {/* Left Column */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Let's Build Something Great Together</h2>
          <p className="text-muted-foreground">
            Fill out the form and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* Right Column - Form */}
        <Card className="shadow-2xl border-border">
          <CardContent className="p-8">
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm font-medium">Name</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  className="w-full border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  required
                  className="w-full border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Write your message here...Kindly give your phone no too"
                  rows={5}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && <p className="text-green-600 text-sm pt-2">✅ Message sent successfully!</p>}
              {error && <p className="text-red-600 text-sm pt-2">❌ Failed to send message. Try again.</p>}
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}
