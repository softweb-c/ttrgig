import Link from "next/link";

export default function EditBulletinPage({ params }) {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "48px 32px" }}>
      <Link href="/admin/bulletins" style={{ color: "#625e56", textDecoration: "none" }}>← Back to bulletins</Link>
      <h1 style={{ margin: "18px 0", fontFamily: "Georgia, serif", fontSize: 48 }}>Edit bulletin</h1>
      <p style={{ color: "#625e56" }}>Bulletin ID: {params?.id}</p>
    </main>
  );
}
