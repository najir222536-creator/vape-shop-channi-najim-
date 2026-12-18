import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, SEO_CONFIG } from "@/config/seo";

export function ContactSection() {
  const waText = "Hi Vape Shop Chennai, I want to place an express order in Chennai.";
  const whatsappHref = buildWhatsAppUrl(waText);

  return (
    <section
      id="contact"
      className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-yellow-400/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-7 sm:p-10 shadow-[0_0_40px_rgba(250,204,21,0.08)]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-yellow-400">
                Express Dispatch Desk
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Ready for 30–60 Min Delivery in{" "}
                <span className="text-yellow-400">Chennai</span>?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Message our Chennai dispatch desk on WhatsApp with your locality
                or landmark and device choice. Pay via UPI on delivery or cash
                after verifying your seal.
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                  {SEO_CONFIG.deliveryHours}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                  All Chennai Localities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-4 w-4 text-yellow-400"
                    aria-hidden="true"
                  />
                  Strictly 21+ Adults Only
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={whatsappHref}
                data-whatsapp-link=""
                data-whatsapp-text={waText}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-4 text-sm font-extrabold text-zinc-950 shadow-[0_0_24px_rgba(250,204,21,0.28)] transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 lg:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order Now on WhatsApp
              </a>
              <a
                href={`tel:${SEO_CONFIG.businessPhone}`}
                data-phone-link=""
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-yellow-400/60 hover:text-yellow-400 lg:w-auto"
              >
                <Phone className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
                Call: <span data-phone="">{SEO_CONFIG.displayPhone}</span>
              </a>
              <p className="text-center text-[11px] text-zinc-400 lg:text-right">
                Plain discreet packaging • Zero hidden charges
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
