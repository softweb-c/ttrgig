import Link from "next/link";

export default function NewBulletinPage() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "48px 32px" }}>
      <Link href="/admin/bulletins" style={{ color: "#625e56", textDecoration: "none" }}>← Back to bulletins</Link>
      <h1 style={{ margin: "18px 0", fontFamily: "Georgia, serif", fontSize: 48 }}>New bulletin</h1>
      <form style={{ display: "grid", gap: 16, border: "1px solid #ddd5c4", borderRadius: 16, background: "#fcf8f2", padding: 24 }}>
        <label style={{ display: "grid", gap: 8 }}>Title<input name="title" style={{ padding: 12, border: "1px solid #cfc6b3", borderRadius: 8 }} /></label>
        <label style={{ display: "grid", gap: 8 }}>Summary<textarea name="summary" rows={5} style={{ padding: 12, border: "1px solid #cfc6b3", borderRadius: 8, resize: "vertical" }} /></label>
        <button type="submit" style={{ justifySelf: "start", border: 0, borderRadius: 999, background: "#171612", color: "white", padding: "12px 18px", cursor: "pointer" }}>Save bulletin</button>
      </form>
    </main>
  );
}
