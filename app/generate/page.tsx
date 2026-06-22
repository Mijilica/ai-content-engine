"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [data, setData] = useState<any>(null);
  const [used, setUsed] = useState(0);

  const LIMIT = 3;

  const generate = async () => {
    if (!input || loading) return;
    if (used >= LIMIT) return;

    setLoading(true);
    setData(null);
    setLoadingMessage("Analyzing business...");

    // 🔥 AI “thinking simulation” (premium feel)
    const steps = [
      "Analyzing business...",
      "Finding viral hooks...",
      "Building content strategy...",
      "Optimizing for engagement...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLoadingMessage(steps[i]);
      await new Promise((r) => setTimeout(r, 700));
    }

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });

      const result = await res.json();

      setData({
        viral: result.result,
        content: result.result,
        growth: result.result,
      });

      setUsed((p) => p + 1);
    } catch (err) {
      setData({
        viral: "Error generating content",
        content: "",
        growth: "",
      });
    } finally {
      setLoading(false);
      setLoadingMessage("");
    }
  };

  const upgrade = async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    const d = await res.json();
    if (d.url) window.location.href = d.url;
  };

  return (
    <main className="min-h-screen bg-[#070A12] text-white px-6 py-10 flex justify-center">
      <div className="w-full max-w-4xl">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            AI Growth Engine
          </h1>

          <p className="text-gray-400 mt-2">
            Turn any business into viral content + customers
          </p>

          <p className="text-xs text-gray-500 mt-3">
            Free uses: {used} / {LIMIT}
          </p>
        </div>

        {/* INPUT */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your business (e.g. nail salon, gym, coffee shop)"
            className="w-full min-h-[110px] bg-transparent outline-none resize-none"
          />

          <button
            onClick={generate}
            disabled={loading || used >= LIMIT}
            className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "AI is thinking..." : "Generate Growth Strategy"}
          </button>

          {/* LOADING MESSAGE */}
          {loading && (
            <div className="mt-4 text-sm text-gray-400 animate-pulse">
              {loadingMessage}
            </div>
          )}
        </div>

        {/* RESULTS */}
        {data && (
          <div className="mt-10 grid gap-4">

            <div className="p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="text-purple-300 font-semibold mb-2">
                🔥 Viral Layer
              </div>
              <pre className="whitespace-pre-wrap text-sm text-gray-300">
                {data.viral}
              </pre>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="text-blue-300 font-semibold mb-2">
                🎬 Content Layer
              </div>
              <pre className="whitespace-pre-wrap text-sm text-gray-300">
                {data.content}
              </pre>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="text-green-300 font-semibold mb-2">
                📈 Growth Layer
              </div>
              <pre className="whitespace-pre-wrap text-sm text-gray-300">
                {data.growth}
              </pre>
            </div>

          </div>
        )}

        {/* UPGRADE */}
        {used >= LIMIT && (
          <div className="mt-10 p-6 rounded-2xl border border-purple-500/30 bg-white/5 text-center">
            <h3 className="text-lg font-semibold">
              Unlock unlimited growth strategies
            </h3>

            <p className="text-gray-400 mt-1">
              Scale your content output like top creators
            </p>

            <button
              onClick={upgrade}
              className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 transition"
            >
              Upgrade to Pro
            </button>
          </div>
        )}

      </div>
    </main>
  );
}