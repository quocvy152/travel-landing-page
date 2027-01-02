// Khi có tên miền riêng, đặt biến NEXT_PUBLIC_SITE_URL trên Vercel rồi deploy lại.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dulichthanhnhan.vercel.app').replace(/\/$/, '');
export const SITE_NAME = 'Du lịch Thanh Nhân';
export const PHONE_HREF = 'tel:0903383234';
export const ZALO_URL = 'https://zalo.me/0903383234';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100025938533548';
