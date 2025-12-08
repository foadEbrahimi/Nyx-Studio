import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-card border-t border-border py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Ready to Upgrade Your Business Online?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get a free sample website design for your business. No commitment, no pressure.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild className="group">
              <Link href="/contact">
                Get Your Free Demo
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
