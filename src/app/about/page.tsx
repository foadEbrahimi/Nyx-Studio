'use client';

import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import Header from '@/components/header';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import { Eye, Heart, Users, Zap } from 'lucide-react';
import Image from 'next/image';

const valueIcons = [Zap, Heart, Eye, Users];

export default function AboutPage() {
  const t = useTranslation();

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance'>
                {t('ABOUT.HERO_TITLE')}
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                {t('ABOUT.HERO_DESC')}
              </p>
            </div>
          </div>
        </section>

        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div>
                <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {t('ABOUT.STORY_TITLE')}
                </h2>
                <div className='mt-6 space-y-4 text-muted-foreground leading-relaxed'>
                  <p>{t('ABOUT.STORY_P1')}</p>
                  <p>{t('ABOUT.STORY_P2')}</p>
                  <p>{t('ABOUT.STORY_P3')}</p>
                </div>
              </div>
              <div className='relative aspect-square rounded-2xl bg-card border border-border overflow-hidden'>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='text-center p-8'>
                    <div className='text-6xl font-bold text-accent'>50+</div>
                    <div className='mt-2 text-lg text-foreground'>
                      {t('ABOUT.BUSINESSES_HELPED')}
                    </div>
                    <div className='mt-1 text-sm text-muted-foreground'>
                      {t('ABOUT.AND_GROWING')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                {t('ABOUT.VALUES_TITLE')}
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                {t('ABOUT.VALUES_DESC')}
              </p>
            </div>
            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
              {[
                {
                  titleKey: 'ABOUT.VALUE_SPEED_TITLE',
                  descKey: 'ABOUT.VALUE_SPEED_DESC',
                },
                {
                  titleKey: 'ABOUT.VALUE_SIMPLICITY_TITLE',
                  descKey: 'ABOUT.VALUE_SIMPLICITY_DESC',
                },
                {
                  titleKey: 'ABOUT.VALUE_DESIGN_TITLE',
                  descKey: 'ABOUT.VALUE_DESIGN_DESC',
                },
                {
                  titleKey: 'ABOUT.VALUE_COLLABORATION_TITLE',
                  descKey: 'ABOUT.VALUE_COLLABORATION_DESC',
                },
              ].map((value, i) => (
                <Card
                  key={value.titleKey}
                  className='bg-background border-border text-center'
                >
                  <CardContent className='p-6'>
                    <div className='mx-auto flex size-12 items-center justify-center rounded-lg bg-secondary border border-border'>
                      {(() => {
                        const Icon = valueIcons[i];
                        return <Icon className='size-6 text-accent' />;
                      })()}
                    </div>
                    <h3 className='mt-4 text-lg font-semibold text-foreground'>
                      {t(value.titleKey)}
                    </h3>
                    <p className='mt-2 text-sm text-muted-foreground leading-relaxed'>
                      {t(value.descKey)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className='py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                {t('ABOUT.TEAM_TITLE')}
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                {t('ABOUT.TEAM_DESC')}
              </p>
            </div>
            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
              {[
                {
                  name: 'Alex Rivera',
                  roleKey: 'ABOUT.TEAM_ROLE_FOUNDER',
                  bioKey: 'ABOUT.TEAM_BIO_FOUNDER',
                },
                {
                  name: 'Jordan Kim',
                  roleKey: 'ABOUT.TEAM_ROLE_DEV',
                  bioKey: 'ABOUT.TEAM_BIO_DEV',
                },
                {
                  name: 'Sam Taylor',
                  roleKey: 'ABOUT.TEAM_ROLE_PM',
                  bioKey: 'ABOUT.TEAM_BIO_PM',
                },
              ].map(member => (
                <Card key={member.name} className='bg-card border-border'>
                  <CardContent className='p-6 text-center'>
                    <div className='mx-auto size-20 rounded-full bg-secondary border border-border flex items-center justify-center'>
                      <span className='text-2xl font-bold text-accent'>
                        {member.name
                          .split(' ')
                          .map(n => n[0])
                          .join('')}
                      </span>
                    </div>
                    <h3 className='mt-4 text-lg font-semibold text-foreground'>
                      {member.name}
                    </h3>
                    <p className='text-sm text-accent'>{t(member.roleKey)}</p>
                    <p className='mt-3 text-sm text-muted-foreground leading-relaxed'>
                      {t(member.bioKey)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-3xl text-center'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                {t('ABOUT.WHY_TITLE')}
              </h2>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                {t('ABOUT.WHY_P1')}
              </p>
              <p className='mt-4 text-lg text-muted-foreground leading-relaxed'>
                {t('ABOUT.WHY_P2')}
              </p>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
