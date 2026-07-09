import { ServicePageTemplate } from '@/components/service-page-template';

export const metadata = {
  title: 'Website Maintenance & Support | Nyx-Studio',
  description:
    'Keep your website secure, updated, and running smoothly with our maintenance and support services.',
};

export default function MaintenanceSupportPage() {
  return <ServicePageTemplate serviceKey='maintenance' />;
}
