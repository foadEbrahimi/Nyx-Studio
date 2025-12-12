'use client';

import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import Image from 'next/image';
import { useMemo, useState } from 'react';

const projects = [
  {
    id: 1,
    name: 'Sweet Delights Bakery',
    category: 'E-commerce',
    description:
      'Complete online store redesign with ordering system. Increased online orders by 180% within two months of launch.',
    image: '/modern-bakery-website-mockup-dark-theme.jpg',
    tags: ['E-commerce', 'Redesign', 'Mobile-first'],
    results: '+180% online orders',
  },
  {
    id: 2,
    name: "Mike's Auto Repair",
    category: 'Service Business',
    description:
      'Professional website with appointment booking system for a local auto repair shop that previously had no online presence.',
    image: '/modern-auto-repair-website-mockup-dark-theme.jpg',
    tags: ['New Website', 'Booking System', 'Local SEO'],
    results: '+250% new customers',
  },
  {
    id: 3,
    name: 'Urban Style Boutique',
    category: 'Fashion Retail',
    description:
      'Fashion e-commerce store with inventory management and customer accounts. Modern, fast-loading design.',
    image: '/modern-fashion-boutique-website-mockup-dark-theme.jpg',
    tags: ['E-commerce', 'Fashion', 'Inventory'],
    results: '+320% online sales',
  },
  {
    id: 4,
    name: 'Green Thumb Nursery',
    category: 'Retail',
    description:
      'Catalog website with plant care guides and seasonal promotions for a local garden center and nursery.',
    image: '/modern-plant-nursery-website-mockup-dark-theme.jpg',
    tags: ['Catalog', 'Content', 'Local Business'],
    results: '+150% foot traffic',
  },
  {
    id: 5,
    name: "Bella's Hair Studio",
    category: 'Beauty & Wellness',
    description:
      'Elegant website with online booking, service menu, and gallery for a high-end hair salon.',
    image: '/modern-hair-salon-website-mockup-dark-theme.jpg',
    tags: ['Booking', 'Gallery', 'Beauty'],
    results: '+200% online bookings',
  },
  {
    id: 6,
    name: "Tony's Pizzeria",
    category: 'Restaurant',
    description:
      'Restaurant website with online menu, ordering system, and delivery tracking for a family-owned pizzeria.',
    image: '/modern-pizza-restaurant-website-mockup-dark-theme.jpg',
    tags: ['Restaurant', 'Online Ordering', 'Menu'],
    results: '+280% online orders',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: isVisible ? `${(index % 2) * 150}ms` : '0ms' }}
    >
      <div className='group rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-lg hover:shadow-accent/5 flex flex-col h-full'>
        {/* Image */}
        <div className='relative aspect-video overflow-hidden bg-secondary/50'>
          <Image
            src={project.image || '/placeholder.svg'}
            alt={project.name}
            fill
            className='object-cover group-hover:scale-105 transition-transform duration-500'
          />
        </div>

        {/* Content */}
        <div className='p-5 flex flex-col grow'>
          {/* Category */}
          <p className='text-xs font-semibold text-accent uppercase tracking-wider'>
            {project.category}
          </p>

          {/* Title */}
          <h3 className='mt-2 text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
            {project.name}
          </h3>

          {/* Description */}
          <p className='mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2 grow'>
            {project.description}
          </p>

          {/* Tags - Minimal */}
          <div className='mt-4 flex flex-wrap gap-1.5'>
            {project.tags.slice(0, 2).map(tag => (
              <span
                key={tag}
                className='text-xs bg-accent/10 text-accent px-2.5 py-1 rounded-full'
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 2 && (
              <span className='text-xs bg-accent/10 text-accent/70 px-2.5 py-1 rounded-full'>
                +{project.tags.length - 2}
              </span>
            )}
          </div>

          {/* Results */}
          <div className='mt-4 pt-4 border-t border-border/30'>
            <p className='text-xs text-muted-foreground uppercase tracking-wider'>
              Result
            </p>
            <p className='mt-1 text-base font-bold text-accent'>
              {project.results}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const { ref: heroRef, isVisible: heroVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.3 });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Extract unique categories
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  // Filter projects based on selected category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* Hero */}
        <section ref={heroRef} className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div
              className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
                heroVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance'>
                Our Portfolio
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                Real projects, real results. See how we've helped local
                businesses transform their online presence.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className='pb-12'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='flex flex-wrap gap-3 justify-center lg:justify-start'>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-accent text-accent-foreground shadow-lg shadow-accent/30'
                      : 'bg-card border border-border/50 text-foreground hover:border-accent/30 hover:bg-card/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            {filteredProjects.length > 0 ? (
              <div className='grid gap-8 lg:grid-cols-3'>
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className='text-center py-12'>
                <p className='text-muted-foreground text-lg'>
                  No projects found in this category.
                </p>
              </div>
            )}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
