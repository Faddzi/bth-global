import { llms, text } from "@/lib/textfiles";

export const dynamic = "force-static";

export const GET = () => text(llms(false));
