#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Turns the Navbar's avatar+name into a dropdown menu (Profile, Account
Settings, Logout) instead of separate buttons next to the name.

RUN FROM INSIDE YOUR PROJECT FOLDER (puretiers-nextjs):

    python3 install_user_menu.py

Adds one new file (components/UserMenu.tsx) and updates
components/Navbar.tsx (the old version is saved as Navbar.tsx.bak first).
Safe to run more than once.

After it reports success, just restart the dev server.
"""
import pathlib

PAYLOAD = {"new_files": {"components/UserMenu.tsx": "'use client';\n\nimport { useEffect, useRef, useState } from 'react';\nimport Link from 'next/link';\nimport PlayerAvatar from './PlayerAvatar';\n\n/**\n * The avatar+name button in the Navbar, for signed-in users. Clicking it\n * opens a small dropdown with \"Profile\", \"Account Settings\" and \"Logout\" —\n * instead of those being separate buttons next to the name.\n *\n * `logoutAction` is the `logout` Server Action from lib/auth-actions.ts,\n * passed down from the (server-rendered) Navbar — Server Actions can be\n * passed into a Client Component as a prop like this, and the <form> below\n * still submits with no client-side fetch/JS needed for the actual logout.\n */\nexport default function UserMenu({\n  displayName,\n  minecraftUsername,\n  logoutAction,\n}: {\n  displayName: string;\n  minecraftUsername: string | null;\n  logoutAction: (formData: FormData) => Promise<void>;\n}) {\n  const [open, setOpen] = useState(false);\n  const containerRef = useRef<HTMLDivElement>(null);\n\n  useEffect(() => {\n    function handleClickOutside(event: MouseEvent) {\n      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {\n        setOpen(false);\n      }\n    }\n    function handleEscape(event: KeyboardEvent) {\n      if (event.key === 'Escape') setOpen(false);\n    }\n    document.addEventListener('mousedown', handleClickOutside);\n    document.addEventListener('keydown', handleEscape);\n    return () => {\n      document.removeEventListener('mousedown', handleClickOutside);\n      document.removeEventListener('keydown', handleEscape);\n    };\n  }, []);\n\n  const profileHref = minecraftUsername ? `/player/${minecraftUsername}` : '/auth';\n\n  return (\n    <div className=\"relative\" ref={containerRef}>\n      <button\n        type=\"button\"\n        onClick={() => setOpen((v) => !v)}\n        aria-haspopup=\"menu\"\n        aria-expanded={open}\n        className=\"flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/40 hover:bg-white/[0.06]\"\n      >\n        {minecraftUsername ? (\n          <PlayerAvatar username={minecraftUsername} size={28} />\n        ) : (\n          <span className=\"flex h-7 w-7 items-center justify-center rounded-md bg-accent/15 text-xs font-black uppercase text-accent\">\n            {displayName.slice(0, 1)}\n          </span>\n        )}\n        <span className=\"text-sm font-semibold\">{displayName}</span>\n        <svg\n          width=\"12\"\n          height=\"12\"\n          viewBox=\"0 0 24 24\"\n          fill=\"none\"\n          stroke=\"currentColor\"\n          strokeWidth=\"2\"\n          strokeLinecap=\"round\"\n          strokeLinejoin=\"round\"\n          className={`text-white/40 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? '-rotate-180' : ''}`}\n        >\n          <path d=\"M6 9l6 6 6-6\" />\n        </svg>\n      </button>\n\n      {open && (\n        <div\n          role=\"menu\"\n          className=\"absolute right-0 top-[calc(100%+10px)] z-50 w-52 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f12] shadow-2xl shadow-black/50\"\n        >\n          <Link\n            href={profileHref}\n            role=\"menuitem\"\n            onClick={() => setOpen(false)}\n            className=\"block px-4 py-3 text-sm font-medium text-white/80 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white\"\n          >\n            Profile\n          </Link>\n          <Link\n            href=\"/account\"\n            role=\"menuitem\"\n            onClick={() => setOpen(false)}\n            className=\"block border-t border-white/5 px-4 py-3 text-sm font-medium text-white/80 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white\"\n          >\n            Account Settings\n          </Link>\n          <form action={logoutAction} className=\"border-t border-white/5\">\n            <button\n              type=\"submit\"\n              role=\"menuitem\"\n              className=\"block w-full px-4 py-3 text-left text-sm font-medium text-red-300/80 transition-colors duration-200 hover:bg-red-500/10 hover:text-red-300\"\n            >\n              Logout\n            </button>\n          </form>\n        </div>\n      )}\n    </div>\n  );\n}\n"}, "overwrite_files": {"components/Navbar.tsx": "import Link from 'next/link';\nimport { getSession } from '@/lib/auth';\nimport { logout } from '@/lib/auth-actions';\nimport NavLink from './NavLink';\nimport LogoMark from './LogoMark';\nimport UserMenu from './UserMenu';\n\nexport default function Navbar() {\n  const session = getSession();\n\n  return (\n    <header className=\"sticky top-0 z-40 border-b border-white/5 bg-black/60 backdrop-blur-md\">\n      <div className=\"mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-4\">\n        {/* Grid (not flex+space-between) so the middle nav-links group sits on\n            the page's true center line regardless of how wide the logo vs.\n            the right-side controls are. */}\n        <Link href=\"/\" className=\"flex items-center gap-2 justify-self-start\">\n          <LogoMark />\n          <span className=\"whitespace-nowrap font-black uppercase tracking-tight text-lg\">\n            Pure<span className=\"text-accent\">Tiers</span>\n          </span>\n        </Link>\n\n        <nav className=\"hidden items-center gap-7 justify-self-center md:flex\">\n          <NavLink href=\"/\">Home</NavLink>\n          <NavLink href=\"/tierlist\">Tier List</NavLink>\n          <NavLink href=\"/testers\" prefetch={false}>\n            Request a Test\n          </NavLink>\n        </nav>\n\n        {session ? (\n          <div className=\"hidden items-center justify-self-end md:flex\">\n            <UserMenu\n              displayName={session.displayName}\n              minecraftUsername={session.minecraftUsername}\n              logoutAction={logout}\n            />\n          </div>\n        ) : (\n          <div className=\"hidden justify-self-end md:flex\">\n            <Link\n              href=\"/auth\"\n              title=\"Login / Account\"\n              className=\"flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/35 hover:text-white/75\"\n            >\n              <svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\">\n                <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\" />\n                <circle cx=\"12\" cy=\"7\" r=\"4\" />\n              </svg>\n            </Link>\n          </div>\n        )}\n      </div>\n    </header>\n  );\n}\n"}}

def write_new(path, content):
    p = pathlib.Path(path)
    if p.exists() and p.read_text(encoding="utf-8") == content:
        print(f"SKIP      {path} (already up to date)")
        return
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding="utf-8")
    print(f"CREATED   {path}")

def overwrite(path, content):
    p = pathlib.Path(path)
    if not p.exists():
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")
        print(f"CREATED   {path} (didn't exist yet)")
        return
    current = p.read_text(encoding="utf-8")
    if current == content:
        print(f"SKIP      {path} (already up to date)")
        return
    backup = p.with_suffix(p.suffix + ".bak")
    backup.write_text(current, encoding="utf-8")
    p.write_text(content, encoding="utf-8")
    print(f"UPDATED   {path}  (old version saved as {backup.name})")

def main():
    for path, content in PAYLOAD["new_files"].items():
        write_new(path, content)
    for path, content in PAYLOAD["overwrite_files"].items():
        overwrite(path, content)
    print("\nDone. Restart the dev server to see the dropdown menu.")

if __name__ == "__main__":
    main()
