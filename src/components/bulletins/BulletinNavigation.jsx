"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import s from "@/app/bulletins/page.module.css";

const items = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Bulletin", href: "/bulletins" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contact" },
];

export default function BulletinNavigation({ activePage = "Bulletin", home = false }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => { if (event.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return <>
    <header className={`${s.header} ${home ? s.homeHeader : ""}`}>
      <Link href="/" className={s.logoLink} aria-label="TTRGIG home" onClick={closeMenu}>
        <Image src="/logo/logo.webp" alt="" width={160} height={50} priority className={s.logoImage} />
        <span>TTRGIG</span>
      </Link>
      <nav className={`${s.nav} ${s.desktopNav}`} aria-label="Main navigation">
        {items.map((item) => <Link href={item.href} key={item.label} className={`${s.navLink} ${item.label === activePage ? s.active : ""}`} aria-current={item.label === activePage ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <Link href="/#contact" className={`${s.headerCta} ${s.desktopCta}`}>Get involved <ArrowUpRight size={15} /></Link>
      <button type="button" className={`${s.menuToggle} ${open ? s.menuToggleOpen : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="bulletin-mobile-menu">
        <span /><span /><span />
      </button>
    </header>

    <div id="bulletin-mobile-menu" className={`${s.mobileMenu} ${open ? s.mobileMenuOpen : ""}`} aria-hidden={!open}>
      <div className={s.mobileMenuTop}>
        <span className={s.mobileMenuBrand}>TTRGIG</span>
        <button type="button" className={s.mobileClose} onClick={closeMenu} aria-label="Close navigation menu"><span /><span /></button>
      </div>
      <nav className={s.mobileLinks} aria-label="Mobile navigation" inert={!open}>
        {items.map((item, index) => <Link href={item.href} key={item.label} onClick={closeMenu} className={`${s.mobileLink} ${item.label === activePage ? s.mobileLinkCurrent : ""}`} aria-current={item.label === activePage ? "page" : undefined}>
          <span className={s.mobileLinkNumber}>0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={21} className={s.mobileLinkArrow} />
        </Link>)}
      </nav>
      <div className={s.mobileMenuFooter}><span>FAITH IN ACTION</span><Link href="/#contact" onClick={closeMenu}>Get involved <ArrowUpRight size={17} /></Link></div>
    </div>
  </>;
}
