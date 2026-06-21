"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<string[]>([]);
  const [used, setUsed] = useState(0);

  const LIMIT = 3;

  const generate = async () => {
    if (!input || loading) return;
    if (used >= LIMIT) return;

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });

      const data = await res.json();

      setItems((prev) => [data.result, ...prev]);
      setUsed((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  const upgrade = async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>AI Content Engine</h1>

        <p style={styles.sub}>
          Free uses: {used} / {LIMIT}
        </p>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter business type (e.g. nail salon, fitness coach)"
          style={styles.input}
        />

        <button
          onClick={generate}
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>

        {items.map((item, i) => (
          <div key={i} style={styles.card}>
            {item}
          </div>
        ))}

        {used >= LIMIT && (
          <div style={styles.proBox}>
            <h3>Limit reached</h3>
            <p>Upgrade for unlimited access</p>
            <button onClick={upgrade} style={styles.upgradeBtn}>
              Upgrade to Pro
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: any = {
  page: {
    minHeight: "100vh",
    background: "#0b0f19",
    display: "flex",
    justifyContent: "center",
    padding: "40px",
    color: "white",
    fontFamily: "Arial",
  },
  container: {
    width: "100%",
    maxWidth: "800px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  sub: {
    color: "#9ca3af",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    minHeight: "120px",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #2a2f3a",
    background: "#111827",
    color: "white",
    outline: "none",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  card: {
    marginTop: "15px",
    padding: "15px",
    background: "#111827",
    border: "1px solid #2a2f3a",
    borderRadius: "10px",
    whiteSpace: "pre-wrap",
  },
  proBox: {
    marginTop: "20px",
    padding: "20px",
    background: "#1f2937",
    borderRadius: "10px",
    textAlign: "center",
  },
  upgradeBtn: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};