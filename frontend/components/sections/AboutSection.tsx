import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

const ABOUT_CARDS = [
  {
    title: "100% Authentic",
    description:
      "Original products sourced from authorized channels with verifiable scratch QR codes.",
    icon: ShieldCheck,
    highlighted: false,
  },
  {
    title: "Same-Day Support",
    description:
      "Quick replies on WhatsApp & 30–60 mins express courier dispatch across all Chennai pin codes.",
    icon: Zap,
    highlighted: false,
  },
  {
    title: "Curated Range",
    description:
      "Best-selling devices & rich imported flavors, always in stock and ready to ship in Chennai.",
    icon: CheckCircle2,
    highlighted: true,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              About Us
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">
              Vape Shop Chennai – Premium Vapes,{" "}
              <span className="text-yellow-400">Pods &amp; E-Liquids</span>
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              <p>
                Welcome to{" "}
                <strong className="font-semibold text-white">
                  Vape Shop Chennai
                </strong>
                , a premier destination for adult customers looking for a curated
                range of vape products, disposable vapes, pod systems, and
                e-liquids in Chennai. We focus on genuine products, clear
                product information, verified scannable authentication, and
                responsive customer support.
              </p>
              <p>
                Our collection includes popular international brands such as{" "}
                <strong className="font-semibold text-white">
                  Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty
                  Bolt, iGET, and Pod Salt
                </strong>
                . Whether you are searching for disposable vapes in Chennai,
                refillable vape pods, nicotine salts, or replacement coils, our
                range makes product discovery simple and convenient.
              </p>
              <p>
                We serve customers across Chennai—including{" "}
                <strong className="font-semibold text-white">
                  T. Nagar, Anna Nagar, Adyar, Velachery, Nungambakkam, Mylapore,
                  OMR, ECR, and Porur
                </strong>
                —with fast same-day local delivery (within 30–60 mins) and
                secure discreet packaging.
              </p>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="space-y-4 lg:col-span-5">
            {ABOUT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`flex items-start gap-4 rounded-2xl border p-5 transition ${
                    card.highlighted
                      ? "border-yellow-400/70 bg-zinc-900 shadow-[0_0_24px_rgba(250,204,21,0.1)]"
                      : "border-zinc-800 bg-zinc-900/80 hover:border-yellow-400/40"
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow-400/35 bg-yellow-400/15 text-yellow-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
