import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Flagship Atelier",
    details: ["123 Savile Row", "London, W1S 3PB", "United Kingdom"],
  },
  {
    icon: Phone,
    title: "Private Line",
    details: ["+44 20 7123 4567", "Mon-Sat: 9:00-18:00", "By appointment only"],
  },
  {
    icon: Mail,
    title: "Correspondence",
    details: ["concierge@regalis.com", "bespoke@regalis.com", "Response within 24 hours"],
  },
  {
    icon: Clock,
    title: "Consultation Hours",
    details: ["Monday - Friday: 9:00 - 18:00", "Saturday: 10:00 - 16:00", "Sunday: By appointment"],
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Visit Our <span className="luxury-text">Atelier</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {
              "Experience our personalized service and craftsmanship firsthand. Schedule a private consultation to discover your perfect pair."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="mb-6 flex justify-center">
                <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <info.icon className="h-8 w-8 text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-serif font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                {info.title}
              </h3>

              <div className="space-y-2">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-muted-foreground">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-8 rounded-lg bg-primary/5 border border-primary/20">
            <h3 className="text-2xl font-serif font-semibold mb-4 luxury-text">Established 1892</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "For over a century, Regalis has been synonymous with exceptional craftsmanship and timeless elegance. Our heritage of excellence continues with each handcrafted pair we create."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
