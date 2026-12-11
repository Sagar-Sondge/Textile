import { describe, it, expect } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Products from "./Products";

const renderAt = (url = "/products") => render(<MemoryRouter initialEntries={[url]}><Products /></MemoryRouter>);

describe("Products page (integration)", () => {
  it("lists every fabric by default", () => {
    renderAt();
    expect(screen.getByText(/^21 fabrics$/i)).toBeInTheDocument();
  });
  it("opens on the right category from ?category=", () => {
    renderAt("/products?category=suitingFabrics");
    expect(screen.getByText(/^5 fabrics$/i)).toBeInTheDocument();
  });
  it("filters by category tab", async () => {
    const user = userEvent.setup(); renderAt();
    await user.click(screen.getByRole("tab", { name: /suiting/i }));
    expect(await screen.findByText(/^5 fabrics$/i)).toBeInTheDocument();
  });
  it("searches by name/composition", async () => {
    const user = userEvent.setup(); renderAt();
    await user.type(screen.getByRole("searchbox"), "linen");
    expect(await screen.findByText(/^1 fabric$/i)).toBeInTheDocument();
  });
  it("shows an empty state with a way forward", async () => {
    const user = userEvent.setup(); renderAt();
    await user.type(screen.getByRole("searchbox"), "zzzzzz");
    expect(await screen.findByText(/no fabric found/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /custom fabric/i })).toHaveAttribute("href", "/contact");
  });
  it("opens the quick-view with quote + WhatsApp links, and closes on Escape", async () => {
    const user = userEvent.setup(); renderAt();
    await user.click(screen.getByRole("button", { name: /oxford fabric.*view designs/i }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /request quote/i })).toHaveAttribute("href", "/contact?fabric=Oxford");
    expect(screen.getByRole("link", { name: /whatsapp enquiry/i }).getAttribute("href")).toContain("wa.me");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
  it("never renders a broken image: a missing photo falls back to a placeholder", async () => {
    renderAt("/products?category=suitingFabrics");
    const imgs = screen.getAllByRole("img");
    act(() => { imgs.forEach((img) => img.dispatchEvent(new Event("error"))); }); // .jpeg missing -> try .jpg
    act(() => { imgs.forEach((img) => img.dispatchEvent(new Event("error"))); }); // .jpg missing -> placeholder
    expect(await screen.findAllByText(/photo coming soon/i)).toHaveLength(5);
  });
});
