const places = [
    {
        name: 'Núi Bà Đen, Tây Ninh',
        image: 'https://phuquocxanh.com/vi/wp-content/uploads/2024/05/sunworld-ba-den.jpg',
        alt: 'Tượng Phật Bà trên đỉnh Núi Bà Đen lúc hoàng hôn',
        className: 'md:col-span-2 md:row-span-2',
    },
    {
        name: 'Vịnh Hạ Long',
        image: 'https://puluongexcursions.com/wp-content/uploads/2023/03/vinh-ha-long-01.jpg',
        alt: 'Các đảo đá trên Vịnh Hạ Long',
        className: '',
    },
    {
        name: 'Hồ Gươm, Hà Nội',
        image: 'https://ticotravel.com.vn/wp-content/uploads/2022/08/top-30-dia-diem-du-lich-Viet-Nam-1.jpg',
        alt: 'Tháp Rùa giữa Hồ Gươm',
        className: '',
    },
];

const Gallery = () => {
    return (
        <section id="gallery" className="scroll-mt-20 py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <h2 className="text-4xl leading-tight font-extrabold tracking-tight lg:text-5xl">Từ Tây Ninh đi khắp nơi</h2>
                <div className="mt-8 grid gap-3 md:h-[34rem] md:grid-cols-3 md:grid-rows-2">
                    {places.map((place) => (
                        <figure key={place.name} className={`relative h-60 overflow-hidden bg-concrete md:h-auto ${place.className}`}>
                            <img src={place.image} alt={place.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
                            <figcaption className="absolute bottom-0 left-0 bg-white px-4 pt-2 pb-1 text-lg font-bold">{place.name}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
