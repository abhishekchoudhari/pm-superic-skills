#!/usr/bin/env python3
"""Build dist/ bundles from the skills library (standard library only).

Microsoft bundles (skills-zips, skills-zips-foldered, cowork-core, m365-apps) carry only
SKILL.md, references/, examples/, adapters/*.md and office-scripts/; no .gs files, no evals.

Run from anywhere:  python3 tools/package.py
Exit code is 1 when any validation fails (dist/ is still written for the valid parts).
"""
import json
import re
import shutil
import struct
import sys
import uuid
import zipfile
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / "tools"
DIST = ROOT / "dist"

# Manifest version follows the Cowork plugin development guide example.
# https://learn.microsoft.com/copilot/cowork/cowork-plugin-development
# Latest published schema is higher (1.31), and agentSkills exists there too.
MANIFEST_VERSION = "1.28"
SCHEMA_URL = "https://developer.microsoft.com/json-schemas/teams/v1.28/MicrosoftTeams.schema.json"
APP_SKILL_LIMIT = 20       # agentSkills entries per package
CORE_LIMIT = 50
COMPANION_FILE_LIMIT = 20  # files per skill besides SKILL.md
COMPANION_FILE_BYTES = 5 * 1024 * 1024
COMPANION_TOTAL_BYTES = 10 * 1024 * 1024
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
SKIP = {".DS_Store"}
SIZE_CHAR_LIMIT = 20000    # Copilot Chat recommendation, Agent Builder limit (characters)
SIZE_LINE_LIMIT = 500      # Agent Skills standard advice (lines)
# Microsoft bundles take only these parts of a skill folder.
MS_DIRS = {"references", "examples", "office-scripts"}
PLUGIN_BLURBS = {  # name.short suffix and description.short (80 chars max) per plugin
    "pm-all": ("Chains", "PM router and ready made workflow chains that call the other PM plugins."),
    "pm-strategy": ("Strategy", "Vision, strategy, business model, pricing, competition and segments."),
    "pm-planning": ("Planning", "Sizing, prioritisation, roadmaps, OKRs, quarters and headcount."),
    "pm-discovery": ("Discovery", "Feedback, interviews, research synthesis, personas and experiments."),
    "pm-build": ("Build", "PRDs, PRD review, design briefs, epics, stories and test scenarios."),
    "pm-launch": ("Launch", "Staged releases, pre-mortems, release notes, go-to-market and positioning."),
    "pm-analytics": ("Analytics", "North Star, funnels, cohorts, retention diagnosis and SQL."),
    "pm-growth": ("Growth", "Growth loops, activation, retention, referral, partners and lifetime value."),
    "pm-operations": ("Operations", "Meeting rhythm, stakeholder updates, retros and commitment tracking."),
    "pm-fintech": ("Fintech", "Product design for credit, pay later, accounts, payments, fraud and lending."),
}
NOT_CHAINS = {"pm-router", "chain-builder"}
RELEASE_SETS = {  # dist folder -> release file name
    "skills": "all-skills",
    "cowork-core": "copilot-cowork",  # not Claude Cowork
    "skills-zips": "single-skills-microsoft",
    "skills-zips-foldered": "single-skills-foldered",
}
ZIP_TIME = (2020, 1, 1, 0, 0, 0)

failures = []
warnings = []


def fail(msg):
    failures.append(msg)


def parse_frontmatter(text):
    """Minimal YAML subset: top-level 'key: value', quoted values, block scalars."""
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n", text, re.S)
    if not m:
        return None
    out, lines, i = {}, m.group(1).split("\n"), 0
    while i < len(lines):
        km = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", lines[i])
        if not km:
            i += 1
            continue
        key, val = km.group(1), km.group(2).strip()
        if val in ("|", ">", "|-", ">-"):
            block = []
            i += 1
            while i < len(lines) and (lines[i].startswith(" ") or not lines[i].strip()):
                block.append(lines[i].strip())
                i += 1
            out[key] = (" " if val.startswith(">") else "\n").join(block).strip()
            continue
        if len(val) >= 2 and val[0] == val[-1] and val[0] in "\"'":
            q = val[0]
            val = val[1:-1]
            val = val.replace('\\"', '"').replace("\\\\", "\\") if q == '"' else val.replace("''", "'")
        out[key] = val
        i += 1
    return out


def validate_skill(folder, plugin):
    sk = folder / "SKILL.md"
    name = folder.name
    if not sk.is_file():
        fail(f"{plugin}/{name}: SKILL.md missing")
        return False
    fm = parse_frontmatter(sk.read_text(encoding="utf-8"))
    ok = True
    if fm is None:
        fail(f"{plugin}/{name}: no frontmatter")
        return False
    if fm.get("name") != name:
        fail(f"{plugin}/{name}: frontmatter name {fm.get('name')!r} does not match folder")
        ok = False
    if not NAME_RE.match(name) or len(name) > 64:
        fail(f"{plugin}/{name}: name must be lowercase letters, digits, hyphens, max 64 chars")
        ok = False
    desc = fm.get("description", "")
    if not desc:
        fail(f"{plugin}/{name}: description missing")
        ok = False
    elif len(desc) > 1024:
        fail(f"{plugin}/{name}: description is {len(desc)} chars (max 1024)")
        ok = False
    files = [p for p in ms_files(folder) if p != sk]
    if len(files) > COMPANION_FILE_LIMIT:
        warnings.append(f"{plugin}/{name}: {len(files)} companion files in the Microsoft bundle (app package limit {COMPANION_FILE_LIMIT})")
    if any(p.stat().st_size > COMPANION_FILE_BYTES for p in files):
        warnings.append(f"{plugin}/{name}: a companion file exceeds 5 MB")
    if sum(p.stat().st_size for p in files) > COMPANION_TOTAL_BYTES:
        warnings.append(f"{plugin}/{name}: companion files exceed 10 MB in total")
    return ok


def files_of(folder):
    return sorted(p for p in folder.rglob("*") if p.is_file() and p.name not in SKIP)


def ms_ok(folder, p):
    """True if file p of a skill folder may go into a Microsoft bundle."""
    parts = p.relative_to(folder).parts
    if p.suffix.lower() == ".gs" or p.name in SKIP:
        return False
    if parts == ("SKILL.md",):
        return True
    if parts[0] in MS_DIRS:
        return True
    return len(parts) == 2 and parts[0] == "adapters" and p.suffix == ".md"


def ms_files(folder):
    return [p for p in files_of(folder) if ms_ok(folder, p)]


def copy_ms(folder, dest):
    for p in ms_files(folder):
        t = dest / p.relative_to(folder)
        t.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, t)


def write_zip(zpath, entries):
    """entries: list of (arcname, bytes_or_path). Deterministic output."""
    zpath.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for arc, src in sorted(entries, key=lambda e: e[0]):
            data = src if isinstance(src, bytes) else Path(src).read_bytes()
            zi = zipfile.ZipInfo(arc, ZIP_TIME)
            zi.compress_type = zipfile.ZIP_DEFLATED
            zi.external_attr = 0o644 << 16
            z.writestr(zi, data)


def skill_entries(folder, prefix):
    return [(f"{prefix}/{p.relative_to(folder).as_posix()}", p) for p in files_of(folder)]


def png(width, height, pixel):
    """Minimal RGBA PNG encoder. pixel(x, y) -> (r, g, b, a)."""
    raw = bytearray()
    for y in range(height):
        raw.append(0)
        for x in range(width):
            raw.extend(pixel(x, y))

    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    return (b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
            + chunk(b"IEND", b""))


def color_icon():
    n, bg, fg = 192, (31, 78, 121, 255), (255, 255, 255, 255)
    def px(x, y):
        inner = 48 <= x < 144 and 48 <= y < 144
        hole = 72 <= x < 120 and 72 <= y < 120
        return fg if inner and not hole else bg
    return png(n, n, px)


def outline_icon():
    n = 32
    def px(x, y):
        inner = 6 <= x < 26 and 6 <= y < 26
        hole = 9 <= x < 23 and 9 <= y < 23
        return (255, 255, 255, 255) if inner and not hole else (0, 0, 0, 0)
    return png(n, n, px)


def readme_info():
    text = (ROOT / "README.md").read_text(encoding="utf-8")
    title = re.search(r"^# (.+)$", text, re.M)
    repo = re.search(r"https://github\.com/([A-Za-z0-9_.-]+)(?:/([A-Za-z0-9_.-]+))?", text)
    owner = repo.group(1)
    repo_name = repo.group(2)
    if not repo_name:  # README links the owner only; the plugin manifests carry the repo
        for pj in sorted(ROOT.glob("pm-*/.claude-plugin/plugin.json")):
            h = json.loads(pj.read_text(encoding="utf-8")).get("homepage", "")
            m = re.match(r"https://github\.com/[^/]+/([^/]+)", h)
            if m:
                repo_name = m.group(1)
                break
    url = f"https://github.com/{owner}/{repo_name}" if repo_name else f"https://github.com/{owner}"
    return (title.group(1).strip() if title else "PM Skills"), owner, url


def read_core():
    path = TOOLS / "cowork-core.txt"
    names = [l.strip() for l in path.read_text(encoding="utf-8").splitlines()
             if l.strip() and not l.lstrip().startswith("#")]
    if len(names) > CORE_LIMIT:
        fail(f"cowork-core.txt lists {len(names)} skills (max {CORE_LIMIT})")
    if len(set(names)) != len(names):
        fail("cowork-core.txt has duplicate entries")
    return names


def chain_steps(folder):
    """Skill names a chain runs, from its numbered step lines: 1. `skill-name` (X plugin)."""
    text = (folder / "SKILL.md").read_text(encoding="utf-8")
    return re.findall(r"^\d+\. `([a-z0-9-]+)` \([A-Za-z]+ plugin\)", text, re.M)


def check_chains(skills, core):
    """Every chain step must exist; a chain in the Cowork set must have its steps there too."""
    for name, (plugin, folder) in skills.items():
        if plugin != "pm-all" or name in NOT_CHAINS:
            continue
        steps = chain_steps(folder)
        if not steps:
            fail(f"{plugin}/{name}: no numbered step skills found")
        for s in steps:
            if s not in skills:
                fail(f"{plugin}/{name}: step names a missing skill: {s}")
            elif name in core and s not in core:
                fail(f"cowork-core.txt lists chain {name} without its step {s}")


def zip_tree(zpath, folder):
    write_zip(zpath, [(p.relative_to(folder).as_posix(), p) for p in files_of(folder)])


def build_release():
    """One flat folder of release files. GitHub needs every file name to be unique."""
    out = DIST / "release"
    out.mkdir()
    for z in sorted((DIST / "plugins").glob("*.zip")):
        shutil.copyfile(z, out / z.name)
    for z in sorted((DIST / "m365-apps").glob("*.zip")):
        shutil.copyfile(z, out / f"m365-{z.name}")
    for src, name in RELEASE_SETS.items():
        if (DIST / src).is_dir():
            zip_tree(out / f"{name}.zip", DIST / src)
    return len(list(out.iterdir()))


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()

    # 1. collect, validate, flat copy
    skills = {}   # name -> (plugin, folder)
    per_plugin = {}
    for pdir in sorted(ROOT.glob("pm-*")):
        sdir = pdir / "skills"
        if not sdir.is_dir():
            continue
        for folder in sorted(p for p in sdir.iterdir() if p.is_dir()):
            ok = validate_skill(folder, pdir.name)
            if folder.name in skills:
                fail(f"duplicate skill name {folder.name!r}: {skills[folder.name][0]} and {pdir.name}")
                continue
            if ok:
                skills[folder.name] = (pdir.name, folder)
                per_plugin.setdefault(pdir.name, []).append(folder.name)
    for name, (_, folder) in skills.items():
        shutil.copytree(folder, DIST / "skills" / name, ignore=shutil.ignore_patterns(*SKIP))

    # 2. zips
    for plugin, names in per_plugin.items():
        entries = []
        for n in names:
            entries += skill_entries(skills[n][1], f"skills/{n}")
        # include the plugin manifest, commands and README so the zip is a complete plugin
        pdir = ROOT / plugin
        for sub in (".claude-plugin", "commands"):
            d = pdir / sub
            if d.is_dir():
                entries += [(f"{sub}/{f.relative_to(d).as_posix()}", f) for f in sorted(d.rglob("*")) if f.is_file()]
        if (pdir / "README.md").is_file():
            entries.append(("README.md", pdir / "README.md"))
        write_zip(DIST / "plugins" / f"{plugin}.zip", entries)
    for name, (_, folder) in skills.items():
        # Microsoft uploads: SKILL.md at the zip root, and the same files inside <skill>/
        write_zip(DIST / "skills-zips" / f"{name}.zip",
                  [(p.relative_to(folder).as_posix(), p) for p in ms_files(folder)])
        write_zip(DIST / "skills-zips-foldered" / f"{name}.zip",
                  [(f"{name}/{p.relative_to(folder).as_posix()}", p) for p in ms_files(folder)])

    # 3. cowork-core (Microsoft bundle: filtered files)
    core = read_core()
    missing = [n for n in core if n not in skills]
    for n in missing:
        fail(f"cowork-core.txt names a missing skill: {n}")
    core_ok = [n for n in core if n in skills]
    check_chains(skills, set(core))
    if len(core) <= CORE_LIMIT:
        for n in core_ok:
            copy_ms(skills[n][1], DIST / "cowork-core" / n)

    # 4. m365-apps: one package per plugin
    title, owner, repo_url = readme_info()
    ids_file = TOOLS / "m365-app-ids.json"
    ids = json.loads(ids_file.read_text(encoding="utf-8")) if ids_file.exists() else {}
    built = {}
    for plugin, names in per_plugin.items():
        if len(names) > APP_SKILL_LIMIT:
            fail(f"{plugin}: {len(names)} skills exceed the app package limit of {APP_SKILL_LIMIT}")
            continue
        if plugin not in ids:
            ids[plugin] = str(uuid.uuid4())
        label, short_desc = PLUGIN_BLURBS.get(plugin, (plugin[3:].replace("-", " ").title(), ""))
        if not short_desc:
            fail(f"{plugin}: add an entry to PLUGIN_BLURBS")
            continue
        pj = json.loads((ROOT / plugin / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))
        full_desc = f"{len(names)} skills. {pj.get('description', '')}".strip()
        short_name = f"{title}: {label}"
        if len(short_name) > 30 or len(short_desc) > 80 or len(full_desc) > 4000:
            fail(f"{plugin}: manifest text too long (name 30, short description 80, full 4000)")
            continue
        app = DIST / "m365-apps" / plugin
        app.mkdir(parents=True)
        (app / "color.png").write_bytes(color_icon())
        (app / "outline.png").write_bytes(outline_icon())
        for n in names:
            copy_ms(skills[n][1], app / "skills" / n)
        manifest = {
            "$schema": SCHEMA_URL,
            "manifestVersion": MANIFEST_VERSION,
            "version": "1.0.0",
            "id": ids[plugin],
            "developer": {
                "name": owner,
                "websiteUrl": repo_url,
                "privacyUrl": repo_url,
                "termsOfUseUrl": f"{repo_url}/blob/main/LICENSE",
            },
            "name": {"short": short_name, "full": f"{title}: {label} for Copilot Cowork"[:100]},
            "description": {"short": short_desc, "full": full_desc},
            "icons": {"color": "color.png", "outline": "outline.png"},
            "accentColor": "#1F4E79",
            "agentSkills": [{"folder": f"./skills/{n}"} for n in names],
        }
        (app / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        write_zip(DIST / "m365-apps" / f"{plugin}.zip",
                  [(p.relative_to(app).as_posix(), p) for p in files_of(app)])
        built[plugin] = len(names)
    if len(set(ids.values())) != len(ids):
        fail("m365-app-ids.json has duplicate ids")
    ids_file.write_text(json.dumps(dict(sorted(ids.items())), indent=2) + "\n", encoding="utf-8")

    release_count = build_release()

    # 4b. size report
    big_chars, big_lines = [], []
    for name, (plugin, folder) in sorted(skills.items()):
        text = (folder / "SKILL.md").read_text(encoding="utf-8")
        chars, lines = len(text), len(text.splitlines())
        if chars > SIZE_CHAR_LIMIT:
            big_chars.append((name, plugin, chars, lines))
        if lines > SIZE_LINE_LIMIT:
            big_lines.append((name, plugin, chars, lines))

    # 5. summary
    print("Bundles in", DIST)
    print(f"  skills/        {len(skills)} skills (flat)")
    for plugin, names in per_plugin.items():
        print(f"  plugins/{plugin}.zip   {len(names)} skills")
    print(f"  skills-zips/   {len(list((DIST / 'skills-zips').glob('*.zip')))} zips (SKILL.md at zip root)")
    print(f"  skills-zips-foldered/   {len(list((DIST / 'skills-zips-foldered').glob('*.zip')))} zips (<skill>/SKILL.md)")
    print(f"  cowork-core/   {len(core_ok)} skills (limit {CORE_LIMIT})")
    print(f"  m365-apps/     {len(built)} packages (manifest {MANIFEST_VERSION}, limit {APP_SKILL_LIMIT} skills each)")
    for plugin, n in built.items():
        print(f"    m365-apps/{plugin}/ and m365-apps/{plugin}.zip   {n} skills")
    print(f"  release/       {release_count} files with unique names for a GitHub release")
    print(f"\nSize report ({len(skills)} SKILL.md files)")
    print(f"  Over {SIZE_CHAR_LIMIT:,} characters ({len(big_chars)}): Copilot Chat recommends under; Agent Builder rejects")
    for name, plugin, chars, lines in sorted(big_chars, key=lambda t: -t[2]):
        print(f"    {name:34s} {plugin:14s} {chars:>7,} chars {lines:>4} lines")
    print(f"  Over {SIZE_LINE_LIMIT} lines ({len(big_lines)}): Agent Skills standard advises under")
    for name, plugin, chars, lines in sorted(big_lines, key=lambda t: -t[3]):
        print(f"    {name:34s} {plugin:14s} {chars:>7,} chars {lines:>4} lines")
    print(f"  Cannot go into Agent Builder ({len(big_chars)}): " + ", ".join(t[0] for t in sorted(big_chars)))
    for w in warnings:
        print("WARNING:", w)
    if failures:
        print(f"\n{len(failures)} validation failure(s):")
        for f in failures:
            print("  FAIL:", f)
        return 1
    print("\n0 validation failures")
    return 0


if __name__ == "__main__":
    sys.exit(main())
