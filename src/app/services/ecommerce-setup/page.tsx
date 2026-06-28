import { ServicePageTemplate } from '@/components/service-page-template';

export const metadata = {
  title: 'E-commerce Setup Services | Nyx-Studio',
  description:
    'Full online store setup with payment processing, inventory management, and customer accounts.',
};

export default function EcommerceSetupPage() {
  return <ServicePageTemplate serviceKey='ecommerce' />;
}
