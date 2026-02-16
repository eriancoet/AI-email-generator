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
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-100 p-6">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-semibold mb-6 text-zinc-900">
          AI Email Generator (Powered by Claude)
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-700">Goal</label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
              placeholder="e.g., Follow up after meeting"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-700">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
            >
              <option>Professional</option>
              <option>Friendly</option>
              <option>Formal</option>
              <option>Casual</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-700">Length</label>
            <select
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
            >
              <option>Short</option>
              <option>Medium</option>
              <option>Long</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-700">Recipient Name</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
                placeholder="Sarah"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-700">Your Name</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
                placeholder="Rian"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-700">Context/Details</label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-zinc-900"
              rows={4}
              placeholder="Provide context for the email..."
            />
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="mt-6 w-full px-6 py-3 bg-black text-white rounded-lg hover:opacity-80 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Email"}
        </button>

        {output && (
          <div className="mt-6 p-4 bg-zinc-50 border border-zinc-200 rounded-lg whitespace-pre-wrap text-zinc-900">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}