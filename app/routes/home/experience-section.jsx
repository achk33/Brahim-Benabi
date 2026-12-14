import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useTranslation } from 'react-i18next';
import styles from './experience-section.module.css';

export function ExperienceSection({ id, visible, sectionRef }) {
  const { t } = useTranslation();
  const experiences = t('experiences.items', { returnObjects: true });

  return (
    <Section
      className={styles.experience}
      as="section"
      aria-labelledby={`${id}-title`}
      id={id}
      ref={sectionRef}
      tabIndex={-1}
    >
      <Transition in={visible}>
        {({ visible: contentVisible }) => (
          <div className={styles.content}>
            <Heading
              className={styles.title}
              data-visible={contentVisible}
              level={2}
              as="h2"
              id={`${id}-title`}
            >
              {t('experiences.title')}
            </Heading>
            <Divider
              className={styles.divider}
              collapsed={!contentVisible}
              notchWidth="64px"
              notchHeight="8px"
            />
            <div className={styles.list}>
              {experiences.map(experience => (
                <article
                  className={styles.entry}
                  data-visible={contentVisible}
                  key={`${experience.company}-${experience.period}`}
                >
                  <Text className={styles.year} size="s" secondary as="p">
                    {experience.period}
                  </Text>
                  <Heading className={styles.role} level={3} as="h3">
                    {experience.role}
                  </Heading>
                  <Text className={styles.company} weight="medium" as="p">
                    {experience.company}
                  </Text>
                  <Text className={styles.description} as="p">
                    {experience.description}
                  </Text>
                </article>
              ))}
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
}
