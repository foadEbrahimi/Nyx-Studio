'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';

export function ServiceCostCalculator() {
  const t = useTranslation();

  const PLANS = [
    { name: 'Standard', nameKey: 'standard', price: 15000000, desc: 'Suitable for simple and introductory websites' },
    { name: 'Professional', nameKey: 'professional', price: 25000000, desc: 'For growing businesses' },
    { name: 'Enterprise', nameKey: 'enterprise', price: 60000000, desc: 'Large and complex projects' },
  ];

  const ADDONS = [
    { id: 'seo', label: 'SEO Optimization', price: 5000000 },
    { id: 'chatbot', label: 'Smart Chatbot', price: 7000000 },
    { id: 'pwa', label: 'Web App (PWA)', price: 3000000 },
    { id: 'redesign', label: 'Website Redesign', price: 8000000 },
  ];

  const SITE_TYPES = [
    { label: 'Real Estate', recommendedPlan: 'professional', recommendedAddons: ['seo'] },
    { label: 'Online Store', recommendedPlan: 'enterprise', recommendedAddons: ['seo', 'pwa'] },
    { label: 'Blog / Content Site', recommendedPlan: 'standard', recommendedAddons: ['seo'] },
    { label: 'Personal Portfolio', recommendedPlan: 'standard', recommendedAddons: [] },
    { label: 'Other', recommendedPlan: 'standard', recommendedAddons: [] },
  ];

  const formatPrice = (price: number) => price.toLocaleString('en-US') + ' ' + t('CALCULATOR.TOMAN');

  const [siteType, setSiteType] = useState('Real Estate');
  const [plan, setPlan] = useState('Standard');
  const [addons, setAddons] = useState<string[]>([]);
  const [support, setSupport] = useState(0);
  const [customMessage, setCustomMessage] = useState('');

  useEffect(() => {
    const site = SITE_TYPES.find(s => s.label === siteType);
    if (site) {
      const matchedPlan = PLANS.find(p => p.nameKey === site.recommendedPlan);
      if (matchedPlan) setPlan(matchedPlan.name);
      setAddons(site.recommendedAddons);
    }
  }, [siteType]);

  const basePrice = PLANS.find(p => p.name === plan)!.price;

  const addonsPrice = useMemo(
    () =>
      addons.reduce((sum, id) => sum + ADDONS.find(a => a.id === id)!.price, 0),
    [addons],
  );

  const supportPrice = support * 1000000;
  const total = basePrice + addonsPrice + supportPrice;

  const toggleAddon = (id: string) =>
    setAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id],
    );

  const summaryText = `
Hello, I'm requesting a cost estimate with the following details:

Site Type: ${siteType}
Selected Plan: ${plan} (${formatPrice(basePrice)})
Add-ons: ${
    addons.length > 0
      ? addons.map(id => ADDONS.find(a => a.id === id)!.label).join(', ')
      : 'None'
  } (${formatPrice(addonsPrice)})
Support: ${support} months (${formatPrice(supportPrice)})
Total: ${formatPrice(total)}

${customMessage ? `Additional Message: ${customMessage}` : ''}
`;

  const sendEmail = () => {
    const subject = encodeURIComponent('Service Cost Estimate Request');
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:nyxStudio.team@proton.me?subject=${subject}&body=${body}`;
  };

  return (
    <section className='pb-10 px-5'>
      <div className='text-center mb-10'>
        <h1 className='text-3xl md:text-4xl font-bold'>
          {t('CALCULATOR.TITLE')}
        </h1>
        <p className='text-muted-foreground mt-2'>
          {t('CALCULATOR.DESC')}
        </p>
      </div>

      <div className='max-w-5xl mx-auto grid md:grid-cols-3 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>{t('CALCULATOR.STEP_SITE')}</CardTitle>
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
            <CardTitle>{t('CALCULATOR.STEP_PLAN')}</CardTitle>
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
            <CardTitle>{t('CALCULATOR.STEP_ADDONS')}</CardTitle>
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
              <Label>{t('CALCULATOR.SUPPORT_LABEL')}</Label>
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
            <CardTitle>{t('CALCULATOR.STEP_SUMMARY')}</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <div className='whitespace-pre-wrap bg-muted/20 p-3 rounded text-right'>
              {summaryText}
            </div>

            <Button onClick={sendEmail} className='w-full cursor-pointer'>
              {t('CALCULATOR.SEND_REQUEST')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
