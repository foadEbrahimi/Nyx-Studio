'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getIcon } from '@/lib/icon-map';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

interface ServiceCardProps {
  id: string;
  slug: string;
  iconName: string;
  title: string;
  description: string;
  features: string[];
}

export function ServiceCard({
  id,
  slug,
  iconName,
  title,
  description,
  features,
}: ServiceCardProps) {
  const IconComponent = getIcon(iconName);

  return (
    <Card
      key={id}
      id={id}
      className='bg-card border-border group hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 transition-all duration-500'
    >
      <CardHeader>
        <div className='mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary border border-border group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors'>
          <IconComponent className='size-6 text-accent' />
        </div>
        <CardTitle className='text-xl text-foreground group-hover:text-accent transition-colors'>
          {title}
        </CardTitle>
        <CardDescription className='text-muted-foreground'>
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className='space-y-3 mb-6'>
          {features.map(feature => (
            <li key={feature} className='flex items-start gap-3'>
              <Check className='size-5 shrink-0 text-accent mt-0.5' />
              <span className='text-sm text-muted-foreground'>{feature}</span>
            </li>
          ))}
        </ul>
        <Button
          variant='outline'
          asChild
          className='w-full group/btn bg-transparent'
        >
          <Link href={`/services/${slug}`}>
            Learn More
            <ArrowRight className='ml-2 size-4 transition-transform group-hover/btn:translate-x-1' />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
