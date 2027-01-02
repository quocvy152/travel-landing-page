import { PHONE_HREF, ZALO_URL } from '@/lib/site';

// Quãng đường ước chừng tính từ trung tâm Tây Ninh.
const milestones = [
    { place: 'Núi Bà Đen', km: 11 },
    { place: 'TP.HCM', km: 100 },
    { place: 'Sân bay Tân Sơn Nhất', km: 100 },
    { place: 'Vũng Tàu', km: 185 },
];

const Banner = () => {
    return (
        <section className="relative isolate overflow-hidden bg-sky">
            {/* Núi Bà Đen và cánh đồng */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 400"
                preserveAspectRatio="xMaxYMax slice"
                className="absolute inset-x-0 bottom-56 -z-10 h-72 w-full lg:bottom-44 lg:h-96"
            >
                <path d="M560 400 730 292Q770 268 812 284L880 300 1052 92Q1078 64 1106 90L1330 326 1440 372V400Z" fill="#7fa9c4" />
                <path d="M1066 74 1073 48Q1075 40 1080 40T1087 48L1094 74Z" fill="#5d8ba9" />
                <circle cx="1080" cy="33" r="6" fill="#5d8ba9" />
                <path d="M0 372Q260 330 560 352T1080 346T1440 360V400H0Z" fill="#a9cd7c" />
            </svg>

            <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8 lg:pt-14">
                <h1 className="text-[clamp(2.375rem,6.2vw,4.75rem)] leading-[1.15] font-extrabold tracking-tight">
                    Thuê xe 4, 7 chỗ <br />có tài xế <br />tại Tây Ninh
                </h1>
                <p className="mt-5 max-w-md text-lg text-pretty md:text-xl">
                    Nhà xe Thanh Nhân đón tận nơi, đưa gia đình bạn đi sân bay, đi Sài Gòn hay đi chơi xa.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                    <a
                        href={PHONE_HREF}
                        className="inline-flex min-h-14 items-center rounded-md bg-lamp px-6 text-xl font-extrabold hover:bg-[#ffd75e]"
                    >
                        Gọi 0903 383 234
                    </a>
                    <a
                        href={ZALO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-14 items-center rounded-md bg-white px-6 text-lg font-bold text-sign hover:bg-concrete"
                    >
                        Hỏi giá qua Zalo
                    </a>
                </div>
            </div>

            {/* Lề đường và cột cây số */}
            <div className="mt-18 bg-field lg:mt-20">
                <div className="mx-auto max-w-7xl px-5 md:px-8">
                    <ul className="grid -translate-y-10 grid-cols-2 items-end gap-x-4 gap-y-6 sm:grid-cols-4 lg:max-w-4xl lg:gap-x-8">
                        {milestones.map(({ place, km }) => (
                            <li key={place}>
                                <a
                                    href={ZALO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Hỏi giá đi ${place} qua Zalo, khoảng ${km} km`}
                                    className="group block overflow-hidden rounded-t-[5rem] rounded-b-sm bg-white text-center shadow-[0.5rem_0_0_#c3ced8]"
                                >
                                    <span className="flex h-20 items-end justify-center bg-sign px-3 pb-2 text-base leading-tight font-bold text-white group-hover:bg-sign-deep">
                                        {place}
                                    </span>
                                    <span className="block pt-3 pb-2 text-5xl leading-none font-extrabold tabular-nums">
                                        {km}
                                        <span className="ml-1 text-xl font-bold">km</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="-mt-4 pb-5 font-semibold">
                        Bấm vào cột cây số để hỏi giá chuyến đó. Quãng đường ước chừng từ trung tâm Tây Ninh.
                    </p>
                </div>

                {/* Mặt đường */}
                <div aria-hidden="true" className="relative h-20 border-t-8 border-concrete bg-asphalt lg:h-24">
                    <div className="absolute inset-x-0 bottom-5 h-1.5 bg-[repeating-linear-gradient(90deg,#fff_0_4rem,transparent_4rem_7rem)]" />
                    <img
                        src="/images/xe-7-cho-cat-nen.webp"
                        alt=""
                        width={1008}
                        height={415}
                        className="arrive absolute right-5 bottom-2 w-52 lg:right-[5%] lg:bottom-3 lg:w-96"
                    />
                </div>
            </div>
        </section>
    );
};

export default Banner;
