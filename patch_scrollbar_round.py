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
    "::-webkit-scrollbar-track {\n"
    "  background: #050505;\n"
    "}\n"
)
new = (
    "::-webkit-scrollbar-track {\n"
    "  background: #050505;\n"
    "  border-radius: 9999px;\n"
    "}\n"
)

ok &= patch("app/globals.css", old, new, "rounded scrollbar track")

sys.exit(0 if ok else 1)
