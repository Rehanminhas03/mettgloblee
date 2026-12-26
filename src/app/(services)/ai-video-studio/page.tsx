import { ServicePage } from '@/components/page/ServicePage';
import { VideoStudioSections } from '@/components/page/VideoStudioSections';
import { pageMetadata } from '@/lib/seo';
import { getService } from '@/lib/services';

export const metadata = pageMetadata('/ai-video-studio');

export default function AiVideoStudioPage() {
  return (
    <ServicePage
      service={getService('/ai-video-studio')}
      extra={<VideoStudioSections />}
    />
  );
}
