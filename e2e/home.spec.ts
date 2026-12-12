import { expect, test } from "@playwright/test";

test.describe("Página inicial", () => {
  test("exibe marca, slogan e cadastro rápido no hero do carrossel", async ({ page }) => {
    await page.goto("/");

    const hero = page.getByRole("region", { name: "Imagens das lojas Dahora" });
    await expect(hero.getByRole("heading", { level: 1, name: "Dahora" })).toBeVisible();
    await expect(hero.getByText("Preço de verdade. Compra com inteligência.")).toBeVisible();
    await expect(hero.getByText("Cadastro rápido")).toBeVisible();
    await expect(hero.getByRole("button", { name: "Cadastrar" })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Entrar" })).toBeVisible();
  });

  test("âncoras de navegação levam às seções", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Principal" });

    await nav.getByRole("link", { name: "Nossa História" }).click();
    await expect(page.locator("#historia")).toBeInViewport();

    await nav.getByRole("link", { name: "Vantagens" }).click();
    await expect(page.locator("#beneficios")).toBeInViewport();

    await nav.getByRole("link", { name: "FAQ" }).click();
    await expect(page).toHaveURL(/#faq$/);
    await expect(page.locator("#faq")).toBeVisible();
  });

  test("carrossel responde e mantém acessibilidade", async ({ page }) => {
    await page.goto("/");

    const carousel = page.getByRole("region", { name: "Imagens das lojas Dahora" });
    await expect(carousel).toBeVisible();
    await page.getByRole("button", { name: "Próxima imagem" }).click();
    await expect(page.getByRole("button", { name: "Imagem anterior" })).toBeEnabled();
  });
});