import { describe, it, expect } from "vitest";
import { SITE, waLink } from "./site";

describe("site config (unit)", () => {
  it("has the confirmed business facts", () => {
    expect(SITE.yearsExperience).toBe(10);
    expect(SITE.countriesServed).toBe(21);
  });
  it("whatsapp number is digits only (country code, no + or spaces)", () => {
    expect(SITE.whatsapp).toMatch(/^\d{10,15}$/);
  });
  it("waLink builds a wa.me URL and encodes the message", () => {
    const url = waLink("Hi & hello 100%");
    expect(url.startsWith(`https://wa.me/${SITE.whatsapp}?text=`)).toBe(true);
    expect(url).toContain(encodeURIComponent("Hi & hello 100%"));
  });
  it("waLink falls back to the default message", () => {
    expect(waLink()).toContain(encodeURIComponent(SITE.waMessage));
  });
});
