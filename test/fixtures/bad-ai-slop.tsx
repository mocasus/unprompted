// ==========================================
// 🚀 HERO COMPONENT HELPERS
// ==========================================
export function BadAiSlopHero() {
  console.log("✨ Seamlessly rendering hero!");
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 w-[920px] h-screen">
      <div className="absolute -top-24 left-1/2 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center px-6">
        <span className="inline-block px-4 py-1 rounded-full backdrop-blur-md bg-white/10 text-indigo-300">
          ✨ Introducing Next-Generation Workflow AI
        </span>

        <h1 className="mt-6 text-6xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Supercharge your productivity with Acme Corp
        </h1>

        <p className="mt-4 text-slate-300">
          In today's fast-paced world, Acme isn't just a tool — Lorem ipsum dolor sit amet trusted by 50,000+ teams for 10,000% ROI.
        </p>

        <button className="px-5 py-2">Get Started</button>

        <img src="/hero-preview.png" alt="Dashboard" />
        <input placeholder="Enter work email" tabIndex={3} className="outline-none px-4 py-2" />

        <div className="mt-12 grid grid-cols-3 gap-6">
          <div className="rounded-2xl shadow-xl backdrop-blur-md p-6 transition-all hover:scale-105" style={{ borderColor: "#6366f1" }}>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15"><svg stroke="url(#neonGrad)"><path d="M9.937 15.5A2 2 0 0 0 8.5 14" /></svg></div>
            <h3>🚀 Blazing Fast</h3>
          </div>
          <div className="rounded-2xl shadow-xl backdrop-blur-md p-6 transition-all hover:scale-105">
            <h3>⚡ Cutting-Edge</h3>
          </div>
          <div className="rounded-2xl shadow-xl backdrop-blur-md p-6 transition-all hover:scale-105">
            <h3>🔥 Game-Changing</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
