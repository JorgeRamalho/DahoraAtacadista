/**
 * Cria role/database `dahora` no PostgreSQL do Windows (porta 5432).
 * Usa o superusuário `postgres` (trust local típico na instalação Windows).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const PSQL_CANDIDATES = [
  process.env.PSQL_PATH,
  "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe",
  "C:\\Program Files\\PostgreSQL\\17\\bin\\psql.exe",
  "psql",
].filter(Boolean);

function findPsql() {
  for (const cmd of PSQL_CANDIDATES) {
    if (cmd.includes(path.sep) && !fs.existsSync(cmd)) continue;
    const r = spawnSync(cmd, ["--version"], { encoding: "utf8", windowsHide: true });
    if (r.status === 0) return cmd;
  }
  return null;
}

function psql(sql, opts = {}) {
  const psqlCmd = findPsql();
  if (!psqlCmd) {
    console.error("✗ psql não encontrado (instale PostgreSQL ou defina PSQL_PATH)");
    return { ok: false };
  }
  const args = [
    "-v",
    "ON_ERROR_STOP=1",
    "-U",
    opts.user ?? "postgres",
    "-h",
    opts.host ?? "127.0.0.1",
    "-p",
    String(opts.port ?? 5432),
    "-d",
    opts.database ?? "postgres",
    "-c",
    sql,
  ];
  const r = spawnSync(psqlCmd, args, {
    encoding: "utf8",
    windowsHide: true,
    env: { ...process.env, PGPASSWORD: opts.password ?? "" },
  });
  if (r.status !== 0) {
    const err = (r.stderr || r.stdout || "").trim();
    console.error(err || "Falha ao executar psql");
    return { ok: false, error: err };
  }
  return { ok: true, out: (r.stdout || "").trim() };
}

export function provisionWindowsDahora() {
  const checkRole = psql(
    "SELECT 1 FROM pg_roles WHERE rolname = 'dahora'",
    {}
  );
  if (!checkRole.ok) return false;

  const roleExists = checkRole.out?.includes("1");
  if (!roleExists) {
    const createRole = psql(
      "CREATE ROLE dahora WITH LOGIN PASSWORD 'dahora_dev' CREATEDB",
      {}
    );
    if (!createRole.ok) return false;
    console.log("→ Role dahora criada");
  } else {
    psql("ALTER ROLE dahora WITH PASSWORD 'dahora_dev'", {});
    console.log("→ Role dahora já existe");
  }

  const checkDb = psql(
    "SELECT 1 FROM pg_database WHERE datname = 'dahora'",
    {}
  );
  if (!checkDb.ok) return false;

  if (!checkDb.out?.includes("1")) {
    const createDb = psql('CREATE DATABASE dahora OWNER dahora ENCODING "UTF8"', {});
    if (!createDb.ok) return false;
    console.log("→ Database dahora criada");
  } else {
    console.log("→ Database dahora já existe");
  }

  const grant = psql("GRANT ALL PRIVILEGES ON DATABASE dahora TO dahora", {});
  return grant.ok;
}

if (process.argv[1]?.includes("provision-windows-pg")) {
  const ok = provisionWindowsDahora();
  if (ok) {
    console.log("✓ PostgreSQL Windows provisionado para o projeto Dahora");
    process.exit(0);
  }
  process.exit(1);
}