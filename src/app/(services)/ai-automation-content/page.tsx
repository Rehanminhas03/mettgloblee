import Link from 'next/link';
import { ServicePage } from '@/components/page/ServicePage';
import { pageMetadata } from '@/lib/seo';
import { getService } from '@/lib/services';

export const metadata = pageMetadata('/ai-automation-content');

export default function AiAutomationContentPage() {
  return (
    <ServicePage
      service={getService('/ai-automation-content')}
      extra={
        <p className="max-b620:px-6 m-0 px-[8vw] pb-4 text-[17px]">
          Need video?{' '}
          <Link href="/ai-video-studio" className="text-p-gold font-black">
            See the AI Video Studio →
          </Link>
        </p>
      }
    />
  );
}
