'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

function FloatingAstronaut() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Subtle parallax effect based on mouse position
        setMousePos({
          x: (e.clientX - centerX) * 0.02,
          y: (e.clientY - centerY) * 0.02,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className='relative w-64 h-64 md:w-80 md:h-80'>
      {/* Floating stars/particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className='absolute w-1.5 h-1.5 rounded-full bg-accent/60 animate-pulse'
          style={{
            top: `${15 + Math.random() * 70}%`,
            left: `${10 + Math.random() * 80}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Main astronaut illustration */}
      <div
        className='absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out'
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
        }}
      >
        <svg
          viewBox='0 0 200 200'
          className='w-48 h-48 md:w-64 md:h-64 drop-shadow-2xl'
          style={{ animation: 'float 6s ease-in-out infinite' }}
        >
          {/* Space helmet */}
          <defs>
            <radialGradient id='helmetGradient' cx='30%' cy='30%'>
              <stop offset='0%' stopColor='hsl(var(--muted))' />
              <stop offset='100%' stopColor='hsl(var(--secondary))' />
            </radialGradient>
            <linearGradient
              id='visorGradient'
              x1='0%'
              y1='0%'
              x2='100%'
              y2='100%'
            >
              <stop
                offset='0%'
                stopColor='hsl(var(--accent))'
                stopOpacity='0.8'
              />
              <stop
                offset='50%'
                stopColor='hsl(var(--accent))'
                stopOpacity='0.4'
              />
              <stop
                offset='100%'
                stopColor='hsl(var(--ring))'
                stopOpacity='0.6'
              />
            </linearGradient>
          </defs>

          {/* Body */}
          <ellipse
            cx='100'
            cy='130'
            rx='35'
            ry='45'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />

          {/* Helmet */}
          <circle
            cx='100'
            cy='70'
            r='40'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />

          {/* Visor */}
          <ellipse
            cx='100'
            cy='70'
            rx='28'
            ry='25'
            fill='url(#visorGradient)'
          />

          {/* Visor reflection */}
          <ellipse cx='90' cy='62' rx='8' ry='5' fill='white' opacity='0.4' />

          {/* Backpack */}
          <rect
            x='130'
            y='100'
            width='25'
            height='50'
            rx='5'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />

          {/* Arms */}
          <ellipse
            cx='55'
            cy='115'
            rx='15'
            ry='20'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
            style={{
              transformOrigin: '70px 115px',
              animation: 'wave 3s ease-in-out infinite',
            }}
          />
          <ellipse
            cx='145'
            cy='120'
            rx='15'
            ry='18'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />

          {/* Legs */}
          <ellipse
            cx='85'
            cy='175'
            rx='12'
            ry='20'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />
          <ellipse
            cx='115'
            cy='175'
            rx='12'
            ry='20'
            fill='url(#helmetGradient)'
            className='stroke-border'
            strokeWidth='2'
          />

          {/* Accent details */}
          <circle cx='140' cy='115' r='5' className='fill-accent' />
          <rect
            x='80'
            y='125'
            width='40'
            height='8'
            rx='2'
            className='fill-accent/50'
          />
        </svg>
      </div>

      {/* Floating connection cable */}
      <svg
        className='absolute inset-0 w-full h-full pointer-events-none'
        viewBox='0 0 320 320'
      >
        <path
          d='M 160 260 Q 200 300 260 280 Q 300 260 290 220'
          fill='none'
          className='stroke-muted-foreground/30'
          strokeWidth='2'
          strokeDasharray='6 4'
          style={{ animation: 'dash 20s linear infinite' }}
        />
      </svg>
    </div>
  );
}

export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className='min-h-screen bg-background relative overflow-hidden'>
      {/* Subtle background pattern */}
      <div
        className='absolute inset-0 opacity-[0.2] dark:opacity-[0.2] pointer-events-none'
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Subtle gradient orbs */}
      <div className='absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none' />
      <div className='absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none' />

      <Header />

      <main className='relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-12'>
        <div className='max-w-2xl mx-auto text-center'>
          {/* Large 404 text with animation */}
          <div
            className={`relative mb-8 transition-all duration-1000 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1
              className='text-[10rem] md:text-[14rem] font-bold leading-none tracking-tighter bg-gradient-to-b from-foreground via-foreground/80 to-foreground/20 bg-clip-text text-transparent select-none'
              style={{
                animation: mounted
                  ? 'pulse-soft 4s ease-in-out infinite'
                  : 'none',
              }}
            >
              404
            </h1>
            {/* Glow effect behind the number */}
            <div className='absolute inset-0 text-[10rem] md:text-[14rem] font-bold leading-none tracking-tighter text-accent/20 blur-2xl -z-10 select-none'>
              404
            </div>
          </div>

          {/* Floating astronaut illustration */}
          <div
            className={`flex justify-center mb-8 transition-all duration-1000 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <FloatingAstronaut />
          </div>

          {/* Friendly message */}
          <div
            className={`space-y-4 mb-10 transition-all duration-1000 delay-300 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className='text-2xl md:text-3xl font-semibold text-foreground'>
              Houston, we have a problem
            </h2>
            <p className='text-muted-foreground text-lg max-w-md mx-auto leading-relaxed'>
              Looks like you've drifted into uncharted space. The page you're
              looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* CTA buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              asChild
              size='lg'
              className='bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 group'
            >
              <Link href='/'>
                <Home className='mr-2 size-4 transition-transform group-hover:scale-110' />
                Back to Home
              </Link>
            </Button>
            <Button
              asChild
              variant='outline'
              size='lg'
              className='border-border hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group bg-transparent'
            >
              <Link href='/contact'>
                <ArrowLeft className='mr-2 size-4 transition-transform group-hover:-translate-x-1' />
                Contact Support
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(-2deg);
          }
          50% {
            transform: translateY(-20px) rotate(2deg);
          }
        }

        @keyframes wave {
          0%,
          100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(15deg);
          }
        }

        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.85;
          }
        }
      `}</style>
    </div>
  );
}
