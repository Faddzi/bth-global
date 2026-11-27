import Link from "next/link";

// Sticky on phones. Call and WhatsApp buttons get added here once the numbers are confirmed.
export default function MobileEnquiryBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 lg:hidden">
      <Link href="/contact/" className="block bg-teal-deep py-3.5 text-center text-base font-medium text-white">
        Send an enquiry
      </Link>
    </div>
  );
}
