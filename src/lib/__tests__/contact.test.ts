import { describe, expect, it } from "vitest";
import { CLINIC, mapsLink, telLink, wazeLink, whatsappLink } from "../contact";

describe("contacts of the clinic", () => {
  it("opens WhatsApp on the number with the country code, digits only", () => {
    expect(whatsappLink()).toBe("https://wa.me/972585247065");
  });

  it("puts a ready message into WhatsApp, encoded", () => {
    const link = whatsappLink("שלום דמיטרי, אשמח לקבוע תור\nПривет");
    const url = new URL(link);
    expect(url.origin + url.pathname).toBe("https://wa.me/972585247065");
    expect(url.searchParams.get("text")).toBe("שלום דמיטרי, אשמח לקבוע תור\nПривет");
    expect(link).not.toMatch(/\s/);
  });

  it("calls the number in the international form", () => {
    expect(telLink()).toBe("tel:+972585247065");
  });

  it("shows the number the way it is written in Israel", () => {
    expect(CLINIC.phone.display).toBe("058-524-7065");
  });

  it("finds the clinic on Google Maps and in Waze by its address", () => {
    expect(new URL(mapsLink()).searchParams.get("query")).toBe(CLINIC.address.query);
    expect(new URL(wazeLink()).searchParams.get("q")).toBe(CLINIC.address.query);
  });
});
