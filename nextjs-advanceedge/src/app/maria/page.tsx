import type { Metadata } from "next";
import Image from "next/image";
import GhlBookingCalendar from "@/components/forms/GhlBookingCalendar";

/**
 * Maria's GHL calendar ID.
 * Until Maria's own calendar is added, this page uses the main AdvanceEdge
 * calendar. To switch: in GHL go to Calendars → Calendar Settings → Maria's
 * calendar → Embed code, copy the ID after /widget/booking/ and paste it here.
 */
const MARIA_CALENDAR_ID = "a4aPXaMh5FTLFBclm6Gf";

const TITLE = "Book a Call with Maria | AdvanceEdge";
const DESCRIPTION =
  "Pick a time that works for you and book a call with Maria from the AdvanceEdge team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/maria" },
  // Personal booking link shared directly, so keep it out of search results.
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/maria",
    type: "website",
    siteName: "AdvanceEdge",
    locale: "en_US",
    // Link preview image for WhatsApp, LinkedIn, Facebook, etc.
    // Square photo so WhatsApp shows Maria's face in the thumbnail.
    // Give a changed image a new file name so apps fetch it fresh.
    images: [
      {
        url: "https://www.advanceedgellc.com/team/maria-share.jpg",
        width: 600,
        height: 600,
        alt: "Maria from AdvanceEdge",
        type: "image/jpeg",
      },
    ],
  },
  // This page only: Maria's photo as the browser tab icon and home-screen icon.
  // Every other page keeps the AdvanceEdge icon from layout.tsx.
  icons: {
    icon: [{ url: "/team/maria-icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/team/maria-apple-icon.png", sizes: "180x180" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://www.advanceedgellc.com/team/maria-share.jpg"],
  },
};

export default function BookACallMariaPage() {
  return (
    <main className="min-h-screen bg-[#050811] text-white">
      {/* Hero */}
      <section className="flex min-h-[320px] items-center border-b border-white/5 bg-[#050811] md:min-h-[400px]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 pb-12 pt-36 sm:flex-row sm:items-center sm:gap-10 md:pb-16 md:pt-40">
          {/* Maria's photo */}
          <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-full ring-4 ring-[#FF9A28]/70 ring-offset-4 ring-offset-[#050811] sm:h-40 sm:w-40 md:h-48 md:w-48">
            <Image
              src="/team/maria.webp"
              alt="Maria from AdvanceEdge"
              fill
              priority
              sizes="(min-width: 768px) 192px, (min-width: 640px) 160px, 128px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-3 font-dm text-sm font-semibold uppercase tracking-widest text-[#FF9A28]">
              AdvanceEdge
            </p>
            <h1 className="mb-4 font-marcellus text-4xl md:text-5xl lg:text-6xl">
              Book a Call with Maria
            </h1>
            <p className="max-w-2xl font-dm text-lg text-gray-300 md:text-xl">
              Choose a day and time below. You&apos;ll get a confirmation email
              with the meeting details as soon as your call is booked.
            </p>
          </div>
        </div>
      </section>

      {/* Booking calendar */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 md:py-16">
          <div className="overflow-hidden rounded-2xl bg-white">
            <GhlBookingCalendar
              calendarId={MARIA_CALENDAR_ID}
              iframeId={`${MARIA_CALENDAR_ID}_maria`}
            />
          </div>
        </div>
      </section>

      {/* Backup contact */}
      <section className="border-t border-white/5 bg-[#050811]">
        <div className="mx-auto max-w-5xl px-4 py-12 font-dm md:py-16">
          <h2 className="mb-3 font-marcellus text-2xl md:text-3xl">
            Can&apos;t find a time that works?
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-300">
            Call{" "}
            <a
              href="tel:+18329377738"
              aria-label="Call AdvanceEdge at 832-937-7738"
              className="text-[#FF9A28] hover:underline"
            >
              832-937-7738
            </a>{" "}
            or email{" "}
            <a
              href="mailto:info@advanceedgellc.com"
              className="text-[#FF9A28] hover:underline"
            >
              info@advanceedgellc.com
            </a>{" "}
            and we&apos;ll set up a call with Maria directly.
          </p>
        </div>
      </section>
    </main>
  );
}