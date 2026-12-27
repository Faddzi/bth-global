import { text } from "@/lib/textfiles";

export const dynamic = "force-static";

const updated = new Date().toISOString().slice(0, 10);

export const GET = () =>
  text(`/* TEAM */
Developed & maintained by: seven72
Site: https://seven72.com?ref=bthglobal

/* SITE */
Owner: BTH Global
Last update: ${updated}
Language: English
Standards: HTML5, CSS3, WCAG 2.2 AA
Components: Next.js, React, Tailwind CSS
`);
