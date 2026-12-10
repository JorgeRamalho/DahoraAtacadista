import { expect, test } from "@playwright/test";

test.describe("Navegação responsiva", () => {
  test("menu mobile abre, navega e fecha", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "Abrir menu" }).click();
    const drawer = page.getByRole("dialog", { name: "Menu de navegação" });
    await expect(drawer).toBeVisible();

    await drawer.getByRole("link", { name: "História", exact: true }).click();
    await expect(page.locator("#historia")).toBeInViewport();
    await expect(drawer).toBeHidden();
  });

  test("header desktop exibe links principais", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Principal" });
    await expect(nav.getByRole("link", { name: "Dahora Card" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Dahora Club" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeHidden();
  });

  test("páginas institucionais carregam com identidade", async ({ page }) => {
    for (const path of ["/dahora-card", "/dahora-club", "/faq"]) {
      await page.goto(path);
      await expect(
        page.getByRole("banner").getByRole("link", { name: "Dahora — página inicial" }),
      ).toBeVisible();
    }
  });
});