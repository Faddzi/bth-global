import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How BTH Global handles the details you send through the enquiry form: what we collect, how we use it and your choices.",
  path: "/privacy/",
});

const sections: [string, React.ReactNode][] = [
  [
    "What we collect",
    <>
      When you send an enquiry we receive what you type into the form: your name, company, email address, phone number, and any details, message
      or files you add. We don't ask for anything else.
    </>,
  ],
  [
    "How we use it",
    <>
      We use your details only to reply to your enquiry and to discuss and handle any order that follows. We don't sell your details or share them
      for marketing.
    </>,
  ],
  [
    "How it is sent and stored",
    <>
      The form sends your enquiry to us by email through our web host. We keep enquiries for as long as we need them to deal with your request and
      for our business records.
    </>,
  ],
  [
    "Cookies and tracking",
    <>This website doesn't use advertising or analytics cookies, and it doesn't track you across other sites.</>,
  ],
  [
    "Your choices",
    <>
      You can ask us to show you, correct or delete the details we hold about you. Send your request through the{" "}
      <Link href="/contact/" className="text-teal-deep underline underline-offset-4">
        enquiry form
      </Link>
      .
    </>,
  ],
];

export default function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 pt-14 md:px-8 md:pt-24">
      <h1 className="font-display text-5xl font-semibold leading-[1.02] md:text-7xl">Privacy</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted">This page explains what happens to the details you send us through this website.</p>
      <div className="mt-12 space-y-10">
        {sections.map(([h, body]) => (
          <div key={h} className="border-t border-line pt-6">
            <h2 className="font-display text-3xl font-semibold">{h}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
