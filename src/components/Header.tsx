"use client";

import { PHONE_HREF } from '@/lib/site';
import Link from 'next/link';
import { useState } from 'react';

const links = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Thuê xe', href: '/#services' },
    { label: 'Giới thiệu', href: '/#about' },
    { label: 'Điểm đến', href: '/#gallery' },
    { label: 'Tin tức', href: '/#blogs' },
    { label: 'Liên hệ', href: '/#contact' },
];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 h-20 bg-sign text-white [&_:focus-visible]:outline-white">
            <nav aria-label="Menu chính" className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8">
                <Link href="/">
                    <img src="/images/ic_logo.png" alt="Du lịch Thanh Nhân" width={500} height={328} className="h-14 w-auto" />
                </Link>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
                    aria-expanded={isOpen}
                    aria-controls="main-menu"
                    className="-mr-3 grid size-12 place-items-center lg:hidden"
                >
                    <svg className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
                    </svg>
                </button>

                <ul
                    id="main-menu"
                    onClick={() => setIsOpen(false)}
                    className={`${isOpen ? 'block' : 'hidden'} absolute inset-x-0 top-20 border-t border-white/20 bg-sign px-5 pt-2 pb-6 lg:static lg:flex lg:items-center lg:gap-7 lg:border-0 lg:p-0`}
                >
                    {links.map(({ label, href }) => (
                        <li key={label}>
                            <Link href={href} className="flex min-h-12 items-center text-lg font-semibold underline-offset-8 hover:underline">
                                {label}
                            </Link>
                        </li>
                    ))}
                    <li className="hidden lg:block">
                        <a href={PHONE_HREF} className="inline-flex min-h-11 items-center rounded-md bg-lamp px-4 text-lg font-extrabold text-ink hover:bg-[#ffd75e]">
                            0903 383 234
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
