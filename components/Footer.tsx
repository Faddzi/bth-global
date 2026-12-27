import Link from "next/link";
import { catalog, withBase } from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 text-white/80 lg:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-14 md:grid-cols-[1.2fr_2fr] md:px-8 md:py-20">
        <div>
          <img src={withBase("/brand/logo-lockup-white.png")} alt="BTH Global" width={563} height={120} loading="lazy" className="h-10 w-auto" />
          <p className="mt-4 text-sm tracking-[0.18em] text-white/60">MANUFACTURERS &amp; EXPORTERS</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <h2 className="text-sm font-medium text-white">Products</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {catalog.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}/`} className="hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-medium text-white">Company</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about/" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Send an enquiry
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-white">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-6 text-sm text-white/60 sm:flex-row sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} BTH Global</p>
          <p>
            Developed &amp; maintained by{" "}
            <a href="https://seven72.com/?ref=bthglobal" className="underline underline-offset-2 hover:text-white">
              seven72.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
