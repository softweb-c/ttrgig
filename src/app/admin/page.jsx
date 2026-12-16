import Link from "next/link";

export default function AdminPage() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 32px" }}>
      <h1 style={{ margin: "0 0 12px", fontFamily: "Georgia, serif", fontSize: 48 }}>Admin dashboard</h1>
      <p style={{ color: "#625e56", marginBottom: 32 }}>Manage TTRGIG bulletins and publications.</p>
      <Link href="/admin/bulletins" style={{ display: "inline-block", borderRadius: 999, background: "#171612", color: "white", padding: "12px 18px", textDecoration: "none" }}>
        Manage bulletins
      </Link>
    </main>
  );
}
