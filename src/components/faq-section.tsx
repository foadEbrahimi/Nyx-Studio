'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useTranslation } from '@/hooks/useTranslation';

export function FAQSection() {
  const t = useTranslation();

  const items = t('FAQ.ITEMS') as Array<{
    QUESTION: string;
    ANSWER: string;
  }>;

  return (
    <section className='bg-card border-y border-border py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div className='mx-auto max-w-2xl text-center mb-16'>
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
            {t('FAQ.TITLE')}
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            {t('FAQ.DESCRIPTION')}
          </p>
        </div>

        <div className='mx-auto max-w-3xl'>
          <Accordion type='single' collapsible className='space-y-4'>
            {items.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className='bg-background border border-border rounded-lg px-6'
              >
                <AccordionTrigger className='text-right text-foreground hover:no-underline py-4'>
                  {faq.QUESTION}
                </AccordionTrigger>
                <AccordionContent className='text-muted-foreground leading-relaxed pb-4 text-right'>
                  {faq.ANSWER}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
