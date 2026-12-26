import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BAKERS, BAKERY, BAKES, HOURS, OPENING_HOURS, ORDER_STEPS } from "@/lib/bakery";
import { LOGOS } from "@/lib/logos";
import { PHOTOS } from "@/lib/photos";
import Home from "./page";

describe("Home page", () => {
  it("says clearly that this is a demo for an invented business", () => {
    render(<Home />);
    expect(screen.getByText(/Portfolio sample: an invented business/)).toBeInTheDocument();
  });

  it("has one main heading and a heading for each section", () => {
    render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const name of [
      "Today's bakes",
      "Small batches, on purpose",
      "Who's in the kitchen",
      "Ordering ahead is easy",
      "Keep yours aside",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("lists every bake with its price and its photo", () => {
    render(<Home />);
    const list = screen.getByRole("list", { name: "Today's bakes" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(BAKES.length);
    for (const bake of BAKES) {
      const item = within(list).getByRole("heading", { name: bake.name }).closest("li") as HTMLElement;
      expect(item).not.toBeNull();
      expect(within(item).getByText(bake.price)).toBeInTheDocument();
      expect(within(item).getByRole("img", { name: PHOTOS[bake.photo].alt })).toBeInTheDocument();
    }
  });

  it("introduces each baker with their role and photo", () => {
    render(<Home />);
    const list = screen.getByRole("list", { name: "The bakers" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(BAKERS.length);
    for (const baker of BAKERS) {
      const item = within(list).getByRole("heading", { name: baker.name }).closest("li") as HTMLElement;
      expect(within(item).getByText(baker.role)).toBeInTheDocument();
      expect(within(item).getByRole("img", { name: PHOTOS[baker.photo].alt })).toBeInTheDocument();
    }
  });

  it("shows the three ordering steps in order, with the real order window", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Ordering ahead is easy" });
    const steps = within(section).getAllByRole("listitem");
    expect(steps.map((step) => within(step).getByRole("heading").textContent)).toEqual(
      ORDER_STEPS.map((step) => step.title),
    );
    expect(within(section).getByText(new RegExp(`up to ${BAKERY.orderWindowDays} days ahead`))).toBeInTheDocument();
  });

  it("points every Order ahead button at the order form", () => {
    render(<Home />);
    const links = screen.getAllByRole("link", { name: "Order ahead" });
    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const link of links) expect(link).toHaveAttribute("href", "#order");
    expect(screen.getByRole("link", { name: "See today's bakes" })).toHaveAttribute("href", "#bakes");
  });

  it("only links to sections that exist on the page", () => {
    const { container } = render(<Home />);
    const targets = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1));
    expect(targets.length).toBeGreaterThan(0);
    for (const id of targets) expect(document.getElementById(id), `#${id}`).not.toBeNull();
  });

  it("has a menu link to each main section", () => {
    render(<Home />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    for (const [name, href] of [
      ["Today's bakes", "#bakes"],
      ["Our story", "#story"],
      ["Bakers", "#bakers"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("shows the hero, story and order photos with real descriptions", () => {
    render(<Home />);
    for (const key of ["bakery-hero", "bakery-story", "order-parcel"] as const) {
      expect(screen.getByRole("img", { name: PHOTOS[key].alt })).toBeInTheDocument();
    }
  });

  it("puts the order form and opening hours in the order section", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Keep yours aside" });
    expect(within(section).getByRole("form", { name: "Order ahead" })).toBeInTheDocument();
    for (const row of OPENING_HOURS) {
      expect(within(section).getByText(row.days)).toBeInTheDocument();
      expect(within(section).getByText(row.time)).toBeInTheDocument();
    }
  });

  it("shows the address, hours and named logo in the footer", () => {
    render(<Home />);
    const footer = screen.getByRole("contentinfo");
    for (const line of [...BAKERY.address, ...HOURS]) expect(within(footer).getByText(line)).toBeInTheDocument();
    expect(within(footer).getByRole("img", { name: LOGOS.stampReversed.alt })).toBeInTheDocument();
  });

  it("shows Instagram and Facebook links in the footer, marked as demo links", () => {
    render(<Home />);
    const social = screen.getByRole("list", { name: "Social media (demo links)" });
    for (const name of ["Instagram", "Facebook"]) {
      expect(within(social).getByRole("link", { name })).toBeInTheDocument();
    }
  });

  it("names the brand once in the header and hides the decorative logos from screen readers", () => {
    const { container } = render(<Home />);
    const header = container.querySelector("header") as HTMLElement;
    expect(within(header).getByRole("link", { name: /Quillbrook Bakehouse/ })).toBeInTheDocument();
    for (const src of [LOGOS.icon.src, LOGOS.stampReversed.src]) {
      const decorative = [...container.querySelectorAll(`img[src="${src}"]`)].filter(
        (img) => !img.closest("footer"),
      );
      expect(decorative.length).toBeGreaterThan(0);
      for (const img of decorative) expect(img).toHaveAttribute("alt", "");
    }
  });

  it("offers a skip link to the main content", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
