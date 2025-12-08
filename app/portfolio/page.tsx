"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const projects = [
  {
    id: 1,
    name: "Sweet Delights Bakery",
    category: "E-commerce",
    description:
      "Complete online store redesign with ordering system. Increased online orders by 180% within two months of launch.",
    image: "/modern-bakery-website-mockup-dark-theme.jpg",
    tags: ["E-commerce", "Redesign", "Mobile-first"],
    results: "+180% online orders",
  },
  {
    id: 2,
    name: "Mike's Auto Repair",
    category: "Service Business",
    description:
      "Professional website with appointment booking system for a local auto repair shop that previously had no online presence.",
    image: "/modern-auto-repair-website-mockup-dark-theme.jpg",
    tags: ["New Website", "Booking System", "Local SEO"],
    results: "+250% new customers",
  },
  {
    id: 3,
    name: "Urban Style Boutique",
    category: "Fashion Retail",
    description:
      "Fashion e-commerce store with inventory management and customer accounts. Modern, fast-loading design.",
    image: "/modern-fashion-boutique-website-mockup-dark-theme.jpg",
    tags: ["E-commerce", "Fashion", "Inventory"],
    results: "+320% online sales",
  },
  {
    id: 4,
    name: "Green Thumb Nursery",
    category: "Retail",
    description:
      "Catalog website with plant care guides and seasonal promotions for a local garden center and nursery.",
    image: "/modern-plant-nursery-website-mockup-dark-theme.jpg",
    tags: ["Catalog", "Content", "Local Business"],
    results: "+150% foot traffic",
  },
  {
    id: 5,
    name: "Bella's Hair Studio",
    category: "Beauty & Wellness",
    description: "Elegant website with online booking, service menu, and gallery for a high-end hair salon.",
    image: "/modern-hair-salon-website-mockup-dark-theme.jpg",
    tags: ["Booking", "Gallery", "Beauty"],
    results: "+200% online bookings",
  },
  {
    id: 6,
    name: "Tony's Pizzeria",
    category: "Restaurant",
    description:
      "Restaurant website with online menu, ordering system, and delivery tracking for a family-owned pizzeria.",
    image: "/modern-pizza-restaurant-website-mockup-dark-theme.jpg",
    tags: ["Restaurant", "Online Ordering", "Menu"],
    results: "+280% online orders",
  },
]

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: isVisible ? `${(index % 2) * 150}ms` : "0ms" }}
    >
      <Card className="bg-card border-border overflow-hidden group hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 transition-all duration-500">
        <div className="relative aspect-video overflow-hidden bg-secondary">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.name}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
          />
          {/* Hover overlay with view button */}
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-all duration-500 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100">
              <div className="bg-background/90 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2 text-foreground font-medium">
                <ExternalLink className="size-4" />
                View Project
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-secondary/80 text-foreground text-xs hover:bg-accent/80 hover:text-accent-foreground transition-colors cursor-default"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-accent font-medium">{project.category}</p>
              <h3 className="mt-1 text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                {project.name}
              </h3>
            </div>
            <ExternalLink className="size-5 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
          <div className="mt-4 pt-4 border-t border-border group-hover:border-accent/30 transition-colors">
            <span className="text-lg font-bold text-accent group-hover:scale-105 inline-block transition-transform">
              {project.results}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function PortfolioPage() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.3 })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section ref={heroRef} className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div
              className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
                heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Our Portfolio
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Real projects, real results. See how we've helped local businesses transform their online presence.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Banner */}
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="rounded-2xl bg-card border border-border p-8 lg:p-12 text-center hover:border-accent/30 transition-colors">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                This is What Your Store Could Look Like
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Every project below started as a vision. Let us bring yours to life with a free sample design.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="pb-20 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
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
