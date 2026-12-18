"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { CHENNAI_HUBS } from "@/data/content";

export function ContactFormClient({ initialArea }: { initialArea?: string }) {
  const defaultArea =
    CHENNAI_HUBS.find((h) => h.name === initialArea)?.name ??
    CHENNAI_HUBS[0].name;

  const [name, setName] = useState("");
  const [area, setArea] = useState(defaultArea);
  const [query, setQuery] = useState("");
  const [preparedMsg, setPreparedMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selectedHub = CHENNAI_HUBS.find((h) => h.name === area);
    const message = [
      `Hi Vape Shop Chennai,`,
      name.trim() ? `Name: ${name.trim()}` : null,
      `Delivery Area: ${area} (${selectedHub?.eta ?? "30–60 Minutes"})`,
      query.trim() ? `Inquiry: ${query.trim()}` : `Inquiry: Stock & express delivery check`,
    ]
      .filter(Boolean)
      .join("\n");

    setPreparedMsg(message);
    const liveEl = document.querySelector("[data-phone]");
    const liveDigits = (liveEl?.textContent || "").replace(/\D/g, "");
    const activeWa = liveDigits.length === 10 ? `91${liveDigits}` : liveDigits.length >= 11 ? liveDigits : "919358279628";
    const url = `https://wa.me/${activeWa}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 sm:p-8">
      <h2 className="text-xl font-black text-white sm:text-2xl">
        Quick Order &amp; Inquiry
      </h2>
      <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">
        Fill in your Chennai area and device query to generate a ready WhatsApp
        order message.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold text-zinc-200"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          />
        </div>

        <div>
          <label
            htmlFor="contact-area"
            className="block text-xs font-bold text-zinc-200"
          >
            Chennai Delivery Area
          </label>
          <select
            id="contact-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          >
            {CHENNAI_HUBS.map((hub) => (
              <option key={hub.slug} value={hub.name}>
                {hub.name} ({hub.eta})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-query"
            className="block text-xs font-bold text-zinc-200"
          >
            Product / Question
          </label>
          <textarea
            id="contact-query"
            rows={4}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Elfbar BC5000 Grape Energy or iGET 10000 Puffs availability..."
            className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-extrabold text-zinc-950 shadow-[0_0_24px_rgba(250,204,21,0.25)] transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Prepare WhatsApp Inquiry
        </button>
      </form>

      {preparedMsg && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-yellow-400/40 bg-yellow-400/10 p-4 text-xs text-zinc-200"
        >
          <p className="font-bold text-yellow-400">
            Ready WhatsApp Inquiry Message:
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-zinc-200">
            {preparedMsg}
          </pre>
        </div>
      )}
    </div>
  );
}
