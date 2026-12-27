import { text } from "@/lib/textfiles";

export const dynamic = "force-static";

// Permissions for automated agents and dataset crawlers (ai.txt convention).
export const GET = () =>
  text(`# ai.txt for bthglobalindia.com
# Our product pages, product photos and text may be read, summarised and cited,
# with a link back to the page they came from.

User-Agent: *
Allow: /
Disallow: /enquiry.php

# Site summary for language tools: https://bthglobalindia.com/llms.txt
# Full product list: https://bthglobalindia.com/llms-full.txt
`);
