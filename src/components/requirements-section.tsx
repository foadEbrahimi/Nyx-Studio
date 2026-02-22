'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle2, Send } from 'lucide-react';
import { useState } from 'react';

export function RequirementsSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', requirements: '' });
    }, 3000);
  };

  return (
    <section className='w-full py-16 md:py-24 bg-linear-to-b from-background/50 via-background to-muted/30'>
      <div className='container px-4 md:px-6 max-w-4xl mx-auto'>
        <div className='text-center space-y-4 mb-12'>
          <h2 className='text-3xl md:text-4xl font-bold tracking-tight'>
            Share Your Requirements
          </h2>
          <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
            Tell us about your project and get a personalized quote. Our team
            will review your requirements and reach out with a customized
            solution.
          </p>
        </div>

        <div className='grid gap-8 md:grid-cols-2'>
          {/* Benefits List */}
          <div className='space-y-6'>
            <div>
              <h3 className='text-xl font-semibold mb-6'>
                Why Submit Your Requirements?
              </h3>
              <ul className='space-y-4'>
                {[
                  'Get a personalized quote tailored to your needs',
                  'Discuss your vision with our expert team',
                  'Understand the timeline for your project',
                  'Explore custom solutions beyond standard packages',
                  'Receive a detailed project breakdown',
                ].map((benefit, index) => (
                  <li key={index} className='flex items-start gap-3'>
                    <CheckCircle2 className='h-5 w-5 text-accent flex-shrink-0 mt-0.5' />
                    <span className='text-muted-foreground'>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <Card className='border-border/50'>
            <CardHeader>
              <CardTitle>Enter Your Details</CardTitle>
              <CardDescription>
                We'll get back to you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='name'>Full Name *</Label>
                  <Input
                    id='name'
                    name='name'
                    type='text'
                    placeholder='John Doe'
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='email'>Email Address *</Label>
                  <Input
                    id='email'
                    name='email'
                    type='email'
                    placeholder='john@example.com'
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='company'>Company / Business Name</Label>
                  <Input
                    id='company'
                    name='company'
                    type='text'
                    placeholder='Your Business'
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='requirements'>Your Requirements *</Label>
                  <Textarea
                    id='requirements'
                    name='requirements'
                    placeholder='Tell us about your project, goals, and any specific features you need...'
                    rows={4}
                    value={formData.requirements}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button
                  type='submit'
                  size='lg'
                  className='w-full bg-accent hover:bg-accent/90 text-accent-foreground'
                  disabled={submitted}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className='mr-2 h-4 w-4' />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className='mr-2 h-4 w-4' />
                      Send Requirements
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
