import { CheckCircle2, Clock, HelpCircle, PackageCheck, ShieldCheck } from "lucide-react";
import { FAQS } from "@/config/seo";

const QUALITY_PILLARS = [
  {
    title: "100% Genuine Guaranteed",
    description:
      "Scan the security hologram scratch sticker on every product package directly on brand official websites.",
    icon: ShieldCheck,
  },
  {
    title: "30-60 Mins Express Delivery",
    description:
      "Our express courier network delivers straight to your doorstep across Chennai in 30 to 60 minutes.",
    icon: Clock,
  },
  {
    title: "100% Discreet Packaging",
    description:
      "Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect privacy.",
    icon: PackageCheck,
  },
];

export function WhyChooseAndFaq() {
  return (
    <>
      {/* Why Choose Us */}
      <section className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              Unmatched Quality
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-4xl">
              Why We Are Chennai&apos;s #1 Choice
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
              Every single piece is backed by our zero-counterfeit guarantee and
              genuine QR verification.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {QUALITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 transition hover:border-yellow-400/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-400/35 bg-yellow-400/15 text-yellow-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3.5 py-1 text-xs font-bold text-yellow-400">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Got Questions?
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Details regarding ordering, authentic products, and same-day
              delivery in Chennai.
            </p>
          </div>

          <div className="mt-9 space-y-4">
            {FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 sm:p-6 transition hover:border-yellow-400/40"
              >
                <h3 className="flex items-start gap-3 text-base font-extrabold text-white sm:text-lg">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2.5 pl-8 text-sm leading-relaxed text-zinc-300">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
