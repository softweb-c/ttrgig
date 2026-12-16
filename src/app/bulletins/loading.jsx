import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import s from "./page.module.css";

export default function LoadingBulletins() {
  return (
    <main className={`${s.page} ${s.loadingPage}`} aria-busy="true" aria-live="polite">
      <div className={s.loadingShell}>
        <header className={s.loadingHeader}>
          <Link href="/" className={s.loadingBrand} aria-label="TTRGIG home">
            <Image src="/logo/logo.webp" alt="" width={120} height={40} priority />
            <span>TTRGIG</span>
          </Link>
          <span className={s.loadingEdition}>ARCHIVE <i>·</i> 01</span>
        </header>

        <section className={s.loadingFeature}>
          <div className={s.loadingCopy}>
            <span className={s.loadingKicker}><BookOpen size={14} /> A RECORD OF THE JOURNEY</span>
            <h1>Stories of faith,<br /><em>in motion.</em></h1>
            <p>Opening the TTRGIG bulletin archive. Gathering each issue, one month at a time.</p>
            <div className={s.loadingProgress} role="progressbar" aria-label="Opening the bulletin archive">
              <span />
            </div>
            <span className={s.loadingStatus}>PREPARING YOUR READING ROOM <ArrowUpRight size={13} /></span>
          </div>

          <div className={s.loadingArtwork}>
            <Image src="/images/bulletin.png" alt="" fill priority sizes="(max-width: 700px) 90vw, 45vw" className={s.loadingArtworkImage} />
            <div className={s.loadingArtworkTint} />
            <div className={s.loadingCoverText}><span>THE TRUE REVELATION GOSPEL INVASION GROUP</span><strong>The<br />Bulletin</strong><i>NEWS · FAITH · FELLOWSHIP</i></div>
            <span className={s.loadingArtworkMark}>TTRGIG <i> / </i> PUBLICATIONS</span>
          </div>
        </section>

        <footer className={s.loadingFooter}><span>TAKING THE GOSPEL TO NIGERIAN CAMPUSES</span><span><i /> Loading archive</span></footer>
      </div>
    </main>
  );
}
