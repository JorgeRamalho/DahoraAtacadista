import { expect, test } from "@playwright/test";
import { buildCadastroFixture, fillCadastroForm } from "./helpers/cadastro";
import { generateValidCpf } from "./helpers/cpf";

async function requireDatabase(request: import("@playwright/test").APIRequestContext) {
  try {
    const res = await request.get("/api/health");
    const body = (await res.json()) as { database?: string };
    if (!res.ok() || body.database !== "up") {
      test.skip(true, "PostgreSQL indisponível — rode npm run db:up && npm run db:setup");
    }
  } catch {
    test.skip(true, "API /api/health indisponível");
  }
}

test.describe("Cadastro e login (PostgreSQL)", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-chrome", "Fluxo com banco roda no desktop");
    test.setTimeout(60_000);
  });

  test("fluxo: cadastro, dashboard, logout e login", async ({ page, request }) => {
    await requireDatabase(request);

    const cadastro = buildCadastroFixture();
    cadastro.cpfDigits = generateValidCpf();
    const primeiroNome = cadastro.nomeCompleto.split(" ")[0]!;

    await page.goto("/#cadastro");
    await fillCadastroForm(page, cadastro);
    await page.getByRole("button", { name: "Concluir cadastro do Dahora Card" }).click();

    await expect(
      page.getByRole("heading", { name: new RegExp(`Cadastro concluído, ${primeiroNome}`) }),
    ).toBeVisible({ timeout: 30_000 });

    await page.goto("/area-cliente");
    await expect(page.getByRole("heading", { level: 1, name: new RegExp(primeiroNome) })).toBeVisible({
      timeout: 15_000,
    });

    await page.getByRole("button", { name: "Sair" }).click();
    await expect(page.locator("#login-email")).toBeVisible({ timeout: 25_000 });

    await page.locator("#login-email").fill(cadastro.email);
    await page.locator("#login-senha").fill(cadastro.senha);
    await page.getByRole("button", { name: "Entrar na Área do Cliente" }).click();

    await expect(page.getByRole("heading", { level: 1, name: new RegExp(primeiroNome) })).toBeVisible({
      timeout: 15_000,
    });
  });
});