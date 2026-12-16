export default function AdminLoginPage() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f6f2e9", padding: 24 }}>
      <form style={{ width: "min(420px, 100%)", display: "grid", gap: 16, border: "1px solid #ddd5c4", borderRadius: 18, background: "#fcf8f2", padding: 32 }}>
        <h1 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 42 }}>Admin login</h1>
        <label style={{ display: "grid", gap: 8 }}>Email<input type="email" name="email" style={{ padding: 12, border: "1px solid #cfc6b3", borderRadius: 8 }} /></label>
        <label style={{ display: "grid", gap: 8 }}>Password<input type="password" name="password" style={{ padding: 12, border: "1px solid #cfc6b3", borderRadius: 8 }} /></label>
        <button type="submit" style={{ border: 0, borderRadius: 999, background: "#171612", color: "white", padding: "12px 18px", cursor: "pointer" }}>Sign in</button>
      </form>
    </main>
  );
}
