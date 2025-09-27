import { Crown, Shield, Sparkles, Clock } from "lucide-react"

const features = [
  {
    icon: Crown,
    title: "Handcrafted Excellence",
    description:
      "Each pair is meticulously crafted by master artisans using time-honored techniques passed down through generations.",
  },
  {
    icon: Shield,
    title: "Premium Materials",
    description:
      "Only the finest Italian leather and exotic materials are selected, ensuring unparalleled quality and durability.",
  },
  {
    icon: Sparkles,
    title: "Bespoke Service",
    description:
      "Personalized fitting and customization options to create shoes that are uniquely yours in every detail.",
  },
  {
    icon: Clock,
    title: "Timeless Design",
    description:
      "Classic silhouettes with contemporary refinements that transcend trends and remain elegant for decades.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            The <span className="luxury-text">Regalis</span> Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {
              "Experience the pinnacle of luxury footwear through our commitment to exceptional craftsmanship, premium materials, and personalized service."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 shimmer"
            >
              <div className="mb-6">
                <feature.icon className="h-12 w-12 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
