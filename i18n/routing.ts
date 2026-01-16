// src/i18n/routing.ts
import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // Danh sách các ngôn ngữ hỗ trợ
  locales: ['vi', 'en'],
  
  // Ngôn ngữ mặc định
  defaultLocale: 'vi',

  // 'always': luôn hiển thị /vi/ hoặc /en/ trên URL
  // 'as-needed': chỉ hiển thị khi không phải ngôn ngữ mặc định
  localePrefix: 'always' 
});

// Export các hàm hỗ trợ điều hướng để dùng ở các Component
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);