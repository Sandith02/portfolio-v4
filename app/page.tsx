import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/structured-data";
import { CinematicHero } from "@/components/cinematic-hero";
import { MindSplash } from "@/components/mind-splash";
import Link from "next/link";

export const metadata = pageMetadata("home");

export default function Home() {
  return <><MindSplash /><main id="main-content"><PageStructuredData page="home" /><CinematicHero />
    <noscript>
      <section className="no-script-home">
        <h1>Quiet outside. Worlds within.</h1>
        <p>I’m <Link href="/about">Sandith Sithmaka Thenuwara</Link>, a creative designer from Sri Lanka. This is where I put the things I usually leave unsaid.</p>
        <p>Read <Link href="/why">why I made this place</Link>, wander through <Link href="/blogs">Threads</Link>, or <Link href="/contact">leave me a note</Link>.</p>
      </section>
    </noscript></main></>;
}
