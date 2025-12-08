"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    quote:
      "Pixelcraft transformed our outdated website into a modern masterpiece. Our online orders increased by 180% in just two months!",
    author: "Sarah Chen",
    role: "Owner, Sweet Delights Bakery",
  },
  {
    quote: "Professional, fast, and affordable. They understood exactly what my auto shop needed. Highly recommend!",
    author: "Michael Rodriguez",
    role: "Owner, Mike's Auto Repair",
  },
  {
    quote:
      "Best investment we've made for our business. The new website pays for itself every month with increased sales.",
    author: "Emily Watson",
    role: "Owner, Urban Style Boutique",
  },
]

export function TestimonialsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={sectionRef} className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by Local Business Owners
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients say.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.author}
              className={`bg-card border-border group hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
              <CardContent className="p-6 relative">
                <Quote className="absolute top-4 right-4 size-8 text-accent/20 group-hover:text-accent/40 transition-colors" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-accent text-accent transition-transform duration-300"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                <blockquote className="text-foreground leading-relaxed group-hover:text-foreground/90 transition-colors">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-6 border-t border-border pt-4 group-hover:border-accent/30 transition-colors">
                  <div className="font-medium text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
