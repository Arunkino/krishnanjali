import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { SITE, SOCIAL, whatsappLink } from "@/lib/site";

const academyLinks = [
  { href: "/academy", label: "Academy" },
  { href: "/academy#legacy", label: "Our Legacy" },
  { href: "/academy/director", label: "Director" },
  { href: "/academy/art-forms", label: "Art Forms" },
  { href: "/academy/branches", label: "Branches" },
  { href: "/academy/gallery", label: "Gallery" },
  { href: "/academy/admissions", label: "Admissions" },
];

const collectionsLinks = [
  { href: "/collections", label: "Collections" },
  { href: "/collections/costumes", label: "Costumes" },
  { href: "/collections/jewellery", label: "Jewellery" },
  { href: "/collections/bridal", label: "Bridal" },
  { href: "/collections/rental", label: "Rental" },
];

const socialLinks = [
  { href: SOCIAL.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL.youtube, label: "YouTube", Icon: YoutubeIcon },
  { href: SOCIAL.facebook, label: "Facebook", Icon: FacebookIcon },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-maroon-900 text-gold-100 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0 mt-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #5e0f0f 0%, #3a0808 70%, #1a0606 100%)",
        }}
      />

      {/* Top divider */}
      <div className="relative pt-6">
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-5">
            <Link
              href="/"
              className="font-display text-3xl sm:text-4xl tracking-wide text-gold-300 hover:text-gold-200 transition-colors"
            >
              Krishnanjali
            </Link>
            <p className="mt-4 font-display italic text-gold-100/75 text-base sm:text-lg leading-relaxed max-w-sm">
              {SITE.tagline}
            </p>
            <p className="mt-6 text-[12.5px] text-gold-100/60 leading-relaxed max-w-sm">
              {SITE.headquartersAddress}
            </p>
            <p className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold-300/55">
              Reg. {SITE.academyRegNo}
            </p>
          </div>

          {/* Academy column */}
          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300/70">
              Academy
            </p>
            <ul className="mt-5 space-y-3">
              {academyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14px] text-gold-100/75 hover:text-gold-200 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections column */}
          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300/70">
              Collections
            </p>
            <ul className="mt-5 space-y-3">
              {collectionsLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14px] text-gold-100/75 hover:text-gold-200 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300/70">
              Contact
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="text-[14px] text-gold-100/75 hover:text-gold-200 transition-colors"
                >
                  Visit & enquire →
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[14px] text-gold-100/75 hover:text-gold-200 transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hi Krishnanjali")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] text-gold-200 hover:text-gold-100 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                  WhatsApp us
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 text-gold-200 hover:bg-gold-400/15 hover:border-gold-400/60 transition-colors"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-14 pt-6 border-t border-gold-400/15 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center sm:justify-between">
          <p className="text-[11px] sm:text-[12px] text-gold-100/55 leading-relaxed">
            © {SITE.copyrightStartYear}–{currentYear} {SITE.academyName}. All
            rights reserved.
          </p>
          <p className="text-[11px] tracking-[0.25em] uppercase text-gold-300/45">
            Kunnamkulam · Kerala · India
          </p>
        </div>
      </div>
    </footer>
  );
}
