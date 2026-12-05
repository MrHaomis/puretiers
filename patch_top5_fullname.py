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
    "                <span className={`flex min-w-0 items-center gap-1.5 ${isPartial ? '' : 'flex-1'}`}>\n"
    "                  <span className=\"max-w-[45%] shrink-0 truncate text-sm font-semibold\">{p.username}</span>\n"
    "                  {/* Fixed-height row (see ROW_HEIGHT) — badges must not\n"
    "                      wrap onto a second line, so they stay on one line and\n"
    "                      get clipped by overflow-hidden instead if there's no\n"
    "                      room, same as the name never being the one to shrink. */}\n"
)
new = (
    "                <span className={`flex min-w-0 items-center gap-1.5 ${isPartial ? '' : 'flex-1'}`}>\n"
    "                  {/* No max-width/truncate here -- the username must always\n"
    "                      show in full. It's the role badge next to it that\n"
    "                      gives way (flex-1 + overflow-hidden below) if the row\n"
    "                      gets tight, never the name. */}\n"
    "                  <span className=\"shrink-0 whitespace-nowrap text-sm font-semibold\">{p.username}</span>\n"
    "                  {/* Fixed-height row (see ROW_HEIGHT) — badges must not\n"
    "                      wrap onto a second line, so they stay on one line and\n"
    "                      get clipped by overflow-hidden instead if there's no\n"
    "                      room, same as the name never being the one to shrink. */}\n"
)

ok &= patch("components/HeroInteractive.tsx", old, new, "homepage Top 5 full username")

sys.exit(0 if ok else 1)
