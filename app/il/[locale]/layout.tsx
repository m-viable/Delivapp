import { NextIntlClientProvider, type AbstractIntlMessages } from 'next-intl';

const IL_LOCALES = ['he', 'ru', 'en'] as const;
type ILLocale = (typeof IL_LOCALES)[number];

// Explicit import map to prevent path traversal via dynamic imports
const MESSAGE_LOADERS: Record<ILLocale, () => Promise<AbstractIntlMessages>> = {
  he: () => import('../../../messages/il/he.json').then((m) => m.default),
  ru: () => import('../../../messages/il/ru.json').then((m) => m.default),
  en: () => import('../../../messages/il/en.json').then((m) => m.default),
};

async function loadMessages(locale: ILLocale): Promise<AbstractIntlMessages> {
  try {
    return await MESSAGE_LOADERS[locale]();
  } catch (error) {
    console.error(`Failed to load messages for locale "${locale}":`, error);
    // Fall back to Hebrew if the requested locale fails
    if (locale !== 'he') {
      return MESSAGE_LOADERS.he();
    }
    return {};
  }
}

export default async function ILLocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = IL_LOCALES.includes(rawLocale as ILLocale)
    ? (rawLocale as ILLocale)
    : 'he';
  const messages = await loadMessages(locale);
  const isHebrew = locale === 'he';

  return (
    <div dir={isHebrew ? 'rtl' : 'ltr'} lang={locale} className={isHebrew ? 'font-heebo' : 'font-montserrat'}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </div>
  );
}
