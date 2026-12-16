import Link from "next/link";

export default function JoinPage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "4rem 1.5rem" }}>
      <Link href="/" aria-label="Back to home">
        TTRGIG
      </Link>
      <h1>Join the movement</h1>
      <p>
        Be part of a global community of young people passionate about knowing
        God and making Him known.
      </p>
      <Link href="/#contact">Get in touch</Link>
    </main>
  );
}
