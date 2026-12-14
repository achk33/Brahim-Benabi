import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import styles from './language-switcher.module.css';

export const LanguageSwitcher = ({ isMobile, ...rest }) => {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || 'fr').split('-')[0];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleChange = event => {
    const nextLanguage = event.currentTarget.value;
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === 'ar' ? 'rtl' : 'ltr';
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <label
      className={styles.switcher}
      data-mobile={isMobile}
      data-navbar-item={!isMobile || undefined}
      {...rest}
    >
      <svg
        aria-hidden="true"
        className={styles.globe}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
      <select
        aria-label="Select language"
        className={styles.select}
        onChange={handleChange}
        value={language}
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );
};
