"use client";

import { useState } from "react";

export default function Home() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [goal, setGoal] = useState("Follow up after an interview");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Short");
  const [recipientName, setRecipientName] = useState("Sarah");
  const [senderName, setSenderName] = useState("Rian");
  const [context, setContext] = useState("Thank them for their time and ask about next steps.");

  async function handleGenerate() {
    try {
      setLoading(true);
      setOutput("");

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal,
          tone,
          length,
          recipientName,
          senderName,
          context,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setOutput(data.text);
    } catch (err: any) {
      setOutput("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
  <div className="min-h-screen bg-zinc-50 text-zinc-900">
    {/* Top bar */}
    <header className="sticky top-0 z-10 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-black" />
          <div className="leading-tight">
            <div className="text-sm font-semibold">EmailCraft</div>
            <div className="text-xs text-zinc-500">AI email generator</div>
          </div>
        </div>
        <a
          href="#app"
          className="rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50"
        >
          Open app
        </a>
      </div>
    </header>

    {/* Landing / hero */}
    <section className="mx-auto max-w-6xl px-6 pt-12 pb-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Write better emails in seconds.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600">
            Generate polished, context-aware emails with tone and length controls.
            Built with Next.js + API routes.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#app"
              className="rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              Try the generator
            </a>
            <button
              type="button"
              onClick={() => {
                setGoal("Invoice reminder");
                setTone("Professional");
                setLength("Short");
                setRecipientName("Alex");
                setSenderName("Rian");
                setContext(
                  "Remind them the invoice is overdue by 7 days. Ask if they need the invoice resent and request a payment date."
                );
              }}
              className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium hover:bg-white"
            >
              Load example
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { title: "Tone presets", desc: "Professional, friendly, formal." },
              { title: "Output tools", desc: "Copy, clear, regenerate." },
              { title: "Clean UX", desc: "Loading, errors, empty states." },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-zinc-200 bg-white p-4"
              >
                <div className="text-sm font-semibold">{f.title}</div>
                <div className="mt-1 text-sm text-zinc-600">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Preview card */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold">Preview</div>
          <div className="mt-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 whitespace-pre-wrap">
            Hi Sarah,
            {"\n\n"}
            Thank you again for taking the time to speak with me. I enjoyed learning
            more about the role and the team. Could you please share what the next
            steps are in the process and the expected timeline?
            {"\n\n"}
            Kind regards,
            {"\n"}Rian
          </div>
          <div className="mt-4 text-xs text-zinc-500">
            Tip: Add streaming later to make this feel “live”.
          </div>
        </div>
      </div>
    </section>

    {/* App section */}
    <section id="app" className="mx-auto max-w-6xl px-6 pb-16">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Generator</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Fill in the details and generate an email.
              </p>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-600">
              Next.js • API route
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {/* your existing form fields */}
            {/* Goal */}
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-700">
                Goal
              </label>
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            {/* Tone / Length */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-zinc-700">
                  Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
                >
                  <option>Professional</option>
                  <option>Friendly</option>
                  <option>Formal</option>
                  <option>Casual</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-zinc-700">
                  Length
                </label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
                >
                  <option>Short</option>
                  <option>Medium</option>
                  <option>Long</option>
                </select>
              </div>
            </div>

            {/* Names */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-zinc-700">
                  Recipient
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-zinc-700">
                  Sender
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>
            </div>

            {/* Context */}
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-700">
                Context
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                rows={5}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
              <div className="mt-1 text-xs text-zinc-500">
                Tip: include deadlines, links, or constraints.
              </div>
            </div>

            {/* Primary action */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-black px-4 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate email"}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Output</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Copy or refine the result.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={async () => {
                  if (!output) return;
                  await navigator.clipboard.writeText(output);
                }}
                className="rounded-xl border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 disabled:opacity-50"
                disabled={!output}
              >
                Copy
              </button>
              <button
                type="button"
                onClick={() => setOutput("")}
                className="rounded-xl border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 disabled:opacity-50"
                disabled={!output}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="mt-6">
            {!output && !loading && (
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
                Your generated email will appear here.
              </div>
            )}

            {loading && (
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
                Generating… (add streaming later for a live effect)
              </div>
            )}

            {output && (
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-sm whitespace-pre-wrap text-zinc-800">
                {output}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-zinc-500">
        Built by Rian • Next.js App Router • Server-side API key • Accessible UI
      </div>
    </section>
  </div>
)};
