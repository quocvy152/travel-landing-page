import Link from 'next/link';
import styles from './Footer.module.css';

const PHONE_HREF = 'tel:0903383234';
const ZALO_URL = 'https://zalo.me/0903383234';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100025938533548';

const siteLinks = [
    { label: 'Giới thiệu', href: '/#about' },
    { label: 'Loại xe cho thuê', href: '/#services' },
    { label: 'Điểm đến', href: '/#gallery' },
    { label: 'Tin tức', href: '/blog' },
];

// Các trang này chưa có nội dung. Điền href để mục tương ứng hiện ra ở footer.
const policyLinks = [
    { label: 'Câu hỏi thường gặp', href: '' },
    { label: 'Chính sách bảo mật', href: '' },
    { label: 'Chính sách hủy dịch vụ và hoàn tiền', href: '' },
    { label: 'Điều khoản dịch vụ', href: '' },
    { label: 'Hình thức đặt xe, thuê xe', href: '' },
    { label: 'Phương thức thanh toán', href: '' },
];

const links = [...siteLinks, ...policyLinks.filter((link) => link.href)];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';
const contactButton = `inline-flex min-h-12 items-center gap-3 rounded-lg px-5 font-semibold transition-colors ${focusRing}`;

const Footer = () => {
    return (
        <footer id="contact" className="scroll-mt-20 bg-[#12356b] px-6 text-white md:px-4">
            <div className="mx-auto max-w-7xl pt-14 pb-28 md:pt-20 lg:pb-16">
                <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
                    <div className="flex flex-col items-start justify-center">
                        <h2 className="text-2xl font-semibold text-balance md:text-3xl">Gọi Thanh Nhân để đặt xe</h2>
                        <a
                            href={PHONE_HREF}
                            className={`mt-3 whitespace-nowrap text-[clamp(2.5rem,11.5vw,5.5rem)] leading-tight font-bold tabular-nums hover:text-blue-200 lg:text-[clamp(4rem,6.6vw,5.5rem)] ${focusRing}`}
                        >
                            0903 383 234
                        </a>
                        <p className="mt-3 max-w-md text-lg text-blue-100">
                            Hỗ trợ 24/7, đưa đón tận nơi bằng xe từ 4 đến 45 chỗ.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={ZALO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${contactButton} bg-[#0068ff] hover:bg-[#0057d6]`}
                            >
                                <img src="/images/ic_zalo.svg" alt="" width={28} height={28} />
                                Nhắn Zalo
                            </a>
                            <a
                                href={FACEBOOK_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${contactButton} bg-white/10 hover:bg-white/20`}
                            >
                                <img src="/images/ic_facebook.png" alt="" width={28} height={28} className="rounded-full bg-white" />
                                Facebook
                            </a>
                        </div>
                    </div>

                    <div>
                        <iframe
                            title="Bản đồ đến Dịch vụ du lịch Thanh Nhân"
                            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d272.8678406625168!2d106.01889774061698!3d11.299185391248447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1svi!2s!4v1742568789379!5m2!1svi!2s"
                            className="block h-64 w-full rounded-lg border-0 bg-white/10 md:h-80"
                            loading="lazy"
                        ></iframe>
                        <address className="mt-4 text-balance leading-relaxed text-blue-100 not-italic">
                            Đường 781, ấp Xóm Ruộng, xã Trí Bình, huyện Châu Thành, tỉnh Tây Ninh
                        </address>
                    </div>
                </div>

                <div className="mt-14 flex flex-col gap-8 md:mt-20 md:flex-row md:items-center md:justify-between lg:pr-20">
                    <Link href="/" className={`self-start ${focusRing}`}>
                        <img
                            src="/images/ic_logo.png"
                            alt="Dịch vụ du lịch Thanh Nhân, về trang chủ"
                            width={500}
                            height={328}
                            className="h-20 w-auto"
                        />
                    </Link>
                    <nav aria-label="Liên kết cuối trang">
                        <ul className="grid grid-cols-2 gap-x-8 md:flex md:flex-wrap">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className={`inline-flex min-h-11 items-center underline-offset-4 hover:underline ${focusRing}`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
                <a
                    href={PHONE_HREF}
                    aria-label="Gọi 0903 383 234"
                    className={`flex size-14 items-center justify-center rounded-full bg-red-600 shadow-lg hover:bg-red-700 ${focusRing}`}
                >
                    <img src="/images/ic_phone.png" alt="" className={`size-8 ${styles.ring}`} />
                </a>
                <a
                    href={ZALO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Nhắn tin qua Zalo"
                    className={`block size-14 rounded-2xl drop-shadow-lg transition-transform hover:scale-105 ${focusRing}`}
                >
                    <img src="/images/ic_zalo.svg" alt="" className="size-full" />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
