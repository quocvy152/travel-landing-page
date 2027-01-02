import Blog from '@/components/Blog';
import { SITE_NAME } from '@/lib/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tin tức và kinh nghiệm du lịch',
    description: 'Kinh nghiệm du lịch, hành hương và gợi ý điểm đến từ Du lịch Thanh Nhân, dịch vụ thuê xe 4, 7 chỗ có tài xế tại Tây Ninh.',
    alternates: { canonical: '/blog' },
    openGraph: {
        type: 'website',
        locale: 'vi_VN',
        siteName: SITE_NAME,
        title: 'Tin tức và kinh nghiệm du lịch',
        url: '/blog',
        images: ['/images/og.png'],
    },
};

export default function BlogPage() {
    return <Blog heading="h1" />;
}
