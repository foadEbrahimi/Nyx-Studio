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
    { name: t('CALCULATOR.PLANS.STANDARD.NAME'), nameKey: 'standard', price: 499, desc: t('CALCULATOR.PLANS.STANDARD.DESC') },
    { name: t('CALCULATOR.PLANS.PROFESSIONAL.NAME'), nameKey: 'professional', price: 1299, desc: t('CALCULATOR.PLANS.PROFESSIONAL.DESC') },
    { name: t('CALCULATOR.PLANS.ENTERPRISE.NAME'), nameKey: 'enterprise', price: 2499, desc: t('CALCULATOR.PLANS.ENTERPRISE.DESC') },
  ];

  const ADDONS = [
    { id: 'seo', label: t('CALCULATOR.ADDONS.SEO'), price: 199 },
    { id: 'chatbot', label: t('CALCULATOR.ADDONS.CHATBOT'), price: 299 },
    { id: 'pwa', label: t('CALCULATOR.ADDONS.PWA'), price: 149 },
    { id: 'redesign', label: t('CALCULATOR.ADDONS.REDESIGN'), price: 399 },
  ];

  const SITE_TYPES = [
    { label: t('CALCULATOR.SITE_TYPES.REAL_ESTATE'), recommendedPlan: 'professional', recommendedAddons: ['seo'] },
    { label: t('CALCULATOR.SITE_TYPES.ONLINE_STORE'), recommendedPlan: 'enterprise', recommendedAddons: ['seo', 'pwa'] },
    { label: t('CALCULATOR.SITE_TYPES.BLOG'), recommendedPlan: 'standard', recommendedAddons: ['seo'] },
    { label: t('CALCULATOR.SITE_TYPES.PORTFOLIO'), recommendedPlan: 'standard', recommendedAddons: [] },
    { label: t('CALCULATOR.SITE_TYPES.OTHER'), recommendedPlan: 'standard', recommendedAddons: [] },
  ];

  const formatPrice = (price: number) => '$' + price.toLocaleString('en-US');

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

  const supportPrice = support * 49; // $49/month for support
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
