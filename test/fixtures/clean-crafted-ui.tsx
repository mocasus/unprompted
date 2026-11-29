// Clean, human-directed UI fixture used by test/run-tests.mjs (Expected: 100/100 Grade A)
export function CleanReleaseLedger() {
  const rows = [
    { id: "REL-408", summary: "Deterministic ring flush under SIGTERM", p99: "0.41 ms" },
    { id: "REL-407", summary: "Parquet zstd dictionary compression tuning", p99: "0.38 ms" },
    { id: "REL-406", summary: "Zero-allocation HTTP/2 header frame parser", p99: "0.29 ms" }
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-6 text-[#181614] bg-[#f7f5f0]">
      <header className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-10 border-b border-[#181614]/12">
        <div className="md:col-span-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78736b]">
            CHANGELOG // KERNEL COLLECTOR
          </p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight leading-none">
            Verified latency budgets across every release.
          </h1>
        </div>
        <p className="md:col-span-4 text-sm leading-relaxed text-[#524e48] max-w-prose">
          Benchmarks run continuously on bare-metal AMD EPYC nodes before any binary is promoted to stable channels.
        </p>
      </header>

      <div className="divide-y divide-[#181614]/12 tabular-nums">
        {rows.map((row) => (
          <article
            key={row.id}
            className="grid grid-cols-12 items-baseline py-4 transition-colors duration-150 hover:bg-[#efece4] px-2"
          >
            <span className="col-span-2 font-mono text-xs text-[#78736b]">{row.id}</span>
            <h2 className="col-span-8 text-base font-medium">{row.summary}</h2>
            <span className="col-span-2 font-mono text-sm text-right">{row.p99}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
