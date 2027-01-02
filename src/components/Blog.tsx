import { blogPosts } from '@/lib/posts';
import Link from 'next/link';

const Blog = ({ heading: Heading = 'h2' }: { heading?: 'h1' | 'h2' }) => {
    return (
        <section id="blogs" className="scroll-mt-20 p-8 bg-white">
            <Heading className="text-3xl font-bold text-center mb-8 text-black">
                Cập nhật <span className="text-blue-500">Tin tức Mới nhất</span>
            </Heading>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogPosts.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:scale-105">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="p-4">
                                <p className="text-blue-500 text-sm font-semibold mb-2">{post.subtitle}</p>
                                <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Blog;