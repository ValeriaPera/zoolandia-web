import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ZooAppHeader } from "./zoo-app-header";

describe("ZooAppHeader", () => {
  it("renders the Zoolandia brand link", () => {
    render(<ZooAppHeader />);

    const brand = screen.getByRole("link", { name: "Zoolandia" });
    expect(brand).toHaveAttribute("href", "/");
  });

  it("lists Home and Animales links in the dropdown menu", async () => {
    const user = userEvent.setup();
    render(<ZooAppHeader />);

    await user.click(screen.getByRole("button", { name: "Abrir menú" }));

    const home = await screen.findByRole("menuitem", { name: "Home" });
    const animales = screen.getByRole("menuitem", { name: "Animales" });

    expect(home).toHaveAttribute("href", "/");
    expect(animales).toHaveAttribute("href", "/animales");
  });
});
