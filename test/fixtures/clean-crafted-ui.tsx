// Clean, human-directed UI fixture used by test/run-tests.mjs (Expected: 100/100 Grade A)
export function CleanReleaseLedger() {
  const rows = [
    { version: "v2.4.2", summary: "Deterministic ring flush on SIGTERM before socket close", size: "6.1 MB" },
    { version: "v2.4.1", summary: "Shared zstd dictionaries across 15-second Parquet flushes", size: "6.1 MB" },
    { version: "v2.4.0", summary: "Bounded exponential backoff on S3 503 SlowDown responses", size: "6.0 MB" }
  ];

  return (
    <section className="max-w-4xl mx-auto py-16 px-6 text-[#181614] bg-[#faf9f6]">
      <header className="pb-8 border-b border-[#181614]/12">
        <h1 className="text-4xl font-semibold tracking-tight leading-tight">
          Releases
        </h1>
        <p className="mt-2 text-base leading-relaxed text-[#524e48] max-w-prose">
          Linux amd64 and arm64 static binaries. Verify SHA-256 checksums before deploying to production hosts.
        </p>
      </header>

      <div className="divide-y divide-[#181614]/10 tabular-nums">
        {rows.map((row) => (
          <article
            key={row.version}
            className="grid grid-cols-12 items-baseline py-4 transition-colors duration-150 hover:bg-[#f0eee9] px-2 rounded"
          >
            <span className="col-span-2 font-mono text-sm font-medium text-[#181614]">{row.version}</span>
            <h2 className="col-span-8 text-sm text-[#3f3c37]">{row.summary}</h2>
            <span className="col-span-2 font-mono text-xs text-right text-[#6e6961]">{row.size}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
