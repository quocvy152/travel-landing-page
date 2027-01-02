import AboutUs from '@/components/AboutUs';
import Banner from '@/components/Banner';
import Blog from '@/components/Blog';
import Gallery from '@/components/Gallery';
import Services from '@/components/Services';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/' },
};

const Home = () => {
    return (
        <div>
            <Banner />
            <Services />
            <AboutUs />
            <Gallery />
            {/* Mục đánh giá (components/Testimonials.tsx) tạm ẩn cho đến khi có đánh giá và ảnh của khách thật. */}
            <Blog limit={3} />
        </div>
    );
};

export default Home; 