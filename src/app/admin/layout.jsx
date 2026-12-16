import Link from "next/link";

export default function AdminLayout({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: "#f6f2e9" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "1px solid #ddd5c4", background: "#fcf8f2" }}>
        <Link href="/admin" style={{ color: "#171612", fontWeight: 800, textDecoration: "none" }}>TTRGIG Admin</Link>
        <Link href="/" style={{ color: "#171612", textDecoration: "none" }}>View site</Link>
      </header>
      {children}
    </div>
  );
}
