import pathlib
import sys

def patch(path, old, new, label):
    p = pathlib.Path(path)
    if not p.exists():
        print(f"SKIP {path}: file not found")
        return False
    s = p.read_text()
    if new in s:
        print(f"SKIP {path}: '{label}' already applied")
        return True
    if old not in s:
        print(f"ABORT {path}: anchor for '{label}' not found — file left untouched.")
        print("Paste me the current content of this file and I'll adjust the patch.")
        return False
    p.write_text(s.replace(old, new, 1))
    print(f"OK    patched {path}")
    return True

ok = True

old = (
    "async function execRead(sql: string, args: unknown[] = []) {\n"
    "  const clientUsed = getReadClient();\n"
    "  try {\n"
    "    return await clientUsed.execute({ sql, args });\n"
    "  } catch (err) {\n"
    "    console.error('[db] Turso read query failed — retrying with a fresh connection:', err);\n"
    "    // Only discard the cached client if it's still the SAME instance that\n"
    "    // just failed. Two requests can land on the shared module-level\n"
    "    // singleton close together (e.g. a navbar link's background prefetch\n"
    "    // racing the real navigation it's for) -- if both see the connection\n"
    "    // die at once, without this check the second one to reach its catch\n"
    "    // block would throw away the fresh client the first one already\n"
    "    // created and successfully retried with, forcing a second needless\n"
    "    // reconnect right as the first request is trying to use it.\n"
    "    if (_readClient === clientUsed) {\n"
    "      _readClient = null;\n"
    "    }\n"
    "    return await getReadClient().execute({ sql, args });\n"
    "  }\n"
    "}\n"
    "\n"
    "async function execWriteBatch(statements: { sql: string; args: unknown[] }[]) {\n"
    "  const clientUsed = getWriteClient();\n"
    "  try {\n"
    "    return await clientUsed.batch(statements, 'write');\n"
    "  } catch (err) {\n"
    "    console.error('[db] Turso write batch failed — retrying with a fresh connection:', err);\n"
    "    if (_writeClient === clientUsed) {\n"
    "      _writeClient = null;\n"
    "    }\n"
    "    return await getWriteClient().batch(statements, 'write');\n"
    "  }\n"
    "}\n"
)

new = (
    "/** Turns any thrown value into a short, single-line, no-secrets summary --\n"
    " *  name + message + (if present) code/cause -- so the REAL reason a Turso\n"
    " *  call failed shows up directly in Next.js's in-browser error overlay\n"
    " *  (where it's easy to copy) instead of only in the dev-server terminal's\n"
    " *  scrollback (where it's easy to lose track of which line is which). */\n"
    "function describeDbError(err: unknown): string {\n"
    "  if (err instanceof Error) {\n"
    "    const code = (err as { code?: unknown }).code;\n"
    "    const cause = (err as { cause?: unknown }).cause;\n"
    "    const parts = [`${err.name}: ${err.message}`];\n"
    "    if (code != null) parts.push(`code=${String(code)}`);\n"
    "    if (cause != null) parts.push(`cause=${cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause)}`);\n"
    "    return parts.join(' | ');\n"
    "  }\n"
    "  return String(err);\n"
    "}\n"
    "\n"
    "async function execRead(sql: string, args: unknown[] = []) {\n"
    "  const clientUsed = getReadClient();\n"
    "  try {\n"
    "    return await clientUsed.execute({ sql, args });\n"
    "  } catch (err) {\n"
    "    console.error('[db] Turso read query failed — retrying with a fresh connection:', err);\n"
    "    // Only discard the cached client if it's still the SAME instance that\n"
    "    // just failed. Two requests can land on the shared module-level\n"
    "    // singleton close together (e.g. a navbar link's background prefetch\n"
    "    // racing the real navigation it's for) -- if both see the connection\n"
    "    // die at once, without this check the second one to reach its catch\n"
    "    // block would throw away the fresh client the first one already\n"
    "    // created and successfully retried with, forcing a second needless\n"
    "    // reconnect right as the first request is trying to use it.\n"
    "    if (_readClient === clientUsed) {\n"
    "      _readClient = null;\n"
    "    }\n"
    "    try {\n"
    "      return await getReadClient().execute({ sql, args });\n"
    "    } catch (retryErr) {\n"
    "      throw new Error(\n"
    "        `[db] Turso read failed twice in a row. First: ${describeDbError(err)} -- Retry: ${describeDbError(retryErr)}`,\n"
    "      );\n"
    "    }\n"
    "  }\n"
    "}\n"
    "\n"
    "async function execWriteBatch(statements: { sql: string; args: unknown[] }[]) {\n"
    "  const clientUsed = getWriteClient();\n"
    "  try {\n"
    "    return await clientUsed.batch(statements, 'write');\n"
    "  } catch (err) {\n"
    "    console.error('[db] Turso write batch failed — retrying with a fresh connection:', err);\n"
    "    if (_writeClient === clientUsed) {\n"
    "      _writeClient = null;\n"
    "    }\n"
    "    try {\n"
    "      return await getWriteClient().batch(statements, 'write');\n"
    "    } catch (retryErr) {\n"
    "      throw new Error(\n"
    "        `[db] Turso write batch failed twice in a row. First: ${describeDbError(err)} -- Retry: ${describeDbError(retryErr)}`,\n"
    "      );\n"
    "    }\n"
    "  }\n"
    "}\n"
)

ok &= patch("lib/db.ts", old, new, "in-browser error detail (describeDbError)")

sys.exit(0 if ok else 1)
