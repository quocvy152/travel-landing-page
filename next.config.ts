import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bài đã gỡ: chuyển hướng vĩnh viễn để không mất khách từ link cũ.
  redirects: async () =>
    ["du-lich-chau-doc-ban-can-biet-nhung-gi", "11-diem-du-lich-khong-the-bo-qua-o-chau-doc"].map((slug) => ({
      source: `/blog/${slug}`,
      destination: "/blog",
      permanent: true,
    })),
};

export default nextConfig;
