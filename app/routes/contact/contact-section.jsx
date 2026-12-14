import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useTranslation } from 'react-i18next';
import config from '~/config.json';
import styles from './contact.module.css';

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <Section className={styles.contact} id="contact">
      <div className={styles.content}>
        <Heading className={styles.title} level={2} as="h2">
          {t('contact.title')}
        </Heading>
        <Divider className={styles.divider} />
        <Text className={styles.intro} size="l" as="p">
          {t('contact.intro')}
        </Text>
        <div className={styles.actions}>
          <a
            className={`${styles.action} ${styles.whatsapp}`}
            href="https://wa.me/212632261673"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('contact.whatsapp')}
          </a>
          <a className={`${styles.action} ${styles.email}`} href={`mailto:${config.contact.email}`}>
            {t('contact.email')}
          </a>
        </div>
        <div className={styles.details}>
          <p>
            <strong>{t('contact.phone_label')}:</strong> {config.contact.phone}
          </p>
          <p>
            <strong>{t('contact.email_label')}:</strong> {config.contact.email}
          </p>
        </div>
      </div>
    </Section>
  );
}
