"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<string[]>([]);
  const [used, setUsed] = useState(0);

  const LIMIT = 3;

  const generate = async () => {
    if (!input) return;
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
    } catch (err) {
      setItems((prev) => ["Error generating content", ...prev]);
    }

    setLoading(false);
  };

  const upgrade = async () => {
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Checkout error");
      }
    } catch (err) {
      alert("Checkout failed");
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        fontFamily: "Arial",
        display: "flex",
        justifyContent: "center",
        padding: "40px",
        backgroundColor: "#fff",
      }}
    >
      <div style={{ width: "100%", maxWidth: "800px" }}>
        <h1>AI Content Engine</h1>

        <p>
          Free uses: {used} / {LIMIT}
        </p>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. nail salon, fitness coach"
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
          }}
        />

        <button
          onClick={generate}
          disabled={loading || used >= LIMIT}
          style={{
            marginTop: "15px",
            padding: "12px 18px",
            backgroundColor: "black",
            color: "white",
          }}
        >
          {loading ? "AI is thinking..." : "Generate"}
        </button>

        {/* RESULTS */}
        <div style={{ marginTop: "30px" }}>
          {items.map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                padding: "15px",
                backgroundColor: "#f3f3f3",
                whiteSpace: "pre-wrap",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* UPGRADE */}
        {used >= LIMIT && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3>Free limit reached</h3>
            <p>Upgrade to Pro for unlimited access</p>

            <button
              onClick={upgrade}
              style={{
                marginTop: "10px",
                padding: "12px 18px",
                backgroundColor: "black",
                color: "white",
                cursor: "pointer",
              }}
            >
              Upgrade to Pro
            </button>
          </div>
        )}
      </div>
    </main>
  );
}