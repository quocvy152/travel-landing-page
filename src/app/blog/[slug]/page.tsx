import PostContent from '@/components/PostContent';
import { blogPosts } from '@/lib/posts';
import { SITE_NAME } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => blogPosts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.description,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            type: 'article',
            locale: 'vi_VN',
            siteName: SITE_NAME,
            title: post.title,
            description: post.description,
            url: `/blog/${post.slug}`,
            publishedTime: post.date,
            images: ['/images/og.png'],
        },
    };
}

async function BlogDetail({ params }: Props) {
    const { slug } = await params;
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) notFound();

    return (
        <article className="p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.title}</h1>
            <p className="text-sm text-gray-500 mb-6">
                Đăng ngày: <time dateTime={post.date}>{post.date.split('-').reverse().join('/')}</time>
            </p>

            <div className="mb-8">
                <img
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={400}
                    className="w-full h-96 object-cover rounded-lg"
                />
            </div>

            <PostContent content={post.content} />

            <div className="mt-8 flex flex-col items-center gap-3 text-center">
                <Link href="/#services" className="font-semibold text-blue-600 hover:underline">
                    Thuê xe 4, 7 chỗ có tài xế tại Tây Ninh
                </Link>
                <Link href="/blog" className="text-blue-500 hover:underline">
                    Quay lại danh sách bài viết
                </Link>
            </div>
        </article>
    );
}

export default BlogDetail;
