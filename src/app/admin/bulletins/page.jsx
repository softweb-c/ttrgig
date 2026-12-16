import Link from "next/link";

export default function AdminBulletinsPage() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 28 }}>
        <h1 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 48 }}>Bulletins</h1>
        <Link href="/admin/bulletins/new" style={{ borderRadius: 999, background: "#171612", color: "white", padding: "12px 18px", textDecoration: "none" }}>New bulletin</Link>
      </div>
      <div style={{ border: "1px solid #ddd5c4", borderRadius: 16, background: "#fcf8f2", padding: 24 }}>
        <p style={{ margin: 0, color: "#625e56" }}>No bulletins have been added yet.</p>
      </div>
    </main>
  );
}
