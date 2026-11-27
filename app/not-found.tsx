import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <h1 className="font-display text-5xl font-semibold md:text-7xl">Page not found</h1>
      <p className="mt-4 max-w-lg text-lg text-muted">This page doesn&apos;t exist or has moved. Browse our products or send us an enquiry.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="bg-teal-deep px-6 py-3.5 font-medium text-white hover:bg-ink">
          Go to the home page
        </Link>
        <Link href="/contact/" className="border border-ink px-6 py-3.5 font-medium hover:bg-ink hover:text-white">
          Send an enquiry
        </Link>
      </div>
    </section>
  );
}
