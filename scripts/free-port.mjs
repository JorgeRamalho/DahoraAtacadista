/**
 * Libera uma porta TCP no Windows (encerra o processo LISTENING).
 * Uso: node scripts/free-port.mjs 3010
 */
import { execSync } from "node:child_process";

const port = process.argv[2] ?? "3010";

function pidsOnPort(p) {
  try {
    const out = execSync(`netstat -ano | findstr ":${p}" | findstr LISTENING`, {
      encoding: "utf8",
      windowsHide: true,
    });
    const pids = new Set();
    for (const line of out.split(/\r?\n/)) {
      const parts = line.trim().split(/\s+/);
      const pid = Number(parts[parts.length - 1]);
      if (pid > 0) pids.add(pid);
    }
    return [...pids];
  } catch {
    return [];
  }
}

const pids = pidsOnPort(port);
if (pids.length === 0) {
  console.log(`Porta ${port} livre.`);
  process.exit(0);
}

for (const pid of pids) {
  try {
    execSync(`taskkill /PID ${pid} /F`, { stdio: "pipe", windowsHide: true });
    console.log(`→ Encerrado PID ${pid} (porta ${port})`);
  } catch {
    console.warn(`✗ Não foi possível encerrar PID ${pid}`);
  }
}