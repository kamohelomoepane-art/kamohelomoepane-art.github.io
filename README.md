# Kamohelo Moepane: personal portfolio website

Live site: https://kamohelomoepane-art.github.io

This is a static website built with Astro and hosted free on GitHub Pages. Every change you save to the `main` branch is built and published automatically (about 1 to 2 minutes). Everything in this repository is **public**, including anything you type here. Never add certificates, ID documents, transcripts, passwords or tokens.

## How the files are organised

- `src/content/` holds ALL your content. You only edit files here.
- `public/images/` holds photos and screenshots. `public/cv/` holds your CV.
- Everything else (`src/pages`, `src/components`, `src/styles`) is the design. Leave it alone.

If you type an invalid value (for example a wrong certification status), the build stops and the old site stays live. Open the red "Actions" run on GitHub to read the message.

## Editing from your phone

Open the repository in your browser, open the file, tap the pencil icon, edit, then tap "Commit changes". Use "Request desktop site" if the editor looks cramped. Uploading files: open the folder, tap "Add file", then "Upload files".

## Recipes

**Add a qualification.** Copy a file in `src/content/education/`, give it a new name, and change the values. `order` controls the position (1 is first).

**Change a certification status.** Open its file in `src/content/certifications/`. Change `status:` to exactly one of: `Planned`, `In Progress`, `Completed`. When it is Completed, add `date:` (for example `date: March 2027`). Never mark something Completed until you have it.

**Add a project.** Copy a file in `src/content/projects/`. Set `category` to a file name in `src/content/categories/` (without `.yaml`). Set `type` to one of: Academic team, Academic coursework, Self-directed, Home lab, Guided exercise. Fill only the fields you have; empty ones are hidden. New categories: copy a file in `src/content/categories/`.

**Add a photo or screenshot.** Upload the image to `public/images/` (this is the folder that gets published). In content files, refer to it as `/images/your-file.webp`, NOT `public/images/...` and NOT `src/...`. Always write alt text. For your profile photo: upload `kamohelo.webp` to `public/images/`, then in `src/content/profile/profile.json` set `"photo": "/images/kamohelo.webp"` and `"photoAlt": "..."`. Ideal photo: 1200 by 1200 pixels, square, head and shoulders. Compress at squoosh.app (WebP, under 200 KB).

**Add a Knowledge Base entry.** Copy `docs/knowledge-template.md` into `src/content/knowledge/` with a new file name. If it is not your own work, set `origin: Not my own work` and add a `source:` line, or the build will refuse it.

**Update the learning log.** Add a file to `src/content/learning/` named like `2027-01.md`, using the existing file as a pattern.

**Replace your CV.** Upload your PDF to `public/cv/` named exactly `Kamohelo-Moepane-CV.pdf` (replace the old one). Then set `"cvUpdated"` in `src/content/profile/profile.json` to today's date. The Download CV buttons appear only when this file exists.

**Change your email, phone or links.** Edit `src/content/profile/profile.json`. Set `showEmail` or `showPhone` to `false` to hide them.

## Backup and undo

GitHub keeps every version. To undo: open the repository, tap "Commits", open the bad commit, then use "Revert". For a backup, download the repository as a ZIP now and then (Code, Download ZIP) and keep it in your own storage.

## Maintenance (plain language)

- Every 3 to 6 months, check that the Actions tab shows green ticks.
- Dependency versions are pinned, so nothing changes by itself. Update only when something breaks or once or twice a year, and test before publishing.
- `npm audit` reports a moderate warning inside Astro's build tools. It does not affect visitors, because it never ships in the website.
- Never commit passwords, tokens or private documents.
