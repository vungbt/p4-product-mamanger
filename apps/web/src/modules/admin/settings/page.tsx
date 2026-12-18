import { useTranslation } from 'react-i18next';
import CommerceSettingsSection from './components/commerce-settings-section';
import ShippingMethodsSection from './components/shipping-methods-section';
import ShopSettingsSection from './components/shop-settings-section';

export default function AdminSettingsPage() {
  const { t } = useTranslation();

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-heading-lg font-semibold">{t('adminSettings.title')}</h1>
        <p className="text-ui-sm text-muted mt-1">{t('adminSettings.subtitle')}</p>
      </div>
      <ShopSettingsSection />
      <CommerceSettingsSection />
      <ShippingMethodsSection />
    </div>
  );
}
