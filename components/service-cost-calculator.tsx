'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useMemo, useState, useEffect } from 'react';

const PLANS = [
  { name: 'Standard', price: 330, desc: 'Best for simple websites' },
  { name: 'Professional', price: 470, desc: 'Growing businesses' },
  { name: 'Enterprise', price: 1170, desc: 'Complex & high scale projects' },
];

const ADDONS = [
  { id: 'seo', label: 'SEO Optimization', price: 107 },
  { id: 'chatbot', label: 'AI Chatbot', price: 143 },
  { id: 'pwa', label: 'PWA / Web App', price: 36 },
  { id: 'redesign', label: 'Website Redesign', price: 167 },
];

const SITE_TYPES = [
  {
    label: 'Real Estate',
    recommendedPlan: 'Professional',
    recommendedAddons: ['seo'],
  },
  {
    label: 'E-commerce',
    recommendedPlan: 'Enterprise',
    recommendedAddons: ['seo', 'pwa'],
  },
  {
    label: 'Blog / Content',
    recommendedPlan: 'Standard',
    recommendedAddons: ['seo'],
  },
  { label: 'Portfolio', recommendedPlan: 'Standard', recommendedAddons: [] },
  { label: 'Other', recommendedPlan: 'Standard', recommendedAddons: [] },
];

export function ServiceCostCalculator() {
  const [siteType, setSiteType] = useState('Real Estate');
  const [plan, setPlan] = useState('Standard');
  const [addons, setAddons] = useState<string[]>([]);
  const [support, setSupport] = useState(0);
  const [customMessage, setCustomMessage] = useState('');

  // Set recommended plan and add-ons based on site type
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
    [addons]
  );

  const total = basePrice + addonsPrice + support * 12;

  const toggleAddon = (id: string) =>
    setAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );

  const summaryText = `
Hi, I have a service request with the following specifications:

Site Type: ${siteType}
Plan: ${plan} ($${basePrice})
Add-ons: ${
    addons.length > 0
      ? addons.map(id => ADDONS.find(a => a.id === id)!.label).join(', ')
      : 'None'
  } ($${addonsPrice})
Support: ${support} month(s) ($${support * 12})
Total: $${total}

${customMessage ? `Additional Message: ${customMessage}` : ''}
`;

  const sendEmail = () => {
    const subject = encodeURIComponent('Service Quote Request');
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:nyxStudio.team@proton.me?subject=${subject}&body=${body}`;
  };

  return (
    <section className='pb-10 px-5'>
      <div className='text-center mb-10'>
        <h1 className='text-3xl md:text-4xl font-bold'>
          Smart Service Cost Calculator
        </h1>
        <p className='text-muted-foreground mt-2'>
          Select your site type, plan, add-ons, and get your quote instantly
        </p>
      </div>

      <div className='max-w-5xl mx-auto grid md:grid-cols-3 gap-6'>
        {/* STEP 0: Site Type */}
        <Card>
          <CardHeader>
            <CardTitle>0. Choose Site Type</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {SITE_TYPES.map(s => (
              <button
                key={s.label}
                onClick={() => setSiteType(s.label)}
                className={`w-full text-left p-4 rounded-lg border transition ${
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

        {/* STEP 1: Choose Plan */}
        <Card>
          <CardHeader>
            <CardTitle>1. Choose a Plan</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {PLANS.map(p => (
              <button
                key={p.name}
                onClick={() => setPlan(p.name)}
                className={`w-full text-left p-4 rounded-lg border transition ${
                  plan === p.name
                    ? 'border-primary bg-primary/5'
                    : 'hover:border-primary/40'
                }`}
              >
                <div className='font-semibold'>{p.name}</div>
                <div className='text-sm text-muted-foreground'>{p.desc}</div>
                <div className='mt-1 font-bold text-primary'>${p.price}</div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* STEP 2: Optional Add-ons */}
        <Card>
          <CardHeader>
            <CardTitle>2. Optional Add-ons</CardTitle>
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
                <span className='text-sm text-primary'>+${a.price}</span>
              </label>
            ))}

            <Separator />

            <div className='space-y-2'>
              <Label>Support (months)</Label>
              <Input
                type='number'
                min={0}
                value={support}
                onChange={e => setSupport(+e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* STEP 3: Custom Message */}
        <Card>
          <CardHeader>
            <CardTitle>3. Additional Message</CardTitle>
          </CardHeader>
          <CardContent className='space-y-2'>
            <Label>Write any additional message you want to include:</Label>
            <Input
              type='text'
              value={customMessage}
              onChange={e => setCustomMessage(e.target.value)}
              placeholder='e.g., I need this by next month'
            />
          </CardContent>
        </Card>

        {/* STEP 4: Summary */}
        <Card className='bg-primary/5 md:col-span-3'>
          <CardHeader>
            <CardTitle>4. Summary</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <div className='whitespace-pre-wrap bg-muted/20 p-3 rounded'>
              {summaryText}
            </div>

            <div className='flex gap-3 mt-3'>
              <Button
                onClick={sendEmail}
                className='flex-1 cursor-pointer'
                variant='default'
              >
                Email Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
