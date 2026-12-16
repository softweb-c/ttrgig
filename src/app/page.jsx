"use client";

import Image from "next/image";
import Link from "next/link";
import BulletinNavigation from "@/components/bulletins/BulletinNavigation";
import { 
  ArrowRight,
  ArrowUpRight,
  Heart,
  X
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import s from "./page.module.css";

export default function HomePage() {
  const [donationChatVisible, setDonationChatVisible] = useState(false);
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const contactDetailsRef = useRef(null);

  useEffect(() => {
    const target = contactDetailsRef.current;
    if (!target) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setDonationChatVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setDonationModalOpen(false);
    }, { threshold: 0.35 });

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!donationModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setDonationModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [donationModalOpen]);

  return (
    <main className={s.page}>
      <section id="home" className={s.heroSection}>
        <BulletinNavigation activePage="Home" home />

        <div className={s.heroContent}>
          <h1 className={s.heroTitle}>Go for God.</h1>
          <p className={s.heroSubtitle}>
            Taking the love of God and the Gospel of Jesus Christ <br />
            to students across Nigerian campuses.
          </p>
          <Link href="#contact" className={s.ctaButton}>
            Join an outreach <span>→</span>
          </Link>
        </div>

        <div className={s.imageWrapper}>
          <Image
            src="/images/hero.jpg"
            alt="TTRGIG members on steps"
            fill
            priority
            className={s.heroImage}
          />
          <div className={s.imageCaption}><span>FAITH IN ACTION</span><span>01 <i>/</i> TTRGIG OUTREACH</span></div>
        </div>

      </section>

       {/* ── ABOUT SECTION ── */}
      <section id="about" className={s.aboutSection}>
        <div className={s.aboutContent}>
          <div className={s.sectionLabel}>
            <span>ABOUT TTRGIG</span>
            <div className={s.labelLine}></div>
          </div>
          <h2 className={s.sectionTitle}>
            Know Jesus.<br />
            Make Him Known.
          </h2>
          <p className={s.sectionText}>
            We believe that a true revelation of God&apos;s Word is essential in a world where truth is often diluted by false teaching. Since 2018, TTRGIG has carried that conviction into Nigerian schools, visiting roughly 30 campuses and creating personal opportunities to hear the Gospel.
          </p>
          <Link href="#long-term-goals" className={s.darkBtn}>
            Where we&apos;re headed <ArrowRight size={16} />
          </Link>
        </div>
        <div className={s.aboutImageWrapper}>
          <Image
            src="/images/about.jpg"
            alt="Students gathered around the message of the Gospel"
            fill
            className={s.curvedImageLeft}
          />
        </div>
      </section>

      {/* ── LONG-TERM GOALS SECTION ── */}
      <section id="long-term-goals" className={s.longTermSection}>
        <div className={s.longTermImageWrapper}>
          <Image
            src="/images/whatwedo.jpg"
            alt="TTRGIG members leading a campus outreach"
            fill
            className={s.curvedImageRight}
          />
        </div>
        <div className={s.longTermContent}>
          <div className={s.sectionLabel}>
            <span>OUR LONG-TERM GOALS</span>
            <div className={s.labelLine}></div>
          </div>
          <h2 className={s.sectionTitle}>
            Reach campuses.<br />
            Build believers.
          </h2>
          <p className={s.sectionText}>
            Every invasion begins with prayer and proceeds at God's direction. Our long-term aim is to move beyond one-time visits, to establish lasting Gospel communities and raise a generation of students able to live and share the truth of Christ.
          </p>
          <div className={s.goalList}>
            <div className={s.goalItem}>
              <span>01</span>
              <div>
                <h3>Grow the reach</h3>
                <p>Take faithful teaching to more schools and underserved campuses across Nigeria.</p>
              </div>
            </div>
            <div className={s.goalItem}>
              <span>02</span>
              <div>
                <h3>Disciple students</h3>
                <p>Help new believers move from a first Gospel encounter into consistent faith and fellowship.</p>
              </div>
            </div>
            <div className={s.goalItem}>
              <span>03</span>
              <div>
                <h3>Multiply witnesses</h3>
                <p>Train and equip student volunteers to carry the ministry forward within their own communities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER PROFILES SECTION ── */}
      <section id="volunteers" className={s.volunteerSection}>
        <div className={s.volunteerHeader}>
          <div className={s.sectionLabelCenter}>
            <div className={s.labelLine}></div>
            <span>VOLUNTEER STORIES</span>
            <div className={s.labelLine}></div>
          </div>
          <h2 className={s.missionTitle}>People who help the Word travel.</h2>
          <p>Behind every outreach is a team prepared to listen, serve, pray, and introduce students to Jesus.</p>
        </div>

        <div className={s.volunteerGrid}>
          <article className={s.volunteerCard}>
            <div className={s.avatar}>
              <Image src="/images/misheal.png" alt="Mishael Alelume" fill sizes="82px" className={s.avatarImage} />
            </div>
            <div className={s.volunteerInfo}>
              <span>PRAYER &amp; OUTREACH LEAD</span>
              <h3>Mishael Alelume</h3>
              <p>Mishael helps the team prepare for campus visits through prayer, coordination, and honest one-on-one conversations.</p>
            </div>
          </article>

          <article className={s.volunteerCard}>
            <div className={s.avatar}>
              <Image src="/images/marv.png" alt="Marvelous Ordia" fill sizes="82px" className={s.avatarImage} />
            </div>
            <div className={s.volunteerInfo}>
              <span>STUDENT FOLLOW-UP</span>
              <h3>Marvelous Ordia</h3>
              <p>Marvelous connects with students after outreaches, shares resources, and helps them find a community for continued discipleship.</p>
            </div>
          </article>

          <article className={s.volunteerCard}>
            <div className={s.avatar}>
              <Image src="/images/elias.png" alt="Evangelist Olugbenga Elias" fill sizes="82px" className={s.avatarImage} />
            </div>
            <div className={s.volunteerInfo}>
              <span>MINISTRY EVANGELIST</span>
              <h3>Evangelist Olugbenga Elias</h3>
              <p>Evangelist Elias teaches and leads the team with a focus on the true revelation of Scripture and uncompromising Gospel witness.</p>
            </div>
          </article>
        </div>

        <Link href="#contact" className={s.darkBtn}>
          Join the volunteer team <ArrowRight size={16} />
        </Link>
      </section>

      {/* ── Bulletin Preview ── */}
      <section className={s.joinSection}>
        <div className={s.joinContent}>
          <span className={s.bulletinEyebrow}>TTRGIG BULLETIN</span>
          <h2>Inside the bulletin</h2>
          <p>Outreach reports, Bible study summaries, faith articles, upcoming plans, prayer requests, and praise reports.</p>
        </div>
        <Link href="/bulletins" className={s.outlineBtn}>
          View all bulletins <ArrowRight size={16} />
        </Link>
      </section>

      <footer className={s.contactFooter}>
        <div className={s.contactGridMark} aria-hidden="true" />
        <div className={s.contactInner}>
          <div className={s.contactMeta}>
            <span className={s.contactBrand}>TTRGIG <i>·</i> CAMPUS OUTREACH</span>
            <span className={s.contactChapter}>04 <b>/</b> LET’S CONNECT</span>
          </div>

          <div id="contact" className={s.contactMain}>
            <div className={s.contactCopy}>
              <span className={s.contactEyebrow}><span /> TAKE THE GOSPEL TO CAMPUS</span>
              <h2>Be a part<br />of the harvest work.</h2>
              <p>Every outreach begins with an open door. If you’re part of a Nigerian school or university, let’s talk about bringing TTRGIG to your campus.</p>
            </div>

            <div className={s.contactCard}>
              <div className={s.contactCardTop}>
                <span>OUTREACH INVITATIONS</span>
                <span className={s.contactCross} aria-hidden="true">✳</span>
              </div>
              <h3>“Go into the world.<br />and preach the Gospel.”</h3>
              <cite className={s.contactScripture}>MARK 16:15</cite>
              <p>Campus visits · School outreaches · Gospel conversations</p>
              <a
                href="https://wa.me/2348066131437?text=Hello%20TTRGIG%2C%20I%27d%20like%20to%20ask%20about%20a%20campus%20outreach."
                className={s.contactCardLink}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp <ArrowRight size={17} />
              </a>
              <span className={s.contactCardIndex}>TTRGIG / 001</span>
            </div>
          </div>

          <div className={s.contactDetails} id="contact-details" ref={contactDetailsRef}>
            <div className={s.contactChannels}>
              <a href="https://wa.me/2348066131437" className={s.contactChannel} target="_blank" rel="noreferrer">
                <span className={s.detailLabel}>WHATSAPP · OUTREACH ENQUIRIES</span>
                <strong>08066131437</strong>
              </a>
              <div className={s.contactChannel}>
                <span className={s.detailLabel}>EMAIL</span>
                <strong>thefullgospelinvasiongroup@gmail.com</strong>
              </div>
            </div>
            <Link href="/bulletins" className={s.contactBulletinLink}>Read the bulletin <ArrowUpRight size={16} /></Link>
          </div>

          <div className={s.footerBottom}>
            <Link href="/" className={s.footerLogo}>
              <Image src="/logo/logo.webp" alt="" width={160} height={50} className={s.footerLogoImage} />
              <span>TTRGIG</span>
            </Link>
            <p>The True Revelation Gospel Invasion Group</p>
            <Link href="#home" className={s.backToTop}>BACK TO TOP <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </footer>

      {donationChatVisible && (
        <button
          type="button"
          className={s.donationChat}
          onClick={() => setDonationModalOpen(true)}
          aria-label="Open donation information"
        >
          <span className={s.donationChatIcon}><Heart size={17} fill="currentColor" /></span>
          <span className={s.donationChatCopy}>
            <strong>Help carry the Gospel forward</strong>
            <span>Your gift can support the next outreach.</span>
          </span>
          <ArrowRight size={17} className={s.donationChatArrow} />
        </button>
      )}

      {donationModalOpen && (
        <div className={s.donationBackdrop} role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDonationModalOpen(false);
        }}>
          <section className={s.donationModal} role="dialog" aria-modal="true" aria-labelledby="donation-title">
            <button
              type="button"
              className={s.donationClose}
              onClick={() => setDonationModalOpen(false)}
              aria-label="Close donation details"
            ><X size={18} /></button>

            <div className={s.donationMark}><Heart size={22} fill="currentColor" /></div>
            <span className={s.donationEyebrow}>SUPPORT THE INVASION</span>
            <h2 id="donation-title">Partner with the Gospel work.</h2>
            <p className={s.donationIntro}>Your generosity helps TTRGIG prepare and reach more students across Nigerian campuses.</p>

            <div className={s.donationAccount}>
              <div>
                <span>ACCOUNT NAME</span>
                <strong>Ordia Favour Oghenemine</strong>
              </div>
              <div>
                <span>ACCOUNT NUMBER</span>
                <strong>8110022212</strong>
              </div>
              <div>
                <span>BANK</span>
                <strong>OPAY</strong>
              </div>
            </div>

            <p className={s.donationThanks}>Thank you for giving. Every gift carries the message further.</p>
          </section>
        </div>
      )}
    </main>
  );
}
