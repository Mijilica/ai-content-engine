import Link from "next/link";

export default function Home() {
  return (
    <main style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.title}>
          AI Growth Engine
        </h1>

        <p style={styles.subtitle}>
          Turn any business into viral content that brings customers.
        </p>

        <p style={styles.desc}>
          Generate hooks, TikTok ideas, captions & growth strategies in seconds.
        </p>

        <div style={styles.box}>
          <p>✔ Viral hooks</p>
          <p>✔ Content ideas</p>
          <p>✔ Growth strategies</p>
        </div>

        <Link href="/generate">
          <button style={styles.button}>
            Try Free (3 generations)
          </button>
        </Link>

      </div>
    </main>
  );
}

const styles: any = {
  page: {
    minHeight: "100vh",
    background: "#070A12",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    padding: "20px",
  },
  container: {
    maxWidth: "600px",
    textAlign: "center",
  },
  title: {
    fontSize: "42px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "18px",
    marginTop: "10px",
    color: "#c4b5fd",
  },
  desc: {
    marginTop: "15px",
    color: "#9ca3af",
  },
  box: {
    marginTop: "25px",
    padding: "15px",
    border: "1px solid #2a2f3a",
    borderRadius: "12px",
    background: "#111827",
  },
  button: {
    marginTop: "25px",
    padding: "12px 20px",
    background: "linear-gradient(to right, #7c3aed, #2563eb)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};