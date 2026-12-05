import { createClient } from '@libsql/client';
import fs from 'node:fs';

const envText = fs.readFileSync('.env.local', 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}

const client = createClient({
  url: env.TURSO_DATABASE_URL,
  authToken: env.TURSO_READ_TOKEN,
});

const GETTERS_SQL = `
    SELECT a.id AS account_id, a.minecraft_username, a.country_code, t.role, t.kit_slug
    FROM puretiers_testers t
    JOIN purepixz_accounts a ON a.id = t.account_id
    WHERE a.minecraft_username IS NOT NULL
    ORDER BY a.minecraft_username, t.kit_slug
`;

async function run(label, sql, args = []) {
  const started = Date.now();
  try {
    const result = await client.execute({ sql, args });
    console.log(`OK   [${label}] rows=${result.rows.length} (${Date.now() - started}ms)`);
    return true;
  } catch (err) {
    console.log(`FAIL [${label}] (${Date.now() - started}ms)`);
    console.log('  name:', err?.name);
    console.log('  message:', err?.message);
    console.log('  code:', err?.code);
    console.log('  cause:', err?.cause);
    return false;
  }
}

console.log('--- schema checks ---');
await run('count puretiers_testers', 'SELECT COUNT(*) AS c FROM puretiers_testers');
await run('count purepixz_admins', 'SELECT COUNT(*) AS c FROM purepixz_admins');
await run('count purepixz_accounts', 'SELECT COUNT(*) AS c FROM purepixz_accounts');
await run('orphaned tester rows', `
  SELECT COUNT(*) AS c FROM puretiers_testers t
  WHERE NOT EXISTS (SELECT 1 FROM purepixz_accounts a WHERE a.id = t.account_id)
`);

console.log('\n--- running the exact getTesters() query 10x in a row ---');
let fails = 0;
for (let i = 1; i <= 10; i++) {
  const ok = await run(`attempt #${i}`, GETTERS_SQL);
  if (!ok) fails++;
}
console.log(`\n${fails}/10 attempts failed.`);

console.log('\n--- sample rows (if any succeeded) ---');
try {
  const result = await client.execute({ sql: GETTERS_SQL, args: [] });
  console.log(JSON.stringify(result.rows, null, 2));
} catch (err) {
  console.log('final sample attempt also failed:', err?.message);
}

process.exit(0);
