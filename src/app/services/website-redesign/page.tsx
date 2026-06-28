import { ServicePageTemplate } from '@/components/service-page-template';

export const metadata = {
  title: 'Website Redesign Services | Nyx-Studio',
  description:
    'Transform your outdated website into a modern, high-converting platform with our redesign services.',
};

export default function WebsiteRedesignPage() {
  return <ServicePageTemplate serviceKey='redesign' />;
}
