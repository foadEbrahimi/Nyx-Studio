"use client"

import { MessageSquare, Monitor, Rocket } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    step: "01",
    title: "Contact Us",
    description: "Tell us about your business and what you need. We'll discuss your goals and vision.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Free Demo",
    description: "We'll create a sample design for your website so you can see exactly what you'll get.",
    icon: Monitor,
  },
  {
    step: "03",
    title: "Launch",
    description: "Once approved, we finalize and launch your new website within 2 weeks.",
    icon: Rocket,
  },
]

export function HowItWorksSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={sectionRef} className="bg-card border-y border-border py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Getting your new website is simple. Here's our proven 3-step process.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className={`relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 200}ms` : "0ms" }}
            >
              {index < steps.length - 1 && (
                <div
                  className={`absolute top-12 left-1/2 hidden h-0.5 w-full bg-border lg:block transition-all duration-1000 origin-left ${
                    isVisible ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ transitionDelay: isVisible ? `${index * 200 + 300}ms` : "0ms" }}
                />
              )}
              <div className="relative flex flex-col items-center text-center group cursor-default">
                <div className="flex size-24 items-center justify-center rounded-full bg-secondary border border-border group-hover:border-accent/50 group-hover:bg-accent/10 transition-all duration-300">
                  <item.icon className="size-10 text-accent group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mt-6 text-sm font-medium text-accent">{item.step}</div>
                <h3 className="mt-2 text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
