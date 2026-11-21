import { defineTool } from "@lovable.dev/mcp-js";
import { publicTourCatalog } from "../../public-tour-catalog";

export default defineTool({
  name: "list_tours",
  title: "List public tour packages",
  description: "Read public Shikara tour prices, durations, passenger limits, inclusions and package links; this does not check availability.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: "Public tour catalog. Prices are per boat. Availability and booking confirmation require the existing booking flow." }],
    structuredContent: { tours: publicTourCatalog() },
  }),
});