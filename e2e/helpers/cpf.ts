/** Gera CPF válido (apenas para testes E2E). */
export function generateValidCpf(): string {
  const base = Array.from({ length: 9 }, () => Math.floor(Math.random() * 9));

  const d1 =
    base.reduce((sum, n, i) => sum + n * (10 - i), 0) % 11;
  const digit1 = d1 < 2 ? 0 : 11 - d1;

  const d2 =
    [...base, digit1].reduce((sum, n, i) => sum + n * (11 - i), 0) % 11;
  const digit2 = d2 < 2 ? 0 : 11 - d2;

  return [...base, digit1, digit2].join("");
}