import { cn } from '@itclabs/react-ui';
import { useGetMePreferences, usePatchMePreferences } from '@p4/api-sdk/react';
import { useTranslation } from 'react-i18next';
import { useAuthContext } from '@/contexts/auth-context';
import { type AppLocale, SUPPORTED_LOCALES, setAppLocale } from '@/i18n';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const { isAuthenticated } = useAuthContext();
  const prefsQuery = useGetMePreferences({}, { enabled: isAuthenticated });
  const patchPrefs = usePatchMePreferences();
  const current = (
    SUPPORTED_LOCALES.includes(i18n.language as AppLocale) ? i18n.language : 'vi'
  ) as AppLocale;

  const handleSelect = (locale: AppLocale) => {
    setAppLocale(locale);
    const prefs = prefsQuery.data?.data;
    if (!isAuthenticated || !prefs || prefs.locale === locale) return;
    patchPrefs.mutate({
      body: {
        expectedVersion: prefs.version,
        locale,
        timezone: prefs.timezone || 'Asia/Ho_Chi_Minh',
      },
    });
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-lg bg-canvas p-1">
      {SUPPORTED_LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => handleSelect(locale)}
          className={cn(
            'rounded-md px-2 py-1 text-xs font-semibold transition-colors',
            current === locale
              ? 'bg-brand-50 text-accent shadow-sm'
              : 'text-muted hover:text-accent',
          )}
        >
          {t(`lang.${locale}`)}
        </button>
      ))}
    </div>
  );
}
