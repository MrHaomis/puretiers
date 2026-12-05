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

# 1) components/LogoMark.tsx — swap the inline SVG bars for the hosted image
old_logo = (
    "/** Three ascending bars (low -> high tier) — the site's icon mark, used in\n"
    " *  both the Navbar and Footer. */\n"
    "export default function LogoMark({ size = 28 }: { size?: number }) {\n"
    "  return (\n"
    "    <span\n"
    "      className=\"flex shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-[#0a0a0c] text-accent shadow-[0_0_16px_rgba(34,197,94,0.5)]\"\n"
    "      style={{ width: size, height: size }}\n"
    "    >\n"
    "      <svg viewBox=\"0 0 36 36\" fill=\"currentColor\" aria-hidden=\"true\" style={{ width: '58%', height: '58%' }}>\n"
    "        <rect x=\"5\" y=\"20\" width=\"7\" height=\"12\" rx=\"3\" />\n"
    "        <rect x=\"15\" y=\"12\" width=\"7\" height=\"20\" rx=\"3\" />\n"
    "        <rect x=\"25\" y=\"4\" width=\"7\" height=\"28\" rx=\"3\" />\n"
    "      </svg>\n"
    "    </span>\n"
    "  );\n"
    "}\n"
)
new_logo = (
    "import Image from 'next/image';\n"
    "\n"
    "/** The PureTiers logo mark -- used in both the Navbar and Footer. */\n"
    "export default function LogoMark({ size = 28 }: { size?: number }) {\n"
    "  return (\n"
    "    <Image\n"
    "      src=\"https://i.ibb.co/HL6zwvZZ/puretiers-smooth.png\"\n"
    "      alt=\"PureTiers\"\n"
    "      width={size}\n"
    "      height={size}\n"
    "      unoptimized\n"
    "      className=\"shrink-0\"\n"
    "      style={{ width: size, height: size }}\n"
    "    />\n"
    "  );\n"
    "}\n"
)
ok &= patch("components/LogoMark.tsx", old_logo, new_logo, "LogoMark uses hosted image")

# 2) next.config.js — allow next/image to reference i.ibb.co
old_cfg = (
    "      {\n"
    "        protocol: 'https',\n"
    "        hostname: 'mc-heads.net',\n"
    "        pathname: '/**',\n"
    "      },\n"
    "    ],\n"
)
new_cfg = (
    "      {\n"
    "        protocol: 'https',\n"
    "        hostname: 'mc-heads.net',\n"
    "        pathname: '/**',\n"
    "      },\n"
    "      {\n"
    "        protocol: 'https',\n"
    "        hostname: 'i.ibb.co',\n"
    "        pathname: '/**',\n"
    "      },\n"
    "    ],\n"
)
ok &= patch("next.config.js", old_cfg, new_cfg, "allow i.ibb.co in next/image")

sys.exit(0 if ok else 1)
