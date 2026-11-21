import { defineMcp } from "@lovable.dev/mcp-js";
import listTours from "./tools/list-tours";
import businessContact from "./tools/business-contact";

export default defineMcp({
  name: "govillage",
  title: "Govillage",
  version: "1.0.0",
  instructions: "Read-only public tour catalog and business contact information for GoVillage Alleppey. Prices are per boat. These tools do not confirm availability, create bookings, process payments, or expose guest/admin data. Use the package links for the existing booking flow.",
  tools: [listTours, businessContact],
});