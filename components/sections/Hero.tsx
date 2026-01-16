// src/components/sections/Hero.tsx
import { useTranslations } from 'next-intl';

export default function Hero() {
  const t = useTranslations('HomePage');

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 px-4">
      <h1 className="mb-4 text-5xl font-bold text-center text-blue-600">
        {t('title')}
      </h1>
      <p className="max-w-2xl text-lg font-medium text-center text-gray-600">
        {t('description')}
      </p>
      <button className="px-6 py-3 mt-8 text-white transition-all bg-blue-600 rounded-full hover:shadow-lg">
        Get Started
      </button>
    </section>
  );
}