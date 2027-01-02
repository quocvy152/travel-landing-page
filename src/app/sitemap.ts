import { blogPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL },
        { url: `${SITE_URL}/blog` },
        ...blogPosts.map(({ slug, date }) => ({ url: `${SITE_URL}/blog/${slug}`, lastModified: date })),
    ];
}
