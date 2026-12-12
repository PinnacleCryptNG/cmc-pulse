import Link from "next/link";
import { AskAomiButton, AskAomiProvider } from "@/components/ask-aomi";

const USE_CASES = [
  {
    label: "TOKENIZED STOCKS",
    title: "Trace public-company exposure",
    body: "See which tokenized representations point back to the underlying stock.",
  },
  {
    label: "TREASURIES & ETFs",
    title: "Resolve the security underneath",
    body: "Follow tokenized exposure to the real-world security and its issuer.",
  },
  {
    label: "COMMODITIES",
    title: "Identify the underlying asset",
    body: "Separate the real commodity from the tokenized representation trading around it.",
  },
] as const;

const STEPS = [
  ["01", "FIND", "Start with an asset or ticker you already know."],
  ["02", "RESOLVE", "Identify the real-world asset underneath."],
  ["03", "TRACE", "Follow issuers and tokenized representations."],
  ["04", "VERIFY", "Compare market data and supporting evidence."],
] as const;

export default function HomePage() {
  return (
    <AskAomiProvider>
      <div className="min-h-full bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-[88rem] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="UnderScope home">
            <BrandMark />
            <span className="block text-[13px] font-semibold uppercase tracking-[0.16em]">UnderScope</span>
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <AskAomiButton />
            <Link href="/explore" className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground">
              Explore desk →
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto w-full max-w-[88rem] px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:pb-20">
          <div className="max-w-4xl">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-up">Tokenized asset investigation</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
              Investigate what&apos;s behind a tokenized asset.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Trace tokenized stocks, treasuries, commodities and ETFs back to the underlying asset, issuer and market.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/explore" className="inline-flex h-12 items-center justify-center border border-foreground bg-foreground px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-transparent hover:text-foreground">
              Explore the desk →
            </Link>
            <AskAomiButton variant="hero" />
          </div>
        </section>

        <section className="border-y border-border">
          <div className="mx-auto grid w-full max-w-[88rem] md:grid-cols-3">
            {USE_CASES.map((item, index) => (
              <div key={item.label} className="border-b border-border px-4 py-7 last:border-b-0 md:border-b-0 md:border-r md:px-6 md:last:border-r-0">
                <p className="font-mono text-[9px] font-semibold tracking-[0.16em] text-muted-foreground">{item.label}</p>
                <h2 className="mt-3 text-base font-semibold tracking-[-0.015em]">{item.title}</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{item.body}</p>
                <span className="mt-5 block font-mono text-[9px] text-muted-foreground/60">0{index + 1}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[88rem] px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-up">The workflow</p>
              <h2 className="mt-3 max-w-md text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">From a ticker to an asset trail you can inspect.</h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">Start with the asset you know. UnderScope resolves the relationships that help you understand the tokenized exposure.</p>
            </div>
            <div className="grid border-y border-border sm:grid-cols-2">
              {STEPS.map(([number, label, body]) => (
                <div key={number} className="border-b border-border px-0 py-5 last:border-b-0 sm:px-5 sm:nth-[2n]:border-l sm:nth-[n+3]:border-b-0 sm:nth-[n+3]:border-t">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[9px] text-muted-foreground">{number}</span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em]">{label}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto flex w-full max-w-[88rem] flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Ready to investigate?</p>
              <p className="mt-1 text-sm text-foreground">Open the market desk and browse the mapped asset universe.</p>
            </div>
            <Link href="/explore" className="inline-flex h-10 items-center justify-center border border-border px-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] hover:border-foreground/50">
              Explore the desk →
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[88rem] flex-col gap-1 px-4 py-5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>UnderScope</span>
          <span>Investigate the underlying asset, issuer and tokenized representation.</span>
        </div>
      </footer>
      </div>
    </AskAomiProvider>
  );
}

function BrandMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden className="shrink-0">
      <path d="M3.25 3.25v9.5a4 4 0 0 0 4 4h5.5a4 4 0 0 0 4-4v-9.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.75 3.25h8.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="10" cy="8" r="1.7" fill="var(--up)" />
      <path d="M10 9.7v3.2" stroke="var(--up)" strokeWidth="1.5" />
    </svg>
  );
}
