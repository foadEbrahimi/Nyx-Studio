import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Our packages start at $499 for a basic single-page website and go up to $1,999 for a full-featured premium site with e-commerce. We also offer custom quotes for larger projects. Every project includes a free sample design so you can see exactly what you're getting before committing.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Most projects are completed within 2-3 weeks from approval of the design. Basic websites can be done in as little as 1 week, while more complex e-commerce sites may take 3-4 weeks. We'll give you a specific timeline after understanding your requirements.",
  },
  {
    question: "Do I need to provide content and images?",
    answer:
      "You can provide your own content and images, or we can help you create them. We offer copywriting and stock photography services as add-ons. For the free sample design, we'll use placeholder content to show you the layout and style.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Every website we build is fully responsive and mobile-first. This means it will look great and work perfectly on all devices — smartphones, tablets, and desktops. Mobile optimization is essential for reaching today's customers.",
  },
  {
    question: "Can you help with an existing website?",
    answer:
      "Yes! We offer website redesign services where we completely transform your existing site into a modern, professional platform. We can also migrate your content from your old site to the new one.",
  },
  {
    question: "What happens after my website is launched?",
    answer:
      "We offer ongoing maintenance packages starting at $49/month that include security updates, content changes, performance monitoring, and technical support. You can also choose to manage the site yourself — we'll provide training and documentation.",
  },
  {
    question: "Do you offer hosting?",
    answer:
      "We can set up hosting for you through reliable providers like Vercel or Netlify. Hosting is typically free for basic sites or starts at $20/month for higher-traffic sites. We'll recommend the best option based on your needs.",
  },
  {
    question: "Can I update the website myself?",
    answer:
      "Depending on the platform we build on, you may be able to make basic updates yourself. For more control, we can build your site with a content management system (CMS) that lets you easily edit text, images, and other content without any coding knowledge.",
  },
]

export function FAQSection() {
  return (
    <section className="bg-card border-y border-border py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-muted-foreground">Everything you need to know about working with us.</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
