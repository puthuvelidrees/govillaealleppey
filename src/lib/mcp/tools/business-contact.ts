import { defineTool } from "@lovable.dev/mcp-js";
import { BUSINESS_INFO, getFullAddress } from "../../businessInfo";

export default defineTool({
  name: "get_business_contact",
  title: "Get public business contact",
  description: "Read the public business phone, email, address, operating hours and directions for tour enquiries.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: `${BUSINESS_INFO.name}: ${BUSINESS_INFO.phone}; ${BUSINESS_INFO.email}. ${getFullAddress()}. Open ${BUSINESS_INFO.hours.daily}.` }],
    structuredContent: {
      name: BUSINESS_INFO.name,
      phone: BUSINESS_INFO.phone,
      email: BUSINESS_INFO.email,
      address: getFullAddress(),
      hours: BUSINESS_INFO.hours.daily,
      directionsUrl: BUSINESS_INFO.maps.shortUrl,
      website: "https://govillagealleppey.com",
    },
  }),
});