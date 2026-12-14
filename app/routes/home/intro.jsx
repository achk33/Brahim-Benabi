import { DecoderText } from '~/components/decoder-text';
import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useTheme } from '~/components/theme-provider';
import { Transition } from '~/components/transition';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Link as RouterLink } from '@remix-run/react';
import { useTranslation } from 'react-i18next';
import { useScrollToHash } from '~/hooks';
import config from '~/config.json';
import styles from './intro.module.css';

export function Intro({ id, sectionRef, scrollIndicatorHidden, ...rest }) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const titleId = `${id}-title`;
  const scrollToHash = useScrollToHash();

  const handleScrollClick = event => {
    event.preventDefault();
    scrollToHash(event.currentTarget.href);
  };

  return (
    <Section
      className={styles.intro}
      as="section"
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
      {...rest}
    >
      <Transition in key={theme} timeout={3000}>
        {({ visible, status }) => (
          <>
            <div className={styles.cube} aria-hidden="true">
              <div className={styles.cubeShape}>
                <span className={`${styles.cubeFace} ${styles.front}`} />
                <span className={`${styles.cubeFace} ${styles.back}`} />
                <span className={`${styles.cubeFace} ${styles.right}`} />
                <span className={`${styles.cubeFace} ${styles.left}`} />
                <span className={`${styles.cubeFace} ${styles.top}`} />
                <span className={`${styles.cubeFace} ${styles.bottom}`} />
              </div>
            </div>
            <header className={styles.text}>
              <img
                className={styles.avatar}
                src="/22.jpeg"
                alt="Ibrahym Benabi"
                width={100}
                height={100}
              />
              <h1 className={styles.name} data-visible={visible} id={titleId}>
                <DecoderText text={config.name} delay={500} />
              </h1>
              <Heading level={0} as="h2" className={styles.title}>
                {t('hero.title')}
              </Heading>
              <Text className={styles.description} as="p" size="l">
                {t('hero.subtitle')}
              </Text>
              <div className={styles.actions}>
                <Button
                  href="/cv-brahim-benabi.pdf"
                  download="cv-brahim-benabi.pdf"
                  reloadDocument
                >
                  {t('hero.cta_cv')}
                </Button>
                <Button secondary href="/contact#contact">
                  {t('hero.cta_contact')}
                </Button>
              </div>
            </header>
            <RouterLink
              to="/#experience"
              className={styles.scrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>{t('hero.scroll_hint')}</VisuallyHidden>
            </RouterLink>
            <RouterLink
              to="/#experience"
              className={styles.mobileScrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>{t('hero.scroll_hint')}</VisuallyHidden>
              <svg
                aria-hidden
                stroke="currentColor"
                width="43"
                height="15"
                viewBox="0 0 43 15"
              >
                <path d="M1 1l20.5 12L42 1" strokeWidth="2" fill="none" />
              </svg>
            </RouterLink>
          </>
        )}
      </Transition>
    </Section>
  );
}
