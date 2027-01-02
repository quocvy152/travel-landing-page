import PostContent from '@/components/PostContent';
import { blogPosts } from '@/lib/posts';
import { SITE_NAME, SITE_URL } from '@/lib/site';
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
        title: { absolute: post.title },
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

    const related = blogPosts.filter((item) => item.slug !== slug).slice(0, 3);
    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        inLanguage: 'vi',
        image: `${SITE_URL}/images/og.png`,
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        author: { '@id': `${SITE_URL}/#business` },
        publisher: { '@id': `${SITE_URL}/#business` },
    };

    return (
        <article className="mx-auto max-w-3xl px-5 py-12">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
            <h1 className="mb-4 text-4xl leading-tight font-extrabold tracking-tight text-balance lg:text-5xl">{post.title}</h1>
            <p className="mb-8">
                Đăng ngày: <time dateTime={post.date}>{post.date.split('-').reverse().join('/')}</time>
            </p>

            <div className="mb-8">
                <img
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={400}
                    className="aspect-[2/1] w-full bg-sky object-cover"
                />
            </div>

            <PostContent content={post.content} />

            <div className="mt-10 flex flex-col items-start gap-10">
                <Link href="/#services" className="inline-flex min-h-14 items-center rounded-md bg-lamp px-6 text-center text-lg font-extrabold hover:bg-[#ffd75e]">
                    Thuê xe 4, 7 chỗ có tài xế tại Tây Ninh
                </Link>
                <div>
                    <h2 className="text-2xl font-extrabold">Bài viết khác</h2>
                    <ul className="mt-3 space-y-2 text-lg">
                        {related.map((item) => (
                            <li key={item.slug}>
                                <Link href={`/blog/${item.slug}`} className="font-bold text-sign underline underline-offset-4 hover:text-sign-deep">
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <Link href="/blog" className="font-bold text-sign underline underline-offset-4">
                    Quay lại danh sách bài viết
                </Link>
            </div>
        </article>
    );
}

export default BlogDetail;
