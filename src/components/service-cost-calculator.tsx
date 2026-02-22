'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useEffect, useMemo, useState } from 'react';

const PLANS = [
  {
    name: 'استاندارد',
    price: 15000000,
    desc: 'مناسب سایت‌های ساده و معرفی خدمات',
  },
  { name: 'حرفه‌ای', price: 25000000, desc: 'برای کسب‌وکارهای در حال رشد' },
  { name: 'سازمانی', price: 60000000, desc: 'پروژه‌های بزرگ و پیچیده' },
];

const ADDONS = [
  { id: 'seo', label: 'بهینه‌سازی سئو', price: 5000000 },
  { id: 'chatbot', label: 'چت‌بات هوشمند', price: 7000000 },
  { id: 'pwa', label: 'وب‌اپلیکیشن (PWA)', price: 3000000 },
  { id: 'redesign', label: 'بازطراحی سایت', price: 8000000 },
];

const SITE_TYPES = [
  { label: 'املاک', recommendedPlan: 'حرفه‌ای', recommendedAddons: ['seo'] },
  {
    label: 'فروشگاه اینترنتی',
    recommendedPlan: 'سازمانی',
    recommendedAddons: ['seo', 'pwa'],
  },
  {
    label: 'وبلاگ / سایت محتوایی',
    recommendedPlan: 'استاندارد',
    recommendedAddons: ['seo'],
  },
  {
    label: 'نمونه‌کار شخصی',
    recommendedPlan: 'استاندارد',
    recommendedAddons: [],
  },
  { label: 'سایر', recommendedPlan: 'استاندارد', recommendedAddons: [] },
];

const formatPrice = (price: number) => price.toLocaleString('fa-IR') + ' تومان';

export function ServiceCostCalculator() {
  const [siteType, setSiteType] = useState('املاک');
  const [plan, setPlan] = useState('استاندارد');
  const [addons, setAddons] = useState<string[]>([]);
  const [support, setSupport] = useState(0);
  const [customMessage, setCustomMessage] = useState('');

  useEffect(() => {
    const site = SITE_TYPES.find(s => s.label === siteType);
    if (site) {
      setPlan(site.recommendedPlan);
      setAddons(site.recommendedAddons);
    }
  }, [siteType]);

  const basePrice = PLANS.find(p => p.name === plan)!.price;

  const addonsPrice = useMemo(
    () =>
      addons.reduce((sum, id) => sum + ADDONS.find(a => a.id === id)!.price, 0),
    [addons],
  );

  const supportPrice = support * 1000000; // هر ماه پشتیبانی ۱ میلیون تومان
  const total = basePrice + addonsPrice + supportPrice;

  const toggleAddon = (id: string) =>
    setAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id],
    );

  const summaryText = `
سلام، درخواست برآورد هزینه با مشخصات زیر را دارم:

نوع سایت: ${siteType}
پلن انتخابی: ${plan} (${formatPrice(basePrice)})
افزونه‌ها: ${
    addons.length > 0
      ? addons.map(id => ADDONS.find(a => a.id === id)!.label).join('، ')
      : 'ندارد'
  } (${formatPrice(addonsPrice)})
پشتیبانی: ${support} ماه (${formatPrice(supportPrice)})
مجموع کل: ${formatPrice(total)}

${customMessage ? `پیام تکمیلی: ${customMessage}` : ''}
`;

  const sendEmail = () => {
    const subject = encodeURIComponent('درخواست برآورد هزینه خدمات');
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:nyxStudio.team@proton.me?subject=${subject}&body=${body}`;
  };

  return (
    <section className='pb-10 px-5'>
      <div className='text-center mb-10'>
        <h1 className='text-3xl md:text-4xl font-bold'>
          محاسبه‌گر هوشمند هزینه خدمات
        </h1>
        <p className='text-muted-foreground mt-2'>
          نوع سایت، پلن و امکانات موردنظر خود را انتخاب کنید و بلافاصله برآورد
          هزینه را ببینید.
        </p>
      </div>

      <div className='max-w-5xl mx-auto grid md:grid-cols-3 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>۰. انتخاب نوع سایت</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {SITE_TYPES.map(s => (
              <button
                key={s.label}
                onClick={() => setSiteType(s.label)}
                className={`w-full text-right p-4 rounded-lg border transition ${
                  siteType === s.label
                    ? 'border-primary bg-primary/5'
                    : 'hover:border-primary/40'
                }`}
              >
                {s.label}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>۱. انتخاب پلن</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {PLANS.map(p => (
              <button
                key={p.name}
                onClick={() => setPlan(p.name)}
                className={`w-full text-right p-4 rounded-lg border transition ${
                  plan === p.name
                    ? 'border-primary bg-primary/5'
                    : 'hover:border-primary/40'
                }`}
              >
                <div className='font-semibold'>{p.name}</div>
                <div className='text-sm text-muted-foreground'>{p.desc}</div>
                <div className='mt-1 font-bold text-primary'>
                  {formatPrice(p.price)}
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>۲. امکانات اختیاری</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {ADDONS.map(a => (
              <label
                key={a.id}
                className='flex justify-between items-center p-3 border rounded-lg cursor-pointer'
              >
                <div className='flex items-center gap-2'>
                  <Checkbox
                    checked={addons.includes(a.id)}
                    onCheckedChange={() => toggleAddon(a.id)}
                  />
                  <span>{a.label}</span>
                </div>
                <span className='text-sm text-primary'>
                  +{formatPrice(a.price)}
                </span>
              </label>
            ))}

            <Separator />

            <div className='space-y-2'>
              <Label>مدت پشتیبانی (ماه)</Label>
              <Input
                type='number'
                min={0}
                value={support}
                onChange={e => setSupport(+e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className='bg-primary/5 md:col-span-3'>
          <CardHeader>
            <CardTitle>۳. خلاصه درخواست</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <div className='whitespace-pre-wrap bg-muted/20 p-3 rounded text-right'>
              {summaryText}
            </div>

            <Button onClick={sendEmail} className='w-full cursor-pointer'>
              ارسال درخواست از طریق ایمیل
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
