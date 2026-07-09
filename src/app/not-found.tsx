'use client';

import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='min-h-screen bg-background flex flex-col items-center justify-center px-6'>
      <h1 className='text-[8rem] font-bold leading-none tracking-tighter bg-linear-to-b from-foreground to-foreground/20 bg-clip-text text-transparent select-none'>
        404
      </h1>
      <h2 className='mt-4 text-2xl font-semibold text-foreground'>
        Page Not Found
      </h2>
      <p className='mt-2 text-muted-foreground text-lg max-w-md text-center leading-relaxed'>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild size='lg' className='mt-8 bg-accent text-accent-foreground hover:bg-accent/90'>
        <Link href='/en'>
          <Home className='mr-2 size-4' />
          Back to Home
        </Link>
      </Button>
    </div>
  );
}
