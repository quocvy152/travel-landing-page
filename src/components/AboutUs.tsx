const promises = [
    { title: 'Giá báo trước, không phí ẩn', text: 'Bạn biết rõ chi phí trước khi xe lăn bánh.' },
    { title: 'Đón và trả tận nơi', text: 'Theo lộ trình thực tế hoặc theo yêu cầu của bạn.' },
    { title: 'Đúng giờ, đúng lịch', text: 'Khởi hành đúng hẹn, không để khách chờ lâu.' },
    { title: 'Tài xế vững tay lái', text: 'Chuyên nghiệp, thân thiện và nhiều kinh nghiệm.' },
    { title: 'Xe đời 2019 – 2022', text: 'Xe rộng rãi, được bảo dưỡng định kỳ và kiểm tra trước chuyến đi.' },
    { title: 'Nghe máy 24/7', text: 'Cần đổi giờ hay hỏi đường, bạn gọi lúc nào cũng được.' },
];

const AboutUs = () => {
    return (
        <section id="about" className="scroll-mt-20 bg-sign py-16 text-white lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
                <div>
                    <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-balance lg:text-5xl">
                        Nhà xe Thanh Nhân, hơn 10 năm chạy đường Tây Ninh
                    </h2>
                    <p className="mt-5 max-w-md text-lg">
                        Chúng tôi sở hữu hơn 50 đầu xe từ 4 đến 45 chỗ, cùng đội ngũ tài xế giàu kinh nghiệm.
                    </p>
                </div>
                <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                    {promises.map(({ title, text }) => (
                        <div key={title} className="border-l-4 border-lamp pl-4">
                            <dt className="text-xl font-bold">{title}</dt>
                            <dd className="mt-1">{text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default AboutUs;
