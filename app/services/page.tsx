import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Check, Palette, RefreshCw, ShoppingCart, Sparkles, Wrench } from "lucide-react"

const services = [
  {
    id: "design",
    icon: Palette,
    title: "Website Design",
    description: "Brand new, custom-designed websites built from scratch for your business.",
    features: [
      "Custom design tailored to your brand",
      "Mobile-responsive layout",
      "SEO-optimized structure",
      "Fast loading speeds",
      "Contact forms & integrations",
    ],
  },
  {
    id: "redesign",
    icon: RefreshCw,
    title: "Website Redesign",
    description: "Transform your outdated website into a modern, high-converting platform.",
    features: [
      "Complete visual overhaul",
      "Improved user experience",
      "Content migration",
      "Performance optimization",
      "Modern design patterns",
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Setup",
    description: "Full online store setup with payment processing and inventory management.",
    features: [
      "Product catalog setup",
      "Secure payment gateway",
      "Inventory management",
      "Order tracking system",
      "Customer accounts",
    ],
  },
  {
    id: "branding",
    icon: Sparkles,
    title: "Branding & UI/UX",
    description: "Create a cohesive brand identity that resonates with your customers.",
    features: [
      "Logo design",
      "Color palette & typography",
      "Brand guidelines",
      "UI component design",
      "User experience optimization",
    ],
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Keep your website secure, updated, and running smoothly.",
    features: [
      "Regular security updates",
      "Content updates",
      "Performance monitoring",
      "Technical support",
      "Monthly reports",
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Services That Transform Your Business
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Everything you need to establish a powerful online presence. From design to deployment, we've got you
                covered.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="pb-20 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {services.map((service) => (
                <Card key={service.id} id={service.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary border border-border">
                      <service.icon className="size-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="size-5 shrink-0 text-accent mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-card border-y border-border py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Process</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A streamlined approach that delivers results without the hassle.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-4">
              {[
                { step: "01", title: "Discovery", desc: "We learn about your business, goals, and target audience." },
                { step: "02", title: "Design", desc: "We create mockups and prototypes for your approval." },
                { step: "03", title: "Development", desc: "We build your website with clean, modern code." },
                { step: "04", title: "Launch", desc: "We deploy, test, and hand over your new website." },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="text-4xl font-bold text-accent">{item.step}</div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
