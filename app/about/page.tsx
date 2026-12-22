import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/structured-data";
import { ConstructedTitle } from "@/components/constructed-title";
import { BackToMind } from "@/components/back-to-mind";
import { WorldSky } from "@/components/world-sky";
import worldStyles from "@/components/mind-world.module.css";
import styles from "./about.module.css";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <main id="main-content" className={worldStyles.world}>
      <PageStructuredData page="about" />
      <WorldSky />
      <BackToMind world="about" />
      <article className={styles.story} aria-labelledby="about-title">
        <header className={styles.opening}>
          <h1 id="about-title" className={styles.title}>
            <span className="inner-accessible-title">I HAVE IDEAS I WANT TO MAKE REAL.</span>
            <ConstructedTitle lines={["I have ideas", "I want to", "make real."]} />
          </h1>
        </header>

        <div className={styles.prose}>
          <p className={styles.introduction}>I’m Sandith Sithmaka Thenuwara. I live in Sri Lanka.</p>
          <p>I’m usually quiet. My head is a different story.</p>
          <p>I’ll notice the shape of a car light, the lettering on a poster or the way a scene in a film is framed. Days later, one of those details comes back to me and I start wondering why it stuck.</p>
          <p>Sometimes I write the question down. Sometimes I play with colour and movement until I can see what I was trying to put into words.</p>
          <p>That’s how you ended up here, looking at a little galaxy inside my head.</p>
        </div>

        <p className={styles.closing}>There’s a lot I leave unsaid.<br /><span>Some of it ends up here.</span></p>
      </article>
    </main>
  );
}
