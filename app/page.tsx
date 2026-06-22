import Link from "next/link";

export default function Home() {
  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.badge}>
          🚀 AI Powered Content Creation
        </div>

        <h1 style={styles.title}>
          Create Viral Social Media Content in Seconds
        </h1>

        <p style={styles.subtitle}>
          Generate viral hooks, Reel ideas, captions and hashtags
          tailored specifically for your business with AI.
        </p>

        <Link href="/generate">
          <button style={styles.button}>
            Try Free — 3 Generations
          </button>
        </Link>
      </section>

      <section style={styles.demo}>
        <h2 style={styles.sectionTitle}>
          See AI in Action
        </h2>

        <div style={styles.card}>
          <p>
            <strong>Business:</strong> Nail Salon
          </p>

          <hr style={styles.line} />

          <p>
            🔥 Hook: "Your nails are the first thing people notice..."
          </p>

          <p>
            🎥 Reel Idea:
            Show a dramatic before/after transformation.
          </p>

          <p>
            ✍️ Caption:
            Book your next appointment and shine with confidence.
          </p>

          <p>
            #Nails #Beauty #Reels
          </p>
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>
          Everything You Need to Go Viral
        </h2>

        <div style={styles.grid}>

          <div style={styles.featureCard}>
            🔥 <h3>Viral Hooks</h3>
            <p>Capture attention in the first 3 seconds.</p>
          </div>

          <div style={styles.featureCard}>
            🎬 <h3>Video Ideas</h3>
            <p>Ready-to-film Reels and TikToks.</p>
          </div>

          <div style={styles.featureCard}>
            ✍️ <h3>Captions</h3>
            <p>Persuasive text that drives engagement.</p>
          </div>

          <div style={styles.featureCard}>
            📈 <h3>Hashtags</h3>
            <p>Reach more people with optimized tags.</p>
          </div>

        </div>
      </section>

      <section style={styles.pricing}>
        <h2 style={styles.sectionTitle}>
          Simple Pricing
        </h2>

        <div style={styles.priceCard}>
          <h3>Free</h3>
          <p>3 AI generations</p>

          <hr style={styles.line} />

          <h3>
            Pro — €9.99/month
          </h3>

          <p>Unlimited content generation</p>

          <Link href="/generate">
            <button style={styles.button}>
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
    background: "#0b0f19",
    color: "white",
    fontFamily: "Arial",
    padding: "30px",
  },

  hero: {
    textAlign: "center",
    maxWidth: "900px",
    margin: "60px auto",
  },

  badge: {
    background: "#1e293b",
    display: "inline-block",
    padding: "8px 18px",
    borderRadius: "20px",
    color: "#8b5cf6",
    marginBottom: "25px",
  },

  title: {
    fontSize: "56px",
    lineHeight: "1.1",
    marginBottom: "20px",
  },

  subtitle: {
    fontSize: "22px",
    color: "#9ca3af",
    marginBottom: "30px",
  },

  button: {
    background: "#7c3aed",
    color: "white",
    border: "none",
    padding: "15px 30px",
    borderRadius: "12px",
    fontSize: "18px",
    cursor: "pointer",
  },

  sectionTitle: {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "30px",
  },

  demo: {
    maxWidth: "700px",
    margin: "80px auto",
  },

  card: {
    background: "#111827",
    border: "1px solid #374151",
    borderRadius: "16px",
    padding: "25px",
  },

  line: {
    borderColor: "#374151",
    margin: "15px 0",
  },

  features: {
    margin: "100px auto",
    maxWidth: "1000px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },

  featureCard: {
    background: "#111827",
    padding: "25px",
    borderRadius: "16px",
    border: "1px solid #374151",
  },

  pricing: {
    maxWidth: "500px",
    margin: "100px auto",
  },

  priceCard: {
    background: "#111827",
    padding: "30px",
    borderRadius: "16px",
    textAlign: "center",
    border: "1px solid #7c3aed",
  },
};