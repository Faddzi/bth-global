"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Sticky on phones. Hidden on the Contact page, where the form already is.
// Call and WhatsApp buttons get added here once the numbers are confirmed.
export default function MobileEnquiryBar() {
  const path = usePathname();
  if (path?.replace(/\/$/, "").endsWith("/contact")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 lg:hidden">
      <Link href="/contact/" className="block bg-teal-deep py-3.5 text-center text-base font-medium text-white">
        Send an enquiry
      </Link>
    </div>
  );
}
