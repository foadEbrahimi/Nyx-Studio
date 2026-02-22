import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesData } from '@/lib/services-data';

export const metadata = {
  title: 'Website Redesign Services | Nyx-Studio',
  description:
    'Transform your outdated website into a modern, high-converting platform with our redesign services.',
};

export default function WebsiteRedesignPage() {
  return <ServicePageTemplate service={servicesData.redesign} />;
}
