import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useTranslation } from 'react-i18next';
import { Fragment, useState } from 'react';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId, title, paragraph }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text={title} start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      {paragraph}
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const { t } = useTranslation();
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText
                visible={visible}
                titleId={titleId}
                title={t('about.title')}
                paragraph={t('about.paragraph')}
              />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                {t('about.cta')}
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.image}>
                <img
                  className={styles.portrait}
                  src="/11.jpeg"
                  alt="Portrait de BRAHIM BENABI"
                  width={576}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
