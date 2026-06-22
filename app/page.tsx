import Link from "next/link";

export default function Home() {
  return (
    <main style={styles.page}>
      <div style={styles.bgGlow} />

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.badge}>AI Content Engine</div>

        <h1 style={styles.title}>
          Turn any business into viral social content in seconds
        </h1>

        <p style={styles.subtitle}>
          Generate hooks, reels, captions & hashtags instantly using AI.
          Built for creators, agencies & small businesses.
        </p>

        <div style={styles.ctaRow}>
          <Link href="/generate">
            <button style={styles.primaryBtn}>
              Try Free
            </button>
          </Link>

          <a href="#demo">
            <button style={styles.secondaryBtn}>
              See Demo
            </button>
          </a>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" style={styles.section}>
        <h2 style={styles.h2}>See AI in action</h2>

        <div style={styles.card}>
          <div style={styles.label}>Input</div>
          <p style={styles.text}>Business: Nail Salon</p>

          <div style={styles.divider} />

          <div style={styles.label}>Output</div>

          <p style={styles.text}>
            🔥 Hook: Stop ruining your first impression…
          </p>

          <p style={styles.text}>
            🎥 Viral Reel: Before/After nail transformation with slow reveal
          </p>

          <p style={styles.text}>
            ✍️ Caption: Book your transformation today
          </p>

          <p style={styles.text}>
            #nails #beauty #viral #reels
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Why creators use it</h2>

        <div style={styles.grid}>
          <div style={styles.feature}>
            🔥 Viral Hooks
          </div>
          <div style={styles.feature}>
            🎬 Reel Ideas
          </div>
          <div style={styles.feature}>
            ✍️ Captions
          </div>
          <div style={styles.feature}>
            🚀 Hashtags
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Simple pricing</h2>

        <div style={styles.pricingCard}>
          <div>
            <h3>Free</h3>
            <p>3 generations</p>
          </div>

          <div style={styles.divider} />

          <div>
            <h3 style={{ color: "#a78bfa" }}>Pro — €9.99/mo</h3>
            <p>Unlimited AI content</p>
          </div>

          <Link href="/generate">
            <button style={styles.primaryBtn}>
              Start Now
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}

const styles: any = {
  page: {
    minHeight: "100vh",
    background: "#070A12",
    color: "white",
    fontFamily: "Inter, Arial",
    padding: "40px",
    overflow: "hidden",
    position: "relative",
  },

  bgGlow: {
    position: "absolute",
    top: "-200px",
    left: "50%",
    width: "600px",
    height: "600px",
    background: "radial-gradient(circle, #7c3aed55, transparent 60%)",
    transform: "translateX(-50%)",
    filter: "blur(60px)",
    zIndex: 0,
  },

  hero: {
    textAlign: "center",
    maxWidth: "900px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },

  badge: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    background: "#111827",
    border: "1px solid #2b2f3a",
    color: "#a78bfa",
    fontSize: "12px",
    marginBottom: "20px",
  },

  title: {
    fontSize: "52px",
    fontWeight: "700",
    lineHeight: "1.1",
  },

  subtitle: {
    marginTop: "20px",
    fontSize: "18px",
    color: "#9ca3af",
  },

  ctaRow: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "12px",
  },

  primaryBtn: {
    padding: "12px 20px",
    background: "#7c3aed",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
  },

  secondaryBtn: {
    padding: "12px 20px",
    background: "transparent",
    border: "1px solid #2b2f3a",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
  },

  section: {
    marginTop: "100px",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
  },

  h2: {
    fontSize: "28px",
    marginBottom: "30px",
  },

  card: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "20px",
    background: "rgba(17,24,39,0.7)",
    border: "1px solid #2b2f3a",
    borderRadius: "16px",
    backdropFilter: "blur(10px)",
    textAlign: "left",
  },

  label: {
    fontSize: "12px",
    color: "#a78bfa",
    marginBottom: "6px",
  },

  text: {
    color: "#d1d5db",
    marginBottom: "10px",
  },

  divider: {
    height: "1px",
    background: "#2b2f3a",
    margin: "12px 0",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "12px",
    maxWidth: "500px",
    margin: "0 auto",
  },

  feature: {
    padding: "16px",
    background: "rgba(17,24,39,0.7)",
    border: "1px solid #2b2f3a",
    borderRadius: "12px",
  },

  pricingCard: {
    maxWidth: "420px",
    margin: "0 auto",
    padding: "24px",
    borderRadius: "16px",
    background: "rgba(17,24,39,0.7)",
    border: "1px solid #7c3aed",
  },
};