import Image from "next/image";
import { ArrowDown, ArrowUpRight, AudioLines, Construction } from "lucide-react";
import BulletinNavigation from "@/components/bulletins/BulletinNavigation";
import s from "./page.module.css";

const photos = Array.from({ length: 13 }, (_, index) => ({
  src: `/images/gallery${index + 1}.jpeg`,
  number: String(index + 1).padStart(2, "0"),
}));

export const metadata = {
  title: "Gallery | TTRGIG",
  description: "Moments and memories from TTRGIG campus invasions.",
};

export default function GalleryPage() {
  return (
    <main className={s.page}>
      <BulletinNavigation activePage="Gallery" />

      <section className={s.hero}>
        <div className={s.heroTopline}><span>THE TTRGIG FIELD ARCHIVE</span>{/* <span>EST. 2018 · NIGERIA</span> */}</div>
        <div className={s.heroBody}>
          <div className={s.titleWrap}>
            <span className={s.eyebrow}><i /> A LIVING RECORD OF THE WORK</span>
            <h1>Where we&apos;ve<br /><em>been.</em></h1>
          </div>
          <div className={s.heroAside}>
            <span className={s.asideMark} aria-hidden="true">✳</span>
            <p>Faces, places, and small moments from carrying the Gospel across campuses.</p>
            <a href="#memories">Wander through the memories <ArrowDown size={15} /></a>
          </div>
        </div>
        <div className={s.heroFoot}><span>NOT IN ORDER. JUST AS WE REMEMBER.</span><span>SCROLL TO EXPLORE ↓</span></div>
        <span className={s.giantMark} aria-hidden="true">Gallery</span>
      </section>

      <section className={s.memories} id="memories">
        <div className={s.sectionHead}>
          <div><span className={s.sectionKicker}>MOMENTS FROM THE JOURNEY</span><h2>The memory wall<span>.</span></h2></div>
          <p>Every campus, every conversation, every new beginning. A few frames from the road so far.</p>
        </div>
        <div className={s.photoGrid}>
          {photos.map((photo, index) => (
            <figure className={`${s.photo} ${s[`photo${index + 1}`]}`} key={photo.src}>
              <Image src={photo.src} alt={`TTRGIG campus invasion memory ${photo.number}`} fill sizes="(max-width: 640px) 48vw, (max-width: 1000px) 32vw, 25vw" className={`${s.photoImage} ${index === 4 ? s.photoImageFive : ""}`} priority={index < 3} />
              <figcaption><span>FRAME {photo.number}</span><span>✳</span></figcaption>
            </figure>
          ))}
          <div className={s.gridNote}><span>THE WORK<br />CONTINUES</span><span className={s.noteStar}>✳</span><small>And the story keeps unfolding.</small></div>
        </div>
      </section>

      <section className={s.teachings}>
        <div className={s.teachingIcon}><AudioLines size={25} strokeWidth={1.5} /></div>
        <div className={s.teachingCopy}><span className={s.sectionKicker}>LISTEN · WATCH · GROW</span><h2>Teachings from the field.</h2><p>Recorded audio and visual teachings from our invasions will live here. We&apos;re preparing this space now.</p></div>
        <div className={s.comingSoon}><Construction size={15} /><span>UNDER CONSTRUCTION</span><strong>Coming soon</strong></div>
        <span className={s.teachingIndex}>TTRGIG MEDIA</span>
      </section>

      <footer className={s.footer}><a href="/" className={s.footerBrand}>TTRGIG <span>·</span> The True Revelation Gospel Invasion Group</a><a href="/#contact">Be part of what&apos;s next <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
