import { ServicePage } from '@/components/page/ServicePage';
import { VirtualAssistantSections } from '@/components/page/VirtualAssistantSections';
import { pageMetadata } from '@/lib/seo';
import { getService } from '@/lib/services';

export const metadata = pageMetadata('/healthcare-virtual-assistants');

export default function HealthcareVirtualAssistantsPage() {
  return (
    <ServicePage
      service={getService('/healthcare-virtual-assistants')}
      extra={<VirtualAssistantSections />}
    />
  );
}
