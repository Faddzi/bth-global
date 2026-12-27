"use client";

import { useEffect, useRef, useState } from "react";
import { catalog, withBase } from "@/lib/catalog";

const MAX_FILES = 5;
const MAX_MB = 5;
const ACCEPT = ".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx";
const staging = process.env.NEXT_PUBLIC_STAGING === "1";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

const field = "mt-2 block w-full border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-teal-deep";
const label = "block text-[15px] font-medium";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState("");
  const [fileError, setFileError] = useState("");
  const started = useRef(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  // /contact/?category=fabrics preselects a category (links from product pages).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("category");
    const p = q.get("product");
    if (p) setProducts(p.slice(0, 300));
    const match = catalog.find((x) => x.slug === c);
    if (match) setCategory(match.name);
  }, []);

  useEffect(() => {
    if (status.kind === "sent" || status.kind === "error") statusRef.current?.focus();
  }, [status.kind]);

  function checkFiles(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    let msg = "";
    if (files.length > MAX_FILES) msg = `Please attach up to ${MAX_FILES} files.`;
    else if (files.some((f) => f.size > MAX_MB * 1024 * 1024)) msg = `Each file must be under ${MAX_MB} MB.`;
    input.setCustomValidity(msg);
    setFileError(msg);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (staging) {
      setStatus({ kind: "error", message: "This is the preview site, so the form can't send yet. It will work once the site is live." });
      return;
    }
    const data = new FormData(form);
    data.set("elapsed", String(Math.round((Date.now() - started.current) / 1000)));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(withBase("/enquiry.php"), { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        form.reset();
        setCategory("");
        setProducts("");
        setStatus({ kind: "sent" });
      } else {
        setStatus({ kind: "error", message: json.error || "Your enquiry could not be sent. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Your enquiry could not be sent. Check your connection and try again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="self-start border-t-2 border-teal-deep bg-white p-8 md:p-10">
        <h2 className="font-display text-4xl font-semibold">Thank you</h2>
        <p className="mt-4 text-lg text-muted">Your enquiry has been sent. We will be in touch.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-8 border border-ink px-6 py-3.5 font-medium hover:bg-ink hover:text-white">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} encType="multipart/form-data" className="grid gap-6 self-start bg-white p-6 sm:grid-cols-2 md:p-10" aria-describedby="req-note">
      <p id="req-note" className="text-[15px] text-muted sm:col-span-2">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div>
        <label htmlFor="f-name" className={label}>Name <span aria-hidden="true">*</span></label>
        <input id="f-name" name="name" required autoComplete="name" maxLength={100} className={field} />
      </div>
      <div>
        <label htmlFor="f-company" className={label}>Company <span aria-hidden="true">*</span></label>
        <input id="f-company" name="company" required autoComplete="organization" maxLength={150} className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>Email <span aria-hidden="true">*</span></label>
        <input id="f-email" name="email" type="email" required autoComplete="email" maxLength={150} className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>Phone <span aria-hidden="true">*</span></label>
        <input id="f-phone" name="phone" type="tel" required autoComplete="tel" maxLength={40} pattern="[0-9+()\-. ]{6,40}" className={field} />
      </div>

      <div>
        <label htmlFor="f-category" className={label}>Category</label>
        <select id="f-category" name="category" value={category} onChange={(e) => setCategory(e.target.value)} className={`${field} appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2323292d' stroke-width='1.6'/%3E%3C/svg%3E\")" }}>
          <option value="">Choose a category</option>
          {catalog.map((c) => (
            <option key={c.slug} value={c.name}>{c.name}</option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="f-country" className={label}>Country and city</label>
        <input id="f-country" name="location" autoComplete="country-name" maxLength={100} className={field} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="f-products" className={label}>Products</label>
        <input id="f-products" name="products" value={products} onChange={(e) => setProducts(e.target.value)} maxLength={300} placeholder="For example: cotton spandex fabric, reversible leather belts" className={field} />
      </div>
      <div>
        <label htmlFor="f-qty" className={label}>Quantity</label>
        <input id="f-qty" name="quantity" maxLength={100} className={field} />
      </div>
      <div>
        <label htmlFor="f-date" className={label}>Target date</label>
        <input id="f-date" name="target_date" type="date" className={field} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>Message</label>
        <textarea id="f-message" name="message" rows={6} maxLength={5000} className={field} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="f-files" className={label}>Attachments</label>
        <p id="f-files-hint" className="mt-1 text-[15px] text-muted">
          Up to {MAX_FILES} files, {MAX_MB} MB each. Images, PDF, Word or Excel.
        </p>
        <input
          id="f-files"
          name="files[]"
          type="file"
          multiple
          accept={ACCEPT}
          aria-describedby={fileError ? "f-files-hint f-files-err" : "f-files-hint"}
          onChange={(e) => checkFiles(e.currentTarget)}
          className="mt-3 block w-full text-[15px] text-muted file:mr-4 file:cursor-pointer file:border file:border-ink file:bg-paper file:px-5 file:py-2.5 file:text-[15px] file:font-medium file:text-ink hover:file:bg-sand"
        />
        {fileError && (
          <p id="f-files-err" className="mt-2 text-[15px] text-[#a12b2b]">{fileError}</p>
        )}
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        {status.kind === "error" && (
          <div ref={statusRef} tabIndex={-1} role="alert" className="mb-6 border-l-4 border-[#a12b2b] bg-[#fbeeee] px-4 py-3 text-[16px] text-[#7a1f1f]">
            {status.message}
          </div>
        )}
        <p className="mb-5 text-[15px] text-muted">
          We use your details only to reply to your enquiry. See our{" "}
          <a href={withBase("/privacy/")} className="text-teal-deep underline underline-offset-4">privacy page</a>.
        </p>
        <button type="submit" disabled={status.kind === "sending"} className="w-full bg-teal-deep px-8 py-4 text-base font-medium text-white hover:bg-ink disabled:opacity-60 sm:w-auto">
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
