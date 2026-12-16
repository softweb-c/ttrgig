export const site = {
  name: "TTRGIG",
  fullName: "The True Revelation Gospel Invasion Group",
  tagline: "Sharing God's love and the Gospel on Nigerian campuses.",
  description:
    "The True Revelation Gospel Invasion Group takes evangelism outreaches to Nigerian schools, especially universities, to share the love of God and win souls to Christ.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nav: [
    { label: "Home",      href: "/" },
    { label: "About",     href: "/about" },
    { label: "Activities",href: "/activities" },
    { label: "Bulletin",  href: "/bulletins" },
    { label: "Resources", href: "/resources" },
    { label: "Contact",   href: "/#contact" },
  ],
  socials: [
    // { label: "Instagram", href: "https://instagram.com/..." },
    // { label: "YouTube",   href: "https://youtube.com/@..."   },
  ],
};
