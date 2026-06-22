import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#070A12] text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-r from-purple-600/30 to-blue-600/30 blur-[140px] rounded-full" />

      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* NAV */}
      <header className="relative z-10 flex justify-between items-center px-10 py-6">
        <div className="font-semibold tracking-wide text-purple-300">
          AI Content Engine
        </div>

        <Link href="/generate">
          <button className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
            Open App
          </button>
        </Link>
      </header>

      {/* HERO */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 pt-24">

        <div className="px-4 py-1 rounded-full border border-white/10 bg-white/5 text-purple-300 text-sm mb-6">
          AI-powered viral content system
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
          Turn any business into viral short-form content
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl text-lg">
          Generate hooks, TikTok ideas, Instagram reels, captions and hashtags instantly using AI trained for virality.
        </p>

        <div className="mt-10 flex gap-4">
          <Link href="/generate">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 transition font-medium">
              Try Free
            </button>
          </Link>

          <a href="#demo">
            <button className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition">
              See Demo
            </button>
          </a>
        </div>

        <p className="mt-6 text-xs text-gray-500">
          No credit card required • 3 free generations
        </p>
      </section>

      {/* DEMO */}
      <section id="demo" className="relative z-10 mt-32 px-6 flex justify-center">
        <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.01] transition">

          <p className="text-purple-300 text-sm mb-3">Live AI Output</p>

          <div className="space-y-4 text-gray-300 text-sm">

            <div>
              <p className="text-white font-medium">🔥 Hook</p>
              <p>“Most businesses lose customers in the first 3 seconds…”</p>
            </div>

            <div>
              <p className="text-white font-medium">🎬 Video Idea</p>
              <p>Split-screen transformation: boring vs viral content strategy</p>
            </div>

            <div>
              <p className="text-white font-medium">✍️ Caption</p>
              <p>Stop posting randomly. Start posting content that converts.</p>
            </div>

            <div>
              <p className="text-white font-medium"># Hashtags</p>
              <p>#marketing #viral #contentcreator #ai</p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative z-10 mt-32 px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Built for virality</h2>
          <p className="text-gray-500 mt-2">Not generic AI — optimized for short-form content</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">

          {[
            "Viral Hooks",
            "Reels Ideas",
            "TikTok Scripts",
            "Captions",
            "Hashtags",
            "Content Strategy"
          ].map((item) => (
            <div
              key={item}
              className="p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              {item}
            </div>
          ))}

        </div>
      </section>

      {/* PRICING */}
      <section className="relative z-10 mt-32 px-6 pb-32 text-center">

        <h2 className="text-3xl font-bold mb-10">Simple pricing</h2>

        <div className="max-w-md mx-auto rounded-2xl border border-purple-500/30 bg-white/5 p-8">

          <div className="text-gray-400">Free</div>
          <div className="text-2xl font-bold mt-1">3 generations</div>

          <div className="my-6 h-px bg-white/10" />

          <div className="text-purple-300">Pro</div>
          <div className="text-2xl font-bold mt-1">€9.99 / month</div>

          <p className="text-gray-500 mt-2 text-sm">
            Unlimited viral content generation
          </p>

          <Link href="/generate">
            <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 transition">
              Upgrade
            </button>
          </Link>

        </div>
      </section>

    </main>
  );
}