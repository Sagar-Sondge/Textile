import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const send = vi.hoisted(() => vi.fn());
vi.mock("@emailjs/browser", () => ({ default: { send } }));

import Contact, { validate } from "./Contact";

const base = { name: "Ravi", email: "ravi@x.com", phone: "+971501234567", country: "UAE", message: "Need 5000m poplin" };
const renderContact = (url = "/contact") => render(<MemoryRouter initialEntries={[url]}><Contact /></MemoryRouter>);

async function fillValid(user) {
  await user.type(screen.getByLabelText(/^name/i), base.name);
  await user.type(screen.getByLabelText(/^email/i), base.email);
  await user.type(screen.getByLabelText(/phone/i), base.phone);
  await user.type(screen.getByLabelText(/^country/i), base.country);
  await user.type(screen.getByLabelText(/^message/i), base.message);
}

describe("validate() (unit)", () => {
  const empty = { name: "", email: "", phone: "", country: "", message: "" };
  it("flags all required fields when empty", () => {
    expect(Object.keys(validate(empty)).sort()).toEqual(["country", "email", "message", "name", "phone"]);
  });
  it("rejects a bad email and a short phone", () => {
    const e = validate({ ...base, email: "nope", phone: "123" });
    expect(e.email).toBeTruthy(); expect(e.phone).toBeTruthy();
  });
  it("passes a valid form", () => { expect(validate(base)).toEqual({}); });
});

describe("Contact form (integration)", () => {
  beforeEach(() => { send.mockReset(); vi.unstubAllEnvs(); });

  it("shows inline errors and does not submit when empty", async () => {
    const user = userEvent.setup(); renderContact();
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(send).not.toHaveBeenCalled();
  });

  it("prefills the fabric from ?fabric=", () => {
    renderContact("/contact?fabric=Oxford");
    expect(screen.getByLabelText(/^fabric/i)).toHaveValue("Oxford");
  });

  it("falls back to WhatsApp when EmailJS is not configured", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup(); renderContact(); await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    expect(await screen.findByText(/continue on whatsapp/i)).toBeInTheDocument();
    expect(open).toHaveBeenCalledWith(expect.stringContaining("https://wa.me/"), "_blank", "noopener");
    expect(send).not.toHaveBeenCalled();
  });

  it("sends through EmailJS when configured", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "svc"); vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "tpl"); vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "key");
    send.mockResolvedValue({ status: 200 });
    const user = userEvent.setup(); renderContact("/contact?fabric=Poplin"); await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    expect(await screen.findByText(/enquiry sent/i)).toBeInTheDocument();
    expect(send).toHaveBeenCalledWith("svc", "tpl", expect.objectContaining({ from_name: "Ravi", fabric: "Poplin", from_email: "ravi@x.com" }), { publicKey: "key" });
  });

  it("shows an error message when EmailJS fails", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "svc"); vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "tpl"); vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "key");
    send.mockRejectedValue(new Error("network"));
    const user = userEvent.setup(); renderContact(); await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/could not send/i);
  });

  it("ignores submissions that fill the hidden honeypot field", async () => {
    const user = userEvent.setup(); const { container } = renderContact(); await fillValid(user);
    await user.type(container.querySelector('input[name="website"]'), "http://spam.example");
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    await waitFor(() => expect(send).not.toHaveBeenCalled());
    expect(screen.queryByText(/enquiry sent|continue on whatsapp/i)).not.toBeInTheDocument();
  });
});
