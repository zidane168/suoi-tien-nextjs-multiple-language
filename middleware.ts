// middleware.ts (nằm ở thư mục gốc hoặc trong src/)
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing'; // Kiểm tra lại đường dẫn tới file routing.ts

export default createMiddleware(routing);

export const config = {
  // Matcher giúp Next.js biết trang nào cần chạy đa ngôn ngữ
  matcher: [
    // Bật cho tất cả các trang có prefix locale
    '/', 
    '/(vi|en)/:path*',
    
    // Loại trừ các file hệ thống và static (ảnh, favicon, v.v.)
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
};