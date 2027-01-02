import { PHONE_HREF, ZALO_URL } from '@/lib/site';

// Ảnh đang là hình minh họa. Khi có ảnh thật, chép vào public/images, đổi đường dẫn và xóa nhãn "Hình minh họa".
const cars = [
    {
        title: 'Thuê xe 4 chỗ có tài xế',
        description: 'Xe riêng cho 1–3 khách: đi công tác, khám bệnh, ra sân bay hoặc về trong ngày.',
        image: '/images/xe-4-cho.svg',
        alt: 'Hình minh họa xe 4 chỗ',
    },
    {
        title: 'Thuê xe 7 chỗ có tài xế',
        description: 'Rộng rãi cho gia đình và nhóm 4–6 khách: du lịch, hành hương, về quê, đón tiễn sân bay.',
        image: '/images/xe-7-cho.svg',
        alt: 'Hình minh họa xe 7 chỗ',
    },
];

const button = 'inline-flex min-h-12 items-center justify-center rounded-lg px-5 font-semibold transition-colors';

const Services = () => {
    return (
        <section id="services" className="scroll-mt-20 p-8">
            <h2 className="text-3xl font-bold text-center text-balance text-black mb-3">Thuê xe 4 chỗ, 7 chỗ có tài xế</h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-gray-700">
                Xe hợp đồng du lịch theo chuyến hoặc theo ngày, đón tận nơi tại Tây Ninh.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                {cars.map((car) => (
                    <div key={car.title} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-gray-200">
                        <div className="relative">
                            <img src={car.image} alt={car.alt} width={800} height={400} className="w-full aspect-[2/1] object-cover" />
                            <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 text-xs text-white">Hình minh họa</span>
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{car.title}</h3>
                            <p className="mb-6 text-gray-700">{car.description}</p>
                            <div className="mt-auto flex flex-wrap gap-3">
                                <a href={PHONE_HREF} className={`${button} bg-blue-600 text-white hover:bg-blue-700`}>
                                    Gọi 0903 383 234
                                </a>
                                <a
                                    href={ZALO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${button} text-blue-700 ring-1 ring-blue-600 hover:bg-blue-50`}
                                >
                                    Hỏi giá qua Zalo
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-8 text-center text-gray-700">
                Cần xe lớn hơn, từ 9 đến 45 chỗ?{' '}
                <a href={PHONE_HREF} className="font-semibold text-blue-700 hover:underline">Gọi để được tư vấn</a>
            </p>
        </section>
    );
};

export default Services;
