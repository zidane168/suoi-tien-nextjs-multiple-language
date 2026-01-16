 
import { getTranslations, setRequestLocale } from 'next-intl/server'; 
import { Link } from '@/i18n/routing';

export default async function Introduce({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  // Giải nén locale từ params
  const { locale } = await params;
  setRequestLocale(locale);

  // Khai báo namespace 'HomePage' (phải khớp với key trong file JSON)
  const homePage = await getTranslations('HomePage');
  const navbar = await getTranslations('Navbar');

  return (
    <div className="flex flex-col gap-10"> 
      <section className="relative h-[90vh] flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6">
        <div> Page Children </div>
      </section> 
    </div>
  );
}