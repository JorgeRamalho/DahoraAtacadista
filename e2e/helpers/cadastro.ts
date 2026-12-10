import type { Page } from "@playwright/test";

export type CadastroFixture = {
  nomeCompleto: string;
  email: string;
  cpfDigits: string;
  senha: string;
};

export function buildCadastroFixture(): CadastroFixture {
  const stamp = Date.now();
  return {
    nomeCompleto: "Cliente E2E Dahora",
    email: `e2e-${stamp}@dahora.test`,
    cpfDigits: "", // preenchido pelo caller com generateValidCpf
    senha: "senha-e2e-42",
  };
}

export async function fillCadastroForm(page: Page, data: CadastroFixture & { cpfDigits: string }) {
  const cpfFormatted = data.cpfDigits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");

  await page.locator("#nomeCompleto").fill(data.nomeCompleto);
  await page.locator("#cpf").fill(cpfFormatted);
  await page.locator("#dataNascimento").fill("1990-06-15");
  await page.locator("#email").fill(data.email);
  await page.locator("#telefone").fill("(11) 98765-4321");
  await page.locator("#cep").fill("01310-100");
  await page.locator("#endereco").fill("Av. Paulista");
  await page.locator("#numero").fill("1000");
  await page.locator("#bairro").fill("Bela Vista");
  await page.locator("#cidade").fill("São Paulo");
  await page.locator("#estado").selectOption("SP");
  await page.locator("#senha").fill(data.senha);
  await page.locator("#confirmarSenha").fill(data.senha);
  await page.getByRole("checkbox", { name: /Li e aceito o tratamento/i }).check();
}