import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesData } from '@/lib/services-data';

export const metadata = {
  title: 'Website Maintenance & Support | Nyx-Studio',
  description:
    'Keep your website secure, updated, and running smoothly with our maintenance and support services.',
};

export default function MaintenanceSupportPage() {
  return <ServicePageTemplate service={servicesData.maintenance} />;
}
