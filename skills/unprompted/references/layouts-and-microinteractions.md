# Layouts & Micro-Interactions Reference

Replace predictable AI component blocks with deliberate spatial choreography and crisp, low-latency feedback.

---

## 1. Pattern: Asymmetric Split Hero (`7fr / 5fr`)
**Replaces**: Centered `[✨ Pill Badge] + [Gradient H1] + [2 Centered Buttons]`.

Why it works: Left-aligning a tightly tracked headline against a live specification artifact or product frame creates immediate editorial tension and lets users inspect real functionality above the fold.

```html
<header class="hero-grid">
  <div class="hero-copy">
    <p class="eyebrow-meta">SPECIFICATION // REV 4.2</p>
    <h1 class="heading-display">
      Deterministic edge routing with sub-millisecond failover.
    </h1>
    <p class="prose-measure hero-lead">
      Route production traffic across 38 regional points of presence using
      declarative state tables—zero control-plane lag during region brownouts.
    </p>
    <div class="hero-actions">
      <a href="#deploy" class="btn-primary">Deploy local node</a>
      <a href="#benchmarks" class="btn-quiet">Read latency report (PDF, 1.4 MB)</a>
    </div>
  </div>

  <aside class="hero-artifact" aria-label="Live routing state">
    <!-- Real, domain-specific telemetry/table/preview instead of glowing orbs -->
    <div class="artifact-header">
      <span class="eyebrow-meta">REGION CLUSTER: SIN-02</span>
      <span class="numeric-data status-live">99.998% UP</span>
    </div>
    <dl class="spec-list numeric-data">
      <div><dt>P50 Lookup</dt><dd>0.42 ms</dd></div>
      <div><dt>P99 Failover</dt><dd>3.80 ms</dd></div>
      <div><dt>Active Routes</dt><dd>14,920</dd></div>
    </dl>
  </aside>
</header>
```

```css
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2rem, 4vw, 4.5rem);
  align-items: end;
  padding-block: clamp(3.5rem, 7vw, 6.5rem);
  border-bottom: 1px solid var(--border-hairline);
}

@media (max-width: 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 2. Pattern: Shared-Hairline Architectural Matrix
**Replaces**: Three floating `rounded-2xl shadow-lg p-6` icon cards.

Why it works: Using `1px` grid gap over a hairline background creates a single unified architectural structure—zero shadow clutter, crisp alignment, and clear typographic numbering (`01`, `02`, `03`).

```html
<section class="hairline-matrix" aria-label="Core architecture">
  <article class="matrix-cell">
    <span class="eyebrow-meta numeric-data">01 / ISOLATION</span>
    <h3> Sandboxed V8 isolates per tenant</h3>
    <p class="prose-measure">
      Cold boots complete in under 4.1 ms without shared memory heaps or noisy-neighbor CPU spikes.
    </p>
  </article>

  <article class="matrix-cell">
    <span class="eyebrow-meta numeric-data">02 / CONSISTENCY</span>
    <h3> Raft-replicated state journals</h3>
    <p class="prose-measure">
      Every mutation appends to a quorum-verified write-ahead log with point-in-time replay down to the microsecond.
    </p>
  </article>

  <article class="matrix-cell">
    <span class="eyebrow-meta numeric-data">03 / OBSERVABILITY</span>
    <h3> Raw OpenTelemetry wire stream</h3>
    <p class="prose-measure">
      Pipe structured traces directly into ClickHouse or S3 Parquet buckets without proprietary agent lock-in.
    </p>
  </article>
</section>
```

```css
.hairline-matrix {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background-color: var(--border-hairline);
  border: 1px solid var(--border-hairline);
}

.matrix-cell {
  background-color: var(--bg-canvas);
  padding: clamp(1.5rem, 2.8vw, 2.5rem);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (max-width: 860px) {
  .hairline-matrix {
    grid-template-columns: 1fr;
  }
}
```

---

## 3. Pattern: Interactive Specification Ledger (Row Index)
**Replaces**: Bento card soup for changelogs, pricing tiers, benchmarks, or directories.

Why it works: Horizontal ledger rows with right-aligned `tabular-nums` data let the human eye scan 5x faster than boxed cards.

```css
.ledger-row {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1.6fr) minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 1.5rem;
  padding-block: 1.15rem;
  border-bottom: 1px solid var(--border-hairline);
  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1),
              padding-inline 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ledger-row:hover {
  background-color: var(--bg-subtle);
  padding-inline: 0.75rem;
}
```

---

## 4. Tactile Controls & Motion Discipline

### Rules of Thumb
1. **Easing**: Use fast-out, gentle-settle curves (`cubic-bezier(0.22, 1, 0.36, 1)`) rather than sluggish linear or bouncy overshoot springs.
2. **Durations**:
   - Micro-feedback (button hover/press, border shift): `120ms–180ms`.
   - Panel / drawer / popover entrance: `200ms–260ms`.
   - Never exceed `350ms` on interactive UI chrome.
3. **Explicit Property Lists**: Always list exact properties—never write `transition: all` or Tailwind `transition-all`.

```css
:root {
  --ease-out-quart: cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.68rem 1.2rem;
  border-radius: 6px;
  background-color: var(--fg-primary);
  color: var(--bg-canvas);
  font-weight: 500;
  font-size: var(--text-sm);
  border: 1px solid transparent;
  transition:
    background-color 150ms var(--ease-out-quart),
    transform 120ms var(--ease-out-quart);
}

.btn-primary:hover {
  background-color: var(--accent);
  color: var(--accent-fg);
}

.btn-primary:active {
  transform: translateY(1px);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
