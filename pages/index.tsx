import { useState } from "react";
import Head from "next/head";
import BuyBox from "@/components/BuyBox";
import { MOCK_PRODUCT, MOCK_PRODUCT_AR } from "@/lib/mockData";

// ─── Preview page ─────────────────────────────────────────────────────────────
// This page exists solely to let you preview and iterate on your BuyBox widget.
// It is NOT part of the exercise deliverable.
//
// Toggle between LTR and RTL to verify your widget handles both directions.
// The "Mock props" panel shows exactly what data is being passed to BuyBox.

type Direction = "ltr" | "rtl";

/** Loading UI injected into BuyBox — owned by the page, not the widget. */
function PreviewLoader({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-white/40 border-t-white ${
        className.includes("w-full") ? "h-6 w-6" : "h-5 w-5"
      }`}
      role="status"
      aria-hidden
    />
  );
}

export default function PreviewPage() {
  const [dir, setDir] = useState<Direction>("ltr");
  const [propsOpen, setPropsOpen] = useState(false);

  const product = dir === "ltr" ? MOCK_PRODUCT : MOCK_PRODUCT_AR;

  return (
    <>
      <Head>
        <title>BuyBox Preview — KC Exercise</title>
      </Head>

      <div className="min-h-screen bg-gray-100" dir={dir}>

        {/* ── Header ────────────────────────────────────────────────── */}
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-gray-900">
              KC
            </span>
            <span className="text-sm text-gray-400">/</span>
            <span className="text-sm text-gray-500">Widget Preview</span>
          </div>

          {/* Direction toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Direction</span>
            <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-0.5">
              {(["ltr", "rtl"] as Direction[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setDir(d)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    dir === d
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {d.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ── Main ──────────────────────────────────────────────────── */}
        <main className="mx-auto max-w-md px-4 py-12">

          {/* Direction badge */}
          <div className="mb-4 flex justify-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                dir === "rtl"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dir === "rtl" ? "bg-purple-500" : "bg-blue-500"
                }`}
              />
              {dir === "rtl" ? "Arabic — RTL" : "English — LTR"}
            </span>
          </div>

          {/* ── BuyBox ──────────────────────────────────────────────── */}
          {/* The Loader is injected by the page so each experiment can ship
              its own loading visuals. */}
          <BuyBox {...product} dir={dir} Loader={PreviewLoader} />

        </main>

        {/* ── Mock props panel ──────────────────────────────────────── */}
        <div className="fixed bottom-0 inset-x-0 border-t border-gray-200 bg-white shadow-lg">
          <button
            onClick={() => setPropsOpen((o) => !o)}
            className="flex w-full items-center justify-between px-5 py-3 text-left"
          >
            <span className="flex items-center gap-2 text-xs font-medium text-gray-600">
              <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-gray-500">
                props
              </span>
              Mock data being passed to BuyBox
            </span>
            <span className="text-xs text-gray-400">{propsOpen ? "▼" : "▲"}</span>
          </button>

          {propsOpen && (
            <div className="max-h-64 overflow-auto border-t border-gray-100 bg-gray-950 px-5 py-4">
              <pre className="text-xs leading-relaxed text-green-400">
                {JSON.stringify(product, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Bottom padding so content isn't hidden behind the fixed panel */}
        <div className="h-16" />

      </div>
    </>
  );
}
