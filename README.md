# Kamohelo Moepane: personal portfolio website

Live site: https://kamohelomoepane-art.github.io

A static website built with Astro and hosted free on GitHub Pages. Every change saved to the `main` branch is built and published automatically (about 1 to 2 minutes). **Everything in this repository is public.** Never add passwords, tokens, ID numbers, student numbers or unredacted documents.

## Where things live

- `src/content/` holds ALL your content. You normally edit only these files.
- `public/images/` holds photos, screenshots and documents. `public/cv/` holds your CV.
- `src/pages`, `src/components` and `src/styles` are the design. Leave them alone.

An invalid value (for example a status that is not allowed) stops the build, and the old site stays live. Open the red run under the "Actions" tab to read the message.

## Editing from your phone

Open the file in your browser on GitHub, tap the pencil icon, edit, then tap "Commit changes". To upload a file, open the folder, tap "Add file", then "Upload files".

## Recipes

**Add or change a qualification.** `src/content/education/`. Copy a file and change the values. `status` must be: Completed, Awaiting conferral or Provisionally accepted. `order` sets the position.

**Add your official Diploma certificate.** Cover your ID number, student number and date of birth first (see "Documents" below). Save the image as `public/images/documents/diploma-certificate.webp`. In `src/content/education/1-diploma.yaml`, add it under `evidence:` and delete the `pendingDocument:` line. Change `status:` to `Completed` once it is conferred.

**Add a certificate.** `src/content/certifications/`. Only completed certificates are accepted: `status` must be `Completed`. `kind` is `Certificate` or `Course certificates`. Put the certificate image in `public/images/evidence/` and list it under `evidence:`. Cisco wording must stay exactly as in the existing Cisco file.

**Add a project or lab.** `src/content/projects/`. Copy `portfolio-website.md`. Set `category` to `networking-labs`, `web-ai-projects` or `academic-projects`. `type` must be one of: Lab, Guided exercise, Personal learning project, Demonstration, Client work, Academic project. Only use Client work for real client work. Fill only the fields you have; empty ones are hidden. Screenshots go in `public/images/projects/` and are listed under `screenshots:` with alt text.

**Add a project category.** Copy a file in `src/content/categories/` (it needs a title, description and emptyMessage).

**Add a Knowledge Base entry.** Copy `docs/knowledge-template.md` into `src/content/knowledge/`. If it is not your own work, set `origin: Not my own work` and add a `source:` line.

**Add a learning log entry.** Create `src/content/learning/2027-01.md` using this pattern:
```
---
month: 2027-01
title: What you are studying
progress: One line on how it is going.
---
```
The "Currently learning" panel appears on the Home and About pages once there is at least one entry.

**Replace your CV.** Upload your PDF to `public/cv/` named exactly `Kamohelo-Moepane-CV.pdf`, then set `"cvUpdated"` in `src/content/profile/profile.json`. The CV page and Download buttons appear only when this file exists. Check that it matches the website first.

**Change email, phone, links or photo.** Edit `src/content/profile/profile.json`. Photos go in `public/images/`.

## Documents (read before publishing any)

Cover your ID number, student number and date of birth BEFORE uploading. Publish only images of the redacted document, never the original PDF: original files can hold hidden details, and once uploaded to a public repository they stay in its history even if deleted later.

## Backup and undo

GitHub keeps every version. To undo: open the repository, tap "Commits", open the bad commit, use "Revert". For a backup, download the repository as a ZIP now and then (Code, Download ZIP) and keep it in your own storage.

## Maintenance (plain language)

- Every 3 to 6 months, check that the Actions tab shows green ticks.
- Versions are pinned, so nothing changes by itself. Update only when something breaks, and test before publishing.
- `npm audit` shows a moderate warning inside Astro's build tools. It does not reach visitors.
