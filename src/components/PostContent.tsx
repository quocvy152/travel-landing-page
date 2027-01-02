import Link from 'next/link';
import type { ReactNode } from 'react';

const inline = (text: string): ReactNode[] =>
    text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).map((part, i) => {
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const link = part.match(/^\[(.+?)\]\((.+?)\)$/);
        if (!link) return part;
        return (
            <Link key={i} href={link[2]} className="font-bold text-sign underline underline-offset-4 hover:text-sign-deep">
                {link[1]}
            </Link>
        );
    });

// Hiển thị phần cú pháp dùng trong src/lib/posts.ts: "### " là đề mục, "- " là danh sách, **chữ** là in đậm, [chữ](/duong-dan) là liên kết.
const PostContent = ({ content }: { content: string }) => {
    const blocks: ReactNode[] = [];
    let items: string[] = [];

    const flushList = () => {
        if (!items.length) return;
        blocks.push(
            <ul key={blocks.length} className="mb-4 list-disc space-y-2 pl-6">
                {items.map((item, i) => <li key={i}>{inline(item)}</li>)}
            </ul>
        );
        items = [];
    };

    for (const raw of content.split('\n')) {
        const line = raw.trim();
        if (line.startsWith('- ')) {
            items.push(line.slice(2));
            continue;
        }
        flushList();
        if (!line) continue;
        blocks.push(
            line.startsWith('### ')
                ? <h2 key={blocks.length} className="mt-8 mb-3 text-2xl font-extrabold">{inline(line.slice(4))}</h2>
                : <p key={blocks.length} className="mb-4">{inline(line)}</p>
        );
    }
    flushList();

    return <div className="text-lg leading-relaxed">{blocks}</div>;
};

export default PostContent;
