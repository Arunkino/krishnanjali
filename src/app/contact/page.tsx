import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/shared/social-icons";
import { SITE, SOCIAL, whatsappLink } from "@/lib/site";
import { branches } from "@/lib/academy-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Krishnanjali Dance Academy — WhatsApp, phone, email, and our five branches across Thrissur, Kerala.",
};

const socialLinks = [
  { href: SOCIAL.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL.youtube, label: "YouTube", Icon: YoutubeIcon },
  { href: SOCIAL.facebook, label: "Facebook", Icon: FacebookIcon },
];

const mapEmbedUrl =
  "https://maps.google.com/maps?q=Kunnamkulam%2C%20Thrissur%2C%20Kerala&t=&z=13&ie=UTF8&iwloc=B&output=embed";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden bg-maroon-900 text-gold-50 pt-32 pb-20 sm:pt-36 sm:pb-24 px-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/85">
              Get in touch
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl text-gold-200 leading-[1]">
              Contact
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-8 max-w-xl font-display italic text-base sm:text-lg md:text-xl text-gold-100/85 leading-relaxed">
              On WhatsApp, on the phone, or in person at Kunnamkulam.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Primary CTAs */}
      <section className="bg-ivory pt-16 pb-12 sm:py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            {/* Big WhatsApp primary card */}
            <a
              href={whatsappLink("Hi Krishnanjali")}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden bg-maroon-900 text-gold-100 hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_30px_60px_-25px_rgba(58,8,8,0.5)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-65"
                style={{
                  background:
                    "radial-gradient(ellipse at 0% 0%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
                }}
              />
              <span aria-hidden="true" className="absolute top-0 left-0 h-5 w-5 border-t border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
              <span aria-hidden="true" className="absolute top-0 right-0 h-5 w-5 border-t border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
              <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />

              <div className="relative px-7 py-10 sm:px-12 sm:py-16 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 flex-none items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)] ring-2 ring-white/20">
                  <MessageCircle className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={2.2} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-gold-300/80">
                    Primary channel
                  </p>
                  <h2 className="font-display mt-2 text-3xl sm:text-4xl md:text-5xl text-gold-200 leading-tight">
                    Message us on WhatsApp.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-gold-100/70 leading-relaxed max-w-md">
                    {SITE.whatsappDisplay} — fastest reply for admissions,
                    costumes, and bridal enquiries.
                  </p>
                </div>
                <div className="hidden sm:inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold-300 group-hover:gap-3 transition-[gap] duration-500 flex-none">
                  Open chat
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          </FadeUp>

          {/* Phone + Email row */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <FadeUp delay={0.1}>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 bg-ivory border border-maroon-700/15 hover:border-maroon-700/40 transition-colors px-6 py-5 sm:px-7 sm:py-6"
              >
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-maroon-900/5 border border-maroon-700/20 text-maroon-700 group-hover:bg-maroon-900 group-hover:text-gold-200 transition-colors">
                  <Phone className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-maroon-700/55">
                    Phone
                  </p>
                  <p className="mt-1 font-display text-xl sm:text-2xl text-maroon-900 truncate">
                    {SITE.phone}
                  </p>
                </div>
              </a>
            </FadeUp>
            <FadeUp delay={0.15}>
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-center gap-4 bg-ivory border border-maroon-700/15 hover:border-maroon-700/40 transition-colors px-6 py-5 sm:px-7 sm:py-6"
              >
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-maroon-900/5 border border-maroon-700/20 text-maroon-700 group-hover:bg-maroon-900 group-hover:text-gold-200 transition-colors">
                  <Mail className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-maroon-700/55">
                    Email
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg text-maroon-900 truncate">
                    {SITE.email}
                  </p>
                </div>
              </a>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Map + HQ address */}
      <section className="bg-ivory py-12 sm:py-16 md:py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-center text-[11px] sm:text-xs tracking-[0.4em] uppercase text-maroon-700/55">
              Headquarters
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Kunnamkulam.
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 items-start">
            <FadeUp delay={0.15} className="md:col-span-3">
              <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-maroon-700/20 bg-maroon-900/5">
                <iframe
                  src={mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Krishnanjali Dance Academy — Kunnamkulam, Thrissur, Kerala"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.2} className="md:col-span-2">
              <div className="bg-maroon-900 text-gold-100 px-6 py-8 sm:px-8 sm:py-10 relative overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60"
                  style={{
                    background:
                      "radial-gradient(ellipse at 100% 0%, #5e0f0f 0%, #3a0808 70%, #1a0606 100%)",
                  }}
                />
                <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t border-l border-gold-500/45" />
                <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t border-r border-gold-500/45" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold-500/45" />
                <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold-500/45" />

                <div className="relative">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300/75">
                    Visit us
                  </p>
                  <h3 className="font-display mt-3 text-2xl sm:text-3xl text-gold-200 leading-tight">
                    Krishnanjali Mandir
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold-500/60" aria-hidden="true" />
                  <div className="mt-5 flex items-start gap-3 text-gold-100/85 leading-relaxed text-[14.5px]">
                    <MapPin className="mt-1 h-4 w-4 flex-none text-gold-300" strokeWidth={1.6} />
                    <p>
                      Pottanikkad Road, near the Town Hall, <br />
                      Kunnamkulam, Thrissur, Kerala
                      <span className="block text-gold-300/55 text-[13px] mt-1 tracking-wide">
                        PIN 680503
                      </span>
                    </p>
                  </div>
                  <p className="mt-7 text-[12.5px] sm:text-sm text-gold-100/65 leading-relaxed italic font-display">
                    Open for class hours and by appointment for bridal &
                    costume enquiries.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Social links */}
      <section className="bg-ivory py-12 sm:py-16 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <FadeUp>
            <p className="text-[11px] sm:text-xs tracking-[0.4em] uppercase text-maroon-700/55">
              Follow the practice
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl text-maroon-900">
              On social.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-8 flex justify-center gap-3 sm:gap-4">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-maroon-900 text-gold-200 border border-gold-400/25 hover:border-gold-400 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_15px_30px_-15px_rgba(58,8,8,0.4)]"
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:scale-110" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Branch quick links */}
      <section className="bg-ivory py-16 sm:py-20 md:py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-center text-[11px] sm:text-xs tracking-[0.4em] uppercase text-maroon-700/55">
              Find us nearer
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Our Branches
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-center mt-5 mx-auto max-w-xl text-sm sm:text-base text-ink/65 leading-relaxed">
              Five practice rooms across central Kerala. Tap a branch for full
              details, schedule, and direct WhatsApp.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {branches.map((b, i) => (
              <FadeUp key={b.slug} delay={0.05 * i}>
                <Link
                  href="/academy/branches"
                  className={cn(
                    "group flex items-center justify-between gap-3 bg-ivory border border-maroon-700/15 hover:border-maroon-700/45 px-5 py-4 sm:py-5 transition-all duration-300",
                    b.isHeadquarters && "sm:col-span-2 md:col-span-3 bg-maroon-900/[0.03] border-maroon-700/30",
                  )}
                >
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-maroon-700/55">
                      {b.isHeadquarters ? "Headquarters" : "Branch"}
                    </p>
                    <p className="font-display mt-1 text-xl sm:text-2xl text-maroon-900 truncate">
                      {b.name}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 flex-none text-maroon-700/55 group-hover:text-maroon-900 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
