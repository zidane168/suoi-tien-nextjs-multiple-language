import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '@/app/globals.css'; // Đảm bảo đã import Tailwind tại đây
import { Roboto } from 'next/font/google'; // Import font từ thư viện của Next.js

// Khởi tạo font Roboto
const robotoFont = Roboto({
  weight: ['400', '500', '700'], // Chọn các độ dày chữ bạn cần (Regular, Medium, Bold)
  subsets: ['vietnamese'],       // Rất quan trọng để hiển thị tiếng Việt không bị lỗi
  display: 'swap',               // Giúp text hiển thị ngay lập tức với font hệ thống trước khi Roboto load xong
  variable: '--font-roboto',     // Tạo một biến CSS variable để dùng trong Tailwind
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Kiểm tra nếu locale không nằm trong danh sách hỗ trợ
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Thiết lập locale cho server-side context
  setRequestLocale(locale);

  // Nhận tất cả messages để truyền vào Provider
  const messages = await getMessages();

  return (

    // Dựa vào log lỗi: cz-shortcut-listen="true", thủ phạm chính là một tiện ích mở rộng (Extension) trên trình duyệt của bạn 
    // (thường là ColorZilla hoặc các trình quản lý shortcut). Extension này tự ý chèn thêm thuộc tính vào thẻ <body> ngay khi trang vừa load, 
    // khiến React ở phía Client thấy khác so với HTML mà Server gửi về.
    
    // THÊM suppressHydrationWarning VÀO ĐÂY => để fix Thuộc tính này cho phép React "ngó lơ" sự khác biệt về thuộc tính giữa Server và Client (chỉ có tác dụng ở cấp độ thẻ đó).
    
    <html lang={locale} suppressHydrationWarning>
      { /* <body className="font-sans antialiased">  */ } 
      <body className={`${robotoFont.className} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {/* Bạn có thể thêm Navbar dùng chung ở đây */}
          <main className="min-h-screen">
            {children}
          </main>
          {/* Bạn có thể thêm Footer dùng chung ở đây */}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}