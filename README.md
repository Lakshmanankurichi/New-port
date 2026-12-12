# Lakshmanan · Portfolio (React + TypeScript + Vite + Tailwind)

## Fastest way to publish (no coding)
1. Open https://app.netlify.com/drop
2. Drag the **dist** folder onto the page.
3. Your site is live. Rename it in Netlify under Site settings.

`dist` is the ready-built website. Open-and-host, nothing to install.

## Edit your content
All text lives in two files. Change them, then rebuild (below).
- `src/data/site.ts` - name, intro, about, **email / LinkedIn / Behance / résumé**, side-quest links
- `src/data/projects.ts` - all 7 case studies (same structure for every one)

Prototype links: in `projects.ts`, set `shareUrl` for GISSOM (Adobe XD) and
Shared Services (Figma). Until then they show a preview that opens Behance.

## Add your images (exact, case-sensitive names)
| What | Put it here |
|---|---|
| Listenup cover | set `cover: 'assets/work/listenup.jpg'` in projects.ts and add the file |
| Process artifacts (optional) | `public/assets/process/<slug>-research.jpg`, `-card-sorting.jpg`, `-sketching.jpg`, `-wireframing.jpg`, `-ui-design.jpg`, `-prototype.jpg` |
| Schneider before/after | `public/assets/schneider/design-system-before.jpg`, `design-system-after.jpg`, `home-before.jpg`, `home-after.jpg` |
| Side quests (sharper) | replace files in `public/assets/side-quests/` (1200px+ wide) |

Slugs: gissom, shared-services, icls, schneider, lereta, akzonobel, listenup.
Missing images never show as broken: process steps keep their line illustration,
and before/after sliders stay hidden until both images exist.

## Rebuild after editing (one-time setup on your Mac)
1. Install Node.js LTS from https://nodejs.org (click the big green button, run the installer).
2. Open **Terminal**, type `cd ` (with a space), drag this folder into Terminal, press Enter.
3. Run `npm install` (first time only).
4. Run `npm run dev` and open the link it shows to preview while editing.
5. Run `npm run build` - a fresh `dist` folder is created. Drag it to Netlify Drop again.

Or connect the folder to GitHub + Vercel/Netlify for automatic deploys.

## Notes
- Personas are proto-personas from real project roles; emotion curves are qualitative.
- Metrics shown are only those from your portfolio deck (ICLS 30-40%, Shared Services 25%, Schneider 25%, AkzoNobel 4 platforms). Verify before publishing.
- Pages use hash links (#/work/gissom) so they work on any host without settings.
