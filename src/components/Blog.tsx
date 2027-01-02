import { blogPosts } from '@/lib/posts';
import Link from 'next/link';

const Blog = ({ heading: Heading = 'h2', limit }: { heading?: 'h1' | 'h2'; limit?: number }) => {
    const posts = blogPosts.slice(0, limit);

    return (
        <section id="blogs" className="scroll-mt-20 bg-concrete py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <Heading className="text-4xl leading-tight font-extrabold tracking-tight lg:text-5xl">Đọc trước chuyến đi</Heading>
                <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                            <img src={post.image} alt="" loading="lazy" className="aspect-[3/2] w-full bg-sky object-cover" />
                            <h3 className="mt-4 text-xl leading-snug font-bold underline-offset-4 group-hover:underline">{post.title}</h3>
                            <p className="mt-2 line-clamp-2">{post.description}</p>
                        </Link>
                    ))}
                </div>
                {posts.length < blogPosts.length && (
                    <Link href="/blog" className="mt-10 inline-flex min-h-11 items-center text-lg font-bold text-sign underline decoration-2 underline-offset-4 hover:text-sign-deep">
                        Xem tất cả bài viết
                    </Link>
                )}
            </div>
        </section>
    );
};

export default Blog;
