import { PHONE_HREF, ZALO_URL } from '@/lib/site';

// Xe 4 chỗ còn là hình minh họa. Khi có ảnh thật, chép vào public/images rồi đổi image, alt và label.
const cars = [
    {
        title: 'Thuê xe 4 chỗ có tài xế',
        guests: '1–3 khách',
        description: 'Gọn, hợp khi đi công tác, khám bệnh, ra sân bay hoặc về trong ngày.',
        image: '/images/xe-4-cho.svg',
        alt: 'Hình minh họa xe 4 chỗ',
        label: 'Hình minh họa',
    },
    {
        title: 'Thuê xe 7 chỗ có tài xế',
        guests: '4–6 khách',
        description: 'Toyota Innova, rộng cho cả nhà và hành lý khi đi du lịch, hành hương, về quê.',
        image: '/images/xe-7-cho-innova.webp',
        alt: 'Xe 7 chỗ Toyota Innova màu bạc của nhà xe Thanh Nhân',
        label: 'Xe thật, nền minh họa',
    },
];

const Services = () => {
    return (
        <section id="services" className="scroll-mt-20 py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-balance lg:text-5xl">Chọn xe theo số người đi</h2>
                <p className="mt-3 max-w-xl text-lg">Xe hợp đồng du lịch theo chuyến hoặc theo ngày, đón tận nơi tại Tây Ninh.</p>

                {/* Hai hình đặt sát nhau để mặt đường nối liền */}
                <div className="mt-10 grid md:grid-cols-2">
                    {cars.map((car) => (
                        <div key={car.title} className="flex flex-col pb-10 md:pb-0 md:odd:pr-0">
                            <div className="relative">
                                <img src={car.image} alt={car.alt} width={800} height={400} className="aspect-[2/1] w-full object-cover" />
                                <span className="absolute top-3 left-3 rounded-sm bg-white/90 px-2 py-0.5 text-sm">{car.label}</span>
                            </div>
                            <div className="pt-6 md:pr-10">
                                <h3 className="text-2xl font-extrabold lg:text-3xl">{car.title}</h3>
                                <p className="mt-2 max-w-md text-lg">
                                    <strong>{car.guests}.</strong> {car.description}
                                </p>
                                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold text-sign">
                                    <a href={PHONE_HREF} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:text-sign-deep">
                                        Gọi đặt xe
                                    </a>
                                    <a
                                        href={ZALO_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:text-sign-deep"
                                    >
                                        Hỏi giá qua Zalo
                                    </a>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="border-t-2 border-concrete pt-6 text-lg md:mt-12">
                    Cần xe lớn hơn, từ 9 đến 45 chỗ?{' '}
                    <a href={PHONE_HREF} className="font-bold text-sign underline decoration-2 underline-offset-4 hover:text-sign-deep">Gọi để được tư vấn</a>
                </p>
            </div>
        </section>
    );
};

export default Services;
