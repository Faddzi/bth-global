import type { ElementType, ReactNode } from "react";

// Wraps copy written by us that the client hasn't approved yet.
// On the staging site it shows a "DRAFT" tag. List every use in docs/LOG.md.
export default function Draft({ as: Tag = "span", children, className }: { as?: ElementType; children: ReactNode; className?: string }) {
  return (
    <Tag data-draft="" className={`block ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
