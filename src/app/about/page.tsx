'use client';

import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import Header from '@/components/header';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, Heart, Users, Zap } from 'lucide-react';
import Image from 'next/image';

const values = [
  {
    icon: Zap,
    title: 'سرعت',
    description:
      'ما سریع و بدون کوتاه آمدن از کیفیت کار تحویل می‌دهیم. وب‌سایت شما در هفته‌ها، نه ماه‌ها، راه‌اندازی می‌شود.',
  },
  {
    icon: Heart,
    title: 'سادگی',
    description:
      'طراحی‌های تمیز و کاربرپسند که مشتریان شما دوست خواهند داشت و شما به راحتی مدیریت می‌کنید.',
  },
  {
    icon: Eye,
    title: 'طراحی مدرن',
    description:
      'زیبایی‌شناسی به‌روز که کسب‌وکار شما را حرفه‌ای و هم‌تراز برندهای بزرگ نشان می‌دهد.',
  },
  {
    icon: Users,
    title: 'همکاری',
    description:
      'ما فقط ارائه‌دهنده نیستیم — شریک شما هستیم و موفقیت و رشدتان برایمان اهمیت دارد.',
  },
];

const team = [
  {
    name: 'الکس ریورا',
    role: 'بنیان‌گذار و طراح ارشد',
    bio: 'طراح سابق آژانس با بیش از ۸ سال تجربه در کمک به برندها برای بیان داستانشان از طریق طراحی.',
  },
  {
    name: 'جوردن کیم',
    role: 'توسعه‌دهنده ارشد',
    bio: 'توسعه‌دهنده فول‌استک که به ایجاد تجربه‌های وب سریع و در دسترس علاقه‌مند است.',
  },
  {
    name: 'سم تیلور',
    role: 'مدیر پروژه',
    bio: 'همه چیز را روان نگه می‌دارد و اطمینان می‌دهد که هر پروژه فراتر از انتظارات پیش می‌رود.',
  },
];

export default function AboutPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* هیرو */}
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance'>
                تیم کوچک، نتایج بزرگ
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                ما یک استارتاپ کوچک با ماموریت بزرگ هستیم: کمک به کسب‌وکارهای
                محلی برای رقابت با برندهای بزرگ از طریق طراحی وب زیبا و مؤثر.
              </p>
            </div>
          </div>
        </section>

        {/* بخش داستان ما */}
        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div>
                <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  داستان ما
                </h2>
                <div className='mt-6 space-y-4 text-muted-foreground leading-relaxed'>
                  <p>
                    Nyx-Studio را پس از مشاهده مشکلات بسیاری از کسب‌وکارهای محلی
                    با وب‌سایت‌های قدیمی و کند — یا بدون وب‌سایت — راه‌اندازی
                    کردیم. در حالی که شرکت‌های بزرگ تیم‌های طراح و توسعه‌دهنده
                    داشتند، فروشگاه‌های محلی عقب می‌ماندند.
                  </p>
                  <p>
                    ما باور داشتیم که هر کسب‌وکار، فارغ از اندازه، شایسته حضور
                    حرفه‌ای آنلاین است. بنابراین تلاش کردیم این شکاف را با طراحی
                    وب باکیفیت و مقرون‌به‌صرفه پر کنیم، مخصوص کسب‌وکارهای محلی.
                  </p>
                  <p>
                    تا امروز، به بیش از ۵۰ کسب‌وکار محلی کمک کرده‌ایم تا حضور
                    آنلاین خود را بهبود دهند، مشتریان بیشتری جذب کنند و در عصر
                    دیجیتال به‌طور مؤثر رقابت کنند.
                  </p>
                </div>
              </div>
              <div className='relative aspect-square rounded-2xl bg-card border border-border overflow-hidden'>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='text-center p-8'>
                    <div className='text-6xl font-bold text-accent'>50+</div>
                    <div className='mt-2 text-lg text-foreground'>
                      کسب‌وکار محلی کمک شده
                    </div>
                    <div className='mt-1 text-sm text-muted-foreground'>
                      و همچنان ادامه دارد
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ارزش‌ها */}
        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                ارزش‌های ما
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                فلسفه ما هدایتگر همه کارهای ما است.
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

        {/* تیم */}
        <section className='py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                تیم ما
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                تیمی کوچک اما توانمند که به موفقیت شما متعهد است.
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

        <Image src={''} alt='' placeholder='blur' />

        {/* چرا وجود داریم */}
        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-3xl text-center'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                چرا وجود داریم
              </h2>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                کسب‌وکارهای محلی ستون فقرات جوامع ما هستند. آن‌ها شایسته موفقیت
                در عصر دیجیتال هستند و نباید عقب بمانند. ما وجود داریم تا میدان
                رقابت را برابر کنیم — دادن حضور حرفه‌ای آنلاین به فروشگاه‌های
                کوچک، همانند برندهای بزرگ، با قیمتی که توان پرداخت دارند.
              </p>
              <p className='mt-4 text-lg text-muted-foreground leading-relaxed'>
                وقتی کسب‌وکارهای محلی موفق می‌شوند، جامعه رشد می‌کند. به همین
                دلیل ما عاشق کاری هستیم که انجام می‌دهیم.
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
