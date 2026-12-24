# Packaging tools

`package.py` builds `dist/` from the library so every harness gets a bundle from one source. It uses only the Python 3 standard library.

```
python3 tools/package.py
```

It prints counts per bundle and every validation failure, and exits with 1 if any check failed. `dist/` is git-ignored, so rebuild it whenever skills change.

## Validation

Every `SKILL.md` in `pm-*/skills/` (including `pm-all`) is checked against the Agent Skills rules: frontmatter `name` equals the folder name, lowercase letters, digits and hyphens only, at most 64 characters; `description` present, at most 1024 characters. Duplicate skill names across plugins fail the run. Warnings flag skills that exceed the app package limits for companion files in the Microsoft file set (20 files, 5 MB each, 10 MB total).

## Bundles

| Path | What it is | Use it for |
|---|---|---|
| `dist/skills/<skill>/` | Flat copy of every skill, all files | Harnesses that read a skills folder directly (Claude Code personal skills, agent folders) |
| `dist/plugins/<plugin>.zip` | One zip per plugin, with `skills/<name>/...`, all files | Claude apps (Upload plugin) and tools that take a plugin bundle |
| `dist/skills-zips/<skill>.zip` | One zip per skill, `SKILL.md` at the zip root, Microsoft file set | Copilot Chat, Copilot Studio, Agent Builder, Cowork upload |
| `dist/skills-zips-foldered/<skill>.zip` | One zip per skill, `<skill>/SKILL.md` inside, Microsoft file set | Tools that check the folder name against the skill name (Claude apps) |
| `dist/cowork-core/<skill>/` | The curated set listed in `tools/cowork-core.txt` (50 at most), Microsoft file set | Copilot Cowork personal skills: copy into OneDrive `/Documents/Cowork/skills/` |
| `dist/m365-apps/<plugin>/` and `dist/m365-apps/<plugin>.zip` | One app package per plugin (10 packages): `manifest.json`, `color.png` (192x192), `outline.png` (32x32), `skills/` | Deploying plugins to Copilot Cowork and Copilot Chat through the admin centre or a sideload |
| `dist/release/` | Every bundle as a file with a unique name (`m365-<plugin>.zip`, `<plugin>.zip`, `all-skills.zip` and so on) | Attaching to a GitHub release |

## Microsoft file set

The Microsoft bundles (`skills-zips`, `skills-zips-foldered`, `cowork-core`, `m365-apps`) carry only `SKILL.md`, `references/`, `examples/`, `adapters/*.md` and `office-scripts/`. Apps Script files (`*.gs`), `evals/` and anything else are left out, because Copilot does not accept `.gs` and the extra files only count against the companion file limits. `dist/skills/` and `dist/plugins/` keep every file. The one skill with an Apps Script file is `project-management-tracker`.

## Size report

Each run prints the `SKILL.md` files over 20,000 characters (Copilot Chat recommendation; hard limit for instructions in Agent Builder) and over 500 lines (Agent Skills standard advice), and then the list of skills that cannot go into Agent Builder. The report is informational and does not fail the run. Change `SIZE_CHAR_LIMIT` or `SIZE_LINE_LIMIT` in `package.py` to move the thresholds.

## Choosing the Cowork set

Edit `tools/cowork-core.txt`: one skill name per line, comments start with `#`. The script fails if the list has more than 50 entries, names a skill that does not exist, or lists a chain without all of its step skills. Order does not matter. The list feeds `dist/cowork-core/` only.

## The app packages

- One package per plugin, `pm-all` and the nine content plugins. A package holds at most 20 `agentSkills`, and the script fails loudly, naming the plugin, if any plugin has more than 20 skills (the largest today is `pm-strategy` with 18). Each package holds every skill of its plugin.
- Manifest version 1.28 with only the fields in Microsoft's Cowork plugin example (https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-plugin-development): `$schema`, `manifestVersion`, `version`, `id`, `developer`, `name`, `description`, `icons`, `accentColor`, `agentSkills`. The root schema rejects any other field. Newer schema versions exist (1.31 at the time of writing). To change the version, edit `MANIFEST_VERSION` and `SCHEMA_URL` in `package.py`.
- App ids are UUIDs generated once per plugin into `tools/m365-app-ids.json`. Commit that file so updates reuse the same ids.
- Name and descriptions are per plugin: `PM Superic Skills: <Label>`, a short description from `PLUGIN_BLURBS` in `package.py` (80 characters at most), and a full description built from the plugin's `plugin.json`. The script fails if a name or description is too long or a new plugin has no entry in `PLUGIN_BLURBS`.
- Developer name and URLs come from the README repository link. The privacy URL points at the repository and the terms URL at its licence as placeholders: replace them in `package.py` if you host real pages. The icons are plain placeholders.
- Check the manifest against the current schema before publishing.
