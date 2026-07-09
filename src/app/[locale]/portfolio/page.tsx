'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import Header from '@/components/header';

import { projects } from '@/constants/projects';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useTranslation } from '@/hooks/useTranslation';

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
  const t = useTranslation();
  const name = t(`PORTFOLIO.PROJECTS.${project.nameKey}.NAME`) || project.nameKey;
  const category = t(`PORTFOLIO.PROJECTS.${project.nameKey}.CATEGORY`) || project.categoryKey;
  const description = t(`PORTFOLIO.PROJECTS.${project.nameKey}.DESCRIPTION`) || project.descriptionKey;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: isVisible ? `${(index % 2) * 150}ms` : '0ms' }}
    >
      <div className='group rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-lg hover:shadow-accent/5 flex flex-col h-full'>
        <div className='relative h-72 overflow-hidden group'>
          <Image
            src={project.image}
            alt={name}
            width={600}
            height={400}
            className='object-cover object-top transition-all duration-10000 group-hover:object-bottom w-full h-full'
          />
        </div>

        <div className='p-5 flex flex-col grow'>
          <p className='text-xs font-semibold text-accent uppercase tracking-wider'>
            {category}
          </p>

          <h3 className='mt-2 text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
            {name}
          </h3>

          <p className='mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-4 grow'>
            {description}
          </p>

          {project.url && project.url !== '#' && (
            <Link
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center justify-center mt-3 transition-opacity duration-300'
            >
              <span className='px-5 py-2 text-sm font-semibold text-accent hover:text-accent hover:bg-secondary rounded-full border border-white/40 not-dark:border-black/40 backdrop-blur-sm'>
                {t('PORTFOLIO.VIEW_PROJECT')}
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function LogoProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
  });
  const t = useTranslation();
  const name = t(`PORTFOLIO.PROJECTS.${project.nameKey}.NAME`) || project.nameKey;
  const category = t(`PORTFOLIO.PROJECTS.${project.nameKey}.CATEGORY`) || project.categoryKey;
  const description = t(`PORTFOLIO.PROJECTS.${project.nameKey}.DESCRIPTION`) || project.descriptionKey;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: isVisible ? `${(index % 2) * 150}ms` : '0ms' }}
    >
      <div className='group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-accent/40 transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 flex flex-col h-full'>
        <div className='relative h-72 bg-secondary/40 flex items-center justify-center overflow-hidden'>
          <Image
            src={project.image || '/placeholder.svg'}
            alt={name}
            width={600}
            height={400}
            className='object-contain p-4 transition-transform duration-500 group-hover:scale-110 w-full h-full'
          />

          <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
        </div>

        <div className='p-5 flex flex-col grow'>
          <p className='text-xs font-semibold text-accent uppercase tracking-wider'>
            {category}
          </p>

          <h3 className='mt-2 text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
            {name}
          </h3>

          <p className='mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-4 grow'>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const t = useTranslation();
  const { ref: heroRef, isVisible: heroVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.3 });

  const allLabel = t('PORTFOLIO.ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>(allLabel);

  const categories = useMemo(() => {
    const catKeys = ['Food & Beverage', 'Automotive', 'E-commerce', 'Health & Wellness', 'Pet Services', 'Logo Design'];
    const translated = catKeys.map(k => t(`PORTFOLIO.CATEGORIES.${k}`) || k);
    return [allLabel, ...translated];
  }, [allLabel, t]);

  const catKeyMap = useMemo(() => {
    const catKeys = ['Food & Beverage', 'Automotive', 'E-commerce', 'Health & Wellness', 'Pet Services', 'Logo Design'];
    const map: Record<string, string> = {};
    catKeys.forEach(k => {
      map[t(`PORTFOLIO.CATEGORIES.${k}`) || k] = k;
    });
    return map;
  }, [t]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === allLabel) return projects;
    const rawKey = catKeyMap[selectedCategory] || selectedCategory;
    return projects.filter(p => p.categoryKey === rawKey);
  }, [selectedCategory, allLabel, catKeyMap]);

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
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
                {t('PORTFOLIO.HERO_TITLE')}
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                {t('PORTFOLIO.HERO_DESC')}
              </p>
            </div>
          </div>
        </section>

        <section className='pb-12'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='flex flex-wrap gap-3 justify-center lg:justify-start'>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-full cursor-pointer text-sm font-medium transition-all duration-300 ${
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

        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            {filteredProjects.length > 0 ? (
              <div className='grid gap-8 lg:grid-cols-3'>
                {filteredProjects.map((project, index) =>
                  project.categoryKey === 'Logo Design' ? (
                    <LogoProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ) : (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ),
                )}
              </div>
            ) : (
              <div className='text-center py-12'>
                <p className='text-muted-foreground text-lg'>
                  {t('PORTFOLIO.NO_PROJECTS')}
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
