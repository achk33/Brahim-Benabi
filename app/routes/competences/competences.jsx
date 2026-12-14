import { Footer } from '~/components/footer';
import { List, ListItem } from '~/components/list';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
} from '~/layouts/project';
import i18n from '~/i18n';
import { baseMeta } from '~/utils/meta';
import { useTranslation } from 'react-i18next';
import styles from './competences.module.css';

export const meta = () =>
  baseMeta({
    title: i18n.t('skills.title'),
    description: i18n.t('skills.description'),
  });

export function Competences() {
  const { t } = useTranslation();
  const keys = t('skills.keys', { returnObjects: true });
  const languages = t('skills.languages', { returnObjects: true });
  const education = t('skills.education', { returnObjects: true });

  return (
    <>
      <ProjectContainer className={styles.competences}>
        <ProjectHeader
          title={t('skills.title')}
          description={t('skills.description')}
        />
        <ProjectSection>
          <ProjectSectionContent className={styles.content} width="l">
            <div className={styles.groups}>
              <section className={styles.group}>
                <ProjectSectionHeading>{t('skills.keys_title')}</ProjectSectionHeading>
                <List>
                  {keys.map(item => (
                    <ListItem key={item}>{item}</ListItem>
                  ))}
                </List>
              </section>
              <section className={styles.group}>
                <ProjectSectionHeading>{t('skills.lang_title')}</ProjectSectionHeading>
                <h3 className={styles.subheading}>{t('skills.languages_label')}</h3>
                <List>
                  {languages.map(item => (
                    <ListItem key={item}>{item}</ListItem>
                  ))}
                </List>
                <h3 className={styles.subheading}>{t('skills.education_label')}</h3>
                <List>
                  {education.map(item => (
                    <ListItem key={item}>{item}</ListItem>
                  ))}
                </List>
              </section>
            </div>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
}
