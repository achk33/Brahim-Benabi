import { Link } from '~/components/link';
import { Text } from '~/components/text';
import { classes } from '~/utils/style';
import { useTranslation } from 'react-i18next';
import styles from './footer.module.css';

export const Footer = ({ className }) => {
  const { t } = useTranslation();

  return (
    <footer className={classes(styles.footer, className)}>
      <Text size="s" align="center">
        <span className={styles.date}>{t('footer.copyright')}</span>
        <Link secondary className={styles.link} href="/humans.txt" target="_self">
          {t('footer.credit')}
        </Link>
      </Text>
    </footer>
  );
};
