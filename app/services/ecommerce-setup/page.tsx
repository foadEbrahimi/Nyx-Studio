import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesData } from '@/lib/services-data';

export const metadata = {
  title: 'E-commerce Setup Services | Nyx-Studio',
  description:
    'Full online store setup with payment processing, inventory management, and customer accounts.',
};

export default function EcommerceSetupPage() {
  return <ServicePageTemplate service={servicesData.ecommerce} />;
}
