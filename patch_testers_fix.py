import pathlib
import sys

def patch(path, replacements):
    p = pathlib.Path(path)
    if not p.exists():
        print(f"SKIP {path}: file not found")
        return False
    s = p.read_text()
    original = s
    for old, new, label in replacements:
        if old not in s:
            print(f"ABORT {path}: anchor for '{label}' not found — file left untouched.")
            print("Paste me the current content of this file and I'll adjust the patch.")
            return False
        s = s.replace(old, new, 1)
    if s == original:
        print(f"SKIP {path}: nothing changed")
        return True
    p.write_text(s)
    print(f"OK    patched {path}")
    return True

ok = True

# 1) components/NavLink.tsx — add an optional `prefetch` prop
ok &= patch(
    "components/NavLink.tsx",
    [
        (
            "export default function NavLink({ href, children }: { href: string; children: ReactNode }) {\n"
            "  const pathname = usePathname();\n"
            "  const active = href === '/' ? pathname === '/' : pathname?.startsWith(href);\n"
            "  return (\n"
            "    <Link href={href} className={`nav-link ${active ? 'active' : ''}`}>\n"
            "      {children}\n"
            "    </Link>\n"
            "  );\n"
            "}\n",
            "export default function NavLink({\n"
            "  href,\n"
            "  children,\n"
            "  prefetch,\n"
            "}: {\n"
            "  href: string;\n"
            "  children: ReactNode;\n"
            "  /** Pass `false` for links to fully-dynamic, DB-backed pages that sit in\n"
            "   *  this navbar (so they're present -- and eligible for prefetch -- on\n"
            "   *  every single page). Next's default prefetching fires a background\n"
            "   *  RSC request for the link as soon as it's in the viewport, which for\n"
            "   *  a `force-dynamic` page means an extra, redundant server render on\n"
            "   *  top of whatever the user actually triggers by clicking. That extra\n"
            "   *  background request racing the real navigation's request is exactly\n"
            "   *  what made /testers (\"Request a Test\") fail on a soft client-side\n"
            "   *  navigation while a hard reload of the same page always worked. */\n"
            "  prefetch?: boolean;\n"
            "}) {\n"
            "  const pathname = usePathname();\n"
            "  const active = href === '/' ? pathname === '/' : pathname?.startsWith(href);\n"
            "  return (\n"
            "    <Link href={href} prefetch={prefetch} className={`nav-link ${active ? 'active' : ''}`}>\n"
            "      {children}\n"
            "    </Link>\n"
            "  );\n"
            "}\n",
            "NavLink prefetch prop",
        )
    ],
)

# 2) components/Navbar.tsx — pass prefetch={false} on the /testers link only
ok &= patch(
    "components/Navbar.tsx",
    [
        (
            '          <NavLink href="/testers">Request a Test</NavLink>',
            '          <NavLink href="/testers" prefetch={false}>\n'
            '            Request a Test\n'
            '          </NavLink>',
            "Navbar testers link prefetch=false",
        )
    ],
)

# 3) lib/db.ts — harden execRead/execWriteBatch against concurrent-retry races
ok &= patch(
    "lib/db.ts",
    [
        (
            "async function execRead(sql: string, args: unknown[] = []) {\n"
            "  try {\n"
            "    return await getReadClient().execute({ sql, args });\n"
            "  } catch (err) {\n"
            "    console.error('[db] Turso read query failed — retrying with a fresh connection:', err);\n"
            "    _readClient = null;\n"
            "    return await getReadClient().execute({ sql, args });\n"
            "  }\n"
            "}\n"
            "\n"
            "async function execWriteBatch(statements: { sql: string; args: unknown[] }[]) {\n"
            "  try {\n"
            "    return await getWriteClient().batch(statements, 'write');\n"
            "  } catch (err) {\n"
            "    console.error('[db] Turso write batch failed — retrying with a fresh connection:', err);\n"
            "    _writeClient = null;\n"
            "    return await getWriteClient().batch(statements, 'write');\n"
            "  }\n"
            "}\n",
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
            "}\n",
            "execRead/execWriteBatch race guard",
        )
    ],
)

sys.exit(0 if ok else 1)
