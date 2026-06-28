import { ServicePageTemplate } from '@/components/service-page-template';

export const metadata = {
  title: 'Website Design Services | Nyx-Studio',
  description:
    'Custom website design services for local businesses. Transform your vision into a stunning, high-converting website.',
};

export default function WebDesignPage() {
  return <ServicePageTemplate serviceKey='design' />;
}
