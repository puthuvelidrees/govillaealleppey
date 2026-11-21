import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const UPDATED = "21 November 2026";

function PolicyShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <Layout>
      <section className="pt-32 pb-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">{eyebrow}</p>
          <h1 className="font-display text-4xl md:text-5xl text-primary mb-3">{title}</h1>
          <p className="text-sm text-muted-foreground mb-10">Last updated: {UPDATED}</p>
          <div className="space-y-8 text-foreground/85 leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-primary [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-gold [&_a]:underline">
            {children}
          </div>
        </div>
      </section>
    </Layout>
  );
}

const Contact = () => (
  <section>
    <h2>Contact us</h2>
    <p>
      {BUSINESS_INFO.name} — call or WhatsApp{" "}
      <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}>{BUSINESS_INFO.phoneFormatted}</a>, or visit our <Link to="/contact">contact page</Link>.
    </p>
  </section>
);

export function CancellationPage() {
  return (
    <PolicyShell eyebrow="Bookings" title="Cancellation & Refund Policy">
      <section>
        <h2>Advance payment</h2>
        <p>Online bookings are held with an advance of ₹500 per hour of the ride, paid by UPI. The balance is paid at the boarding point. A booking is confirmed only after we verify the advance.</p>
      </section>
      <section>
        <h2>Cancelling your ride</h2>
        <ul>
          <li>Cancel 24 hours or more before departure: full refund of the advance.</li>
          <li>Cancel less than 24 hours before departure, or no-show: the advance is not refunded.</li>
        </ul>
      </section>
      <section>
        <h2>Changing your date</h2>
        <p>You can move your booking to another available date or time free of charge. Contact us on WhatsApp or phone with your booking ID (GV-XXXXXX).</p>
      </section>
      <section>
        <h2>Weather and safety</h2>
        <p>If we cancel a ride because of heavy rain, flooding or an official safety advisory, you can choose a new date or receive a full refund of the advance.</p>
      </section>
      <section>
        <h2>How refunds are paid</h2>
        <p>Approved refunds are sent back by UPI to the account used for the advance, usually within 5–7 working days.</p>
      </section>
      <Contact />
    </PolicyShell>
  );
}

export function TermsPage() {
  return (
    <PolicyShell eyebrow="Legal" title="Terms & Conditions">
      <section>
        <h2>Bookings</h2>
        <ul>
          <li>Prices are per boat, not per person, for up to 7 guests.</li>
          <li>An online booking stays pending until we verify the UPI advance; then it is confirmed.</li>
          <li>Please arrive at the boarding point 10 minutes before departure. Late arrival may shorten your ride.</li>
          <li>Cancellations and date changes follow our <Link to="/cancellation-policy">Cancellation & Refund Policy</Link>.</li>
        </ul>
      </section>
      <section>
        <h2>Safety on board</h2>
        <ul>
          <li>Lifejackets are provided for all guests and children must wear them.</li>
          <li>Alcohol and illegal substances are not permitted on board.</li>
          <li>Follow the boatman's instructions at all times. We may end a ride early if guests behave unsafely.</li>
        </ul>
      </section>
      <section>
        <h2>Routes and timing</h2>
        <p>Routes can change because of water levels, weather or canal traffic. We will always offer a safe alternative of similar length.</p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>Guests are responsible for their personal belongings. Please keep phones and cameras secure near the water.</p>
      </section>
      <Contact />
    </PolicyShell>
  );
}

export function PrivacyPage() {
  return (
    <PolicyShell eyebrow="Legal" title="Privacy Policy">
      <section>
        <h2>What we collect when you book</h2>
        <p>Your name, phone number, travel date, time, package, number of guests and the UPI transaction number (UTR) you enter. We use these only to manage your booking and contact you about it. We never sell your details.</p>
        <p>Our public availability page shows only booked time slots — never names or phone numbers.</p>
      </section>
      <section>
        <h2>WhatsApp and phone</h2>
        <p>If you message or call us, WhatsApp (Meta) or your phone network handles that conversation under their own privacy terms.</p>
      </section>
      <section>
        <h2>Website analytics</h2>
        <p>We use Google Analytics, which sets cookies to count visits and see which pages and buttons (such as WhatsApp, call and package links) are used. Google receives this data. We never send your name, phone number or messages to analytics.</p>
        <p>We also use Lovable's visitor analytics. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks. Detailed data is kept for 90 days and daily summaries for a year. These are recorded for every visitor. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
      </section>
      <section>
        <h2>Google Reviews widget</h2>
        <p>Our reviews section is provided by Elfsight, which loads Google review content and may receive your browser's technical details when it loads.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>Ask us at any time to see, correct or delete your booking details.</p>
      </section>
      <Contact />
    </PolicyShell>
  );
}
