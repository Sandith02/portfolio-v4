import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/structured-data";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ConstructedTitle } from "@/components/constructed-title";
import { BackToMind } from "@/components/back-to-mind";
import { WorldSky } from "@/components/world-sky";
import worldStyles from "@/components/mind-world.module.css";
import styles from "./why.module.css";

export const metadata = pageMetadata("why");

export default function WhyPage() {
  return (
    <main id="main-content" className={worldStyles.world}>
      <PageStructuredData page="why" />
      <WorldSky />
      <BackToMind world="why" />
      <article className={styles.layout} aria-labelledby="why-title">
        <header className={styles.opening}>
          <h1 id="why-title" className={styles.title}>
            <span className="inner-accessible-title">This is where the quiet goes.</span>
            <ConstructedTitle lines={["This is where", "the quiet", "goes."]} />
          </h1>
          <p className={styles.note}>What I couldn’t say, I made.</p>
        </header>
        <div className={styles.story}>
          <p className={styles.lead}>Somewhere between<br />art and code.</p>
          <section className={styles.thought} aria-labelledby="why-form">
            <h2 id="why-form">To give a thought a form.</h2>
            <p>I leave a lot unsaid. Making gives those thoughts somewhere to go. A feeling can become a colour, a small interaction, a page that moves a little differently. Sometimes I only understand the idea once I start building it.</p>
          </section>
          <section className={styles.thought} aria-labelledby="why-follow">
            <h2 id="why-follow">To see where a question goes.</h2>
            <p>What would you see if you could step inside someone’s head?</p>
            <p>I keep picturing a galaxy. A memory you haven’t thought about in years can feel impossibly far away. Then a song comes on and suddenly you’re there.</p>
          </section>
          <section className={styles.thought} aria-labelledby="why-room">
            <h2 id="why-room">To leave room for discovery.</h2>
            <p>That’s why you can wander here. You might stop to read a word on the figure, turn a planet around or find a thought that reminds you of one of your own.</p>
            <p>Some ideas are clear. Others are still taking shape. I want to keep making room for both.</p>
          </section>
          <p className={styles.closing}>Still curious.<br /><span>Still becoming.</span></p>
          <nav className={styles.next} aria-label="Continue exploring">
            <Link href="/blogs/is-there-a-galaxy-inside-your-head">Read about the galaxy<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href="/blogs">All Threads<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
