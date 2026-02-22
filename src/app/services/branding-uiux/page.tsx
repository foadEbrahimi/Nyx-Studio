import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesData } from '@/lib/services-data';

export const metadata = {
  title: 'Branding & UI/UX Design Services | Nyx-Studio',
  description:
    'Create a cohesive brand identity and intuitive user experiences that connect with your audience.',
};

export default function BrandingUiUxPage() {
  return <ServicePageTemplate service={servicesData.branding} />;
}
