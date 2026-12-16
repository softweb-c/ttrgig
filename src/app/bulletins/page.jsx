import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, BookOpen } from "lucide-react";
import BulletinArchive from "@/components/bulletins/BulletinArchive";
import BulletinNavigation from "@/components/bulletins/BulletinNavigation";
import s from "./page.module.css";

const monthOrder = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function readBulletins() {
  const root = path.join(process.cwd(), "public", "bulletins");
  if (!fs.existsSync(root)) return {};

  return Object.fromEntries(fs.readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
    .sort((a, b) => b.name.localeCompare(a.name))
    .map((yearDir) => {
      const files = fs.readdirSync(path.join(root, yearDir.name), { withFileTypes: true })
        .filter((entry) => entry.isFile() && /\.(pdf|docx)$/i.test(entry.name))
        .map((entry) => {
          const match = entry.name.match(/^\s*([A-Za-z]+)\s*'?\d{2,4}\.(pdf|docx)$/i);
          if (!match) return null;
          const month = monthOrder.find((name) => name.toLowerCase() === match[1].toLowerCase());
          if (!month) return null;
          const extension = match[2].toLowerCase();
          return { month, extension, name: entry.name, url: `/bulletins/${yearDir.name}/${entry.name.split("/").map(encodeURIComponent).join("/")}` };
        })
        .filter(Boolean)
        .sort((a, b) => monthOrder.indexOf(b.month) - monthOrder.indexOf(a.month));
      return [yearDir.name, files];
    }).filter(([, files]) => files.length));
}

export default function BulletinsPage() {
  const groupedBulletins = readBulletins();
  const years = Object.keys(groupedBulletins);
  const count = Object.values(groupedBulletins).reduce((total, files) => total + files.length, 0);

  return (
    <main className={s.page}>
      <BulletinNavigation />

      <section className={s.hero}>
        <div className={s.heroCopy}>
          <span className={s.kicker}><span /> TTRGIG BULLETIN</span>
          <h1>News, faith<br /><em>and fellowship.</em></h1>
          <p>Stories from the work, reflections from the Word, and moments shared across the TTRGIG family.</p>
          <a className={s.scrollLink} href="#archive">Explore the archive <ArrowDown size={15} /></a>
        </div>
        <div className={s.heroVisual}>
          <div className={s.imageFrame}>
            <Image src="/images/bulletin.png" alt="A moment from a TTRGIG evangelism outreach" fill priority className={s.heroImage} />
            <div className={s.imageLabel}><BookOpen size={15} /><span>FAITH IN ACTION<br />TTRGIG PUBLICATIONS</span></div>
          </div>
          <span className={s.visualIndex}>THE TTRGIG ARCHIVE</span>
        </div>
        <span className={s.heroBackdrop} aria-hidden="true">BULLETIN</span>
      </section>

      <section className={s.archive} id="archive">
        <div className={s.archiveHeading}>
          <div><span className={s.archiveKicker}>A RECORD OF THE JOURNEY</span><h2>Browse the archive</h2></div>
          <span className={s.archiveCount}>{count} {count === 1 ? "ISSUE" : "ISSUES"}</span>
        </div>

        {years.length ? <BulletinArchive years={years.map((year) => ({ year, issues: groupedBulletins[year] }))} /> : <div className={s.emptyState}><div className={s.emptyIcon}><BookOpen size={22} /></div><div className={s.emptyCopy}><span>THE ARCHIVE IS BEING ORGANIZED</span><h3>Every issue, in its time.</h3><p>New publications will appear here, arranged by year and month.</p></div><Link href="/#contact" className={s.emptyLink}>Connect with us <ArrowRight size={16} /></Link></div>}
      </section>

      <footer className={s.footer}><Link href="/" className={s.footerBrand}>TTRGIG <span>·</span> The True Revelation Gospel Invasion Group</Link><span>Taking the Gospel to Nigerian campuses.</span></footer>
    </main>
  );
}
