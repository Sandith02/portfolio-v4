import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/structured-data";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ConstructedTitle } from "@/components/constructed-title";
import { ContactForm } from "@/components/contact-form";
import { WorldSky } from "@/components/world-sky";
import { BackToMind } from "@/components/back-to-mind";
import { CONTACT_EMAIL } from "@/lib/contact";
import worldStyles from "@/components/mind-world.module.css";
import styles from "./contact.module.css";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <main id="main-content" className={worldStyles.world}>
      <PageStructuredData page="contact" />
      <WorldSky />
      <BackToMind world="contact" />
      <div className={styles.layout}>
        <header className={styles.intro}>
          <h1 id="contact-title" className={styles.title}>
            <span className="inner-accessible-title">Something in mind?</span>
            <ConstructedTitle lines={["Something", "in mind?"]} />
          </h1>
          <p className={styles.lead}>Did something here remind you of a story?<br className={styles.desktopBreak} /> I’d love to hear it.</p>
          <div className={styles.connections}>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </header>
        <section id="contact-form" className={styles.conversation} aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">Leave me a note.</h2>
          <noscript>
            <style>{`#contact-form form{display:none}`}</style>
            <p>The form needs JavaScript. You can also <a href={`mailto:${CONTACT_EMAIL}`}>email me directly</a>.</p>
          </noscript>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
