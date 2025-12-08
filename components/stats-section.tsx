const stats = [
  { value: "50+", label: "Websites Delivered", description: "for local businesses" },
  { value: "98%", label: "Client Satisfaction", description: "happy customers" },
  { value: "2 weeks", label: "Average Delivery", description: "from start to launch" },
  { value: "3x", label: "More Customers", description: "reported by our clients" },
]

export function StatsSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-foreground lg:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm font-medium text-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
