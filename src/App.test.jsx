import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const open = (path) => { window.history.pushState({}, "", path); return render(<App />); };

describe("App routing + shell (integration)", () => {
  it("home renders the new sections and counters reach their values", async () => {
    open("/");
    expect(screen.getByRole("heading", { name: /fabrics built around your requirement/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /your design, our weave/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /from enquiry to delivery/i })).toBeInTheDocument();
    expect((await screen.findAllByText("21", {}, { timeout: 5000 })).length).toBeGreaterThan(0);
  });
  it("navbar has a Get Quote button and a WhatsApp button is always present", () => {
    open("/");
    expect(screen.getAllByRole("link", { name: /get (a )?quote/i }).length).toBeGreaterThan(0);
    expect(document.querySelector('a[href^="https://wa.me/"]')).toBeTruthy();
  });
  it("navigates Home -> Products from the navbar", async () => {
    const user = userEvent.setup(); open("/");
    await user.click(screen.getAllByRole("link", { name: /^products$/i })[0]);
    expect(await screen.findByRole("heading", { name: /shirting & suiting/i }, { timeout: 4000 })).toBeInTheDocument();
  });
  it.each([
    ["/about", /fabrics for the world/i],
    ["/contact", /tell us what you need/i],
    ["/products", /shirting & suiting/i],
  ])("route %s renders its page", async (path, heading) => {
    open(path);
    expect(await screen.findByRole("heading", { name: heading }, { timeout: 4000 })).toBeInTheDocument();
  });
  it("unknown URLs show the 404 page with a way back", async () => {
    open("/does-not-exist");
    expect(await screen.findByRole("heading", { name: /page not found/i }, { timeout: 4000 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute("href", "/");
  });
});
