import { describe, it, expect } from "bun:test";
import { breadcrumb } from "../src/lib/schema";
import { classifyLink } from "../src/lib/analytics";
import { packageEnquiryUrl } from "../src/lib/whatsapp";

describe("breadcrumbs", () => {
  it("uses absolute production URLs and 1-based positions", () => {
    const b = breadcrumb([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]);
    expect(b.itemListElement[1]).toEqual({ "@type": "ListItem", position: 2, name: "Blog", item: "https://govillagealleppey.com/blog" });
  });
});

describe("conversion tracking", () => {
  it("classifies WhatsApp, phone and package links", () => {
    expect(classifyLink("https://wa.me/919995519860")?.event).toBe("whatsapp_click");
    expect(classifyLink("https://api.whatsapp.com/send?phone=1")?.event).toBe("whatsapp_click");
    expect(classifyLink("tel:+919995519860")?.event).toBe("phone_click");
    expect(classifyLink("https://govillagealleppey.com/packages/sunset-boat-ride")).toEqual({ event: "package_cta_click", params: { package_slug: "sunset-boat-ride" } });
    expect(classifyLink("/about")).toBeNull();
  });
});

describe("WhatsApp enquiry", () => {
  it("names the package, date and guests", () => {
    const msg = decodeURIComponent(packageEnquiryUrl("Sunset Boat Ride Alleppey", "Dec 5", 3).split("text=")[1]);
    expect(msg).toContain("interested in the Sunset Boat Ride Alleppey Shikara ride");
    expect(msg).toContain("Preferred date: Dec 5");
    expect(msg).toContain("Number of guests: 3");
  });
});
