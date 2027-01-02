import { blogPosts } from '@/lib/posts';
import Link from 'next/link';

const Blog = ({ heading: Heading = 'h2' }: { heading?: 'h1' | 'h2' }) => {
    return (
        <section id="blogs" className="scroll-mt-20 bg-concrete py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <Heading className="text-4xl leading-tight font-extrabold tracking-tight lg:text-5xl">Đọc trước chuyến đi</Heading>
                <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
                    {blogPosts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                            <img src={post.image} alt="" loading="lazy" className="aspect-[3/2] w-full bg-sky object-cover" />
                            <h3 className="mt-4 text-xl leading-snug font-bold underline-offset-4 group-hover:underline">{post.title}</h3>
                            <p className="mt-2 line-clamp-2">{post.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
