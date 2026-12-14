import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { ContactSection } from './contact-section';
import i18n from '~/i18n';

export const meta = () =>
  baseMeta({
    title: i18n.t('contact.title'),
    description: i18n.t('contact.meta_description'),
  });

export function Contact() {
  return (
    <>
      <ContactSection />
      <Footer />
    </>
  );
}
