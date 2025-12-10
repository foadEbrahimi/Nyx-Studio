import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, Heart, Users, Zap } from 'lucide-react';

const values = [
  {
    icon: Zap,
    title: 'Speed',
    description:
      'We deliver fast without cutting corners. Your website launched in weeks, not months.',
  },
  {
    icon: Heart,
    title: 'Simplicity',
    description:
      'Clean, intuitive designs that your customers will love and you can easily manage.',
  },
  {
    icon: Eye,
    title: 'Modern Design',
    description:
      'Contemporary aesthetics that make your business look as professional as the big brands.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description:
      "We're not just vendors — we're partners invested in your success and growth.",
  },
];

const team = [
  {
    name: 'Alex Rivera',
    role: 'Founder & Lead Designer',
    bio: 'Former agency designer with 8+ years helping brands tell their story through design.',
  },
  {
    name: 'Jordan Kim',
    role: 'Lead Developer',
    bio: 'Full-stack developer passionate about creating fast, accessible web experiences.',
  },
  {
    name: 'Sam Taylor',
    role: 'Project Manager',
    bio: 'Keeps everything running smoothly and ensures every project exceeds expectations.',
  },
];

export default function AboutPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* Hero */}
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance'>
                Small Team, Big Results
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                We're a small startup with a big mission: helping local
                businesses compete with major brands through beautiful,
                effective web design.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div>
                <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  Our Story
                </h2>
                <div className='mt-6 space-y-4 text-muted-foreground leading-relaxed'>
                  <p>
                    We started Nyx-Studio after seeing too many local businesses
                    struggle with outdated, slow websites — or no website at
                    all. While big corporations had teams of designers and
                    developers, local shops were left behind.
                  </p>
                  <p>
                    We believed that every business, no matter the size,
                    deserves a professional online presence. So we set out to
                    bridge that gap with affordable, high-quality web design
                    tailored for local businesses.
                  </p>
                  <p>
                    Today, we've helped over 50 local businesses transform their
                    online presence, increase their customer base, and compete
                    effectively in the digital age.
                  </p>
                </div>
              </div>
              <div className='relative aspect-square rounded-2xl bg-card border border-border overflow-hidden'>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='text-center p-8'>
                    <div className='text-6xl font-bold text-accent'>50+</div>
                    <div className='mt-2 text-lg text-foreground'>
                      Local Businesses Helped
                    </div>
                    <div className='mt-1 text-sm text-muted-foreground'>
                      and counting
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                What We Believe In
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                Our philosophy guides everything we do.
              </p>
            </div>

            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
              {values.map(value => (
                <Card
                  key={value.title}
                  className='bg-background border-border text-center'
                >
                  <CardContent className='p-6'>
                    <div className='mx-auto flex size-12 items-center justify-center rounded-lg bg-secondary border border-border'>
                      <value.icon className='size-6 text-accent' />
                    </div>
                    <h3 className='mt-4 text-lg font-semibold text-foreground'>
                      {value.title}
                    </h3>
                    <p className='mt-2 text-sm text-muted-foreground leading-relaxed'>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className='py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Meet the Team
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                A small but mighty crew dedicated to your success.
              </p>
            </div>

            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
              {team.map(member => (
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
                    <p className='text-sm text-accent'>{member.role}</p>
                    <p className='mt-3 text-sm text-muted-foreground leading-relaxed'>
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why We Exist */}
        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-3xl text-center'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Why We Exist
              </h2>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                Local businesses are the backbone of our communities. They
                deserve to thrive in the digital age, not be left behind. We
                exist to level the playing field — giving small shops the same
                professional online presence that big brands enjoy, at a price
                they can afford.
              </p>
              <p className='mt-4 text-lg text-muted-foreground leading-relaxed'>
                When local businesses succeed, communities prosper. That's why
                we're passionate about what we do.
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
