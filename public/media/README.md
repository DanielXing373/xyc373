# Media

Photos, videos, and PDFs used by the site. Paths are set in `src/content/site.ts`.

- `portrait.jpg` — hero
- `education/` — school marks
- `pgwhite/`, `vr/` — featured projects
- `print-3d/`, `rapid-prototyping/`, `ai-ethics/`, `figma-app/` — interests
- `intern-1/`, `intern-2/`, `intern-3/` — internships

Résumé PDF: `public/resume.pdf`

## Which `type` to use in `site.ts`

| type        | for                              | behaviour                                                  |
| ----------- | -------------------------------- | ---------------------------------------------------------- |
| `image`     | jpg / png stills                 | lazy-loaded; next/previous slides are pre-fetched          |
| `video`     | clips with sound                 | play button; nothing downloads until it is played          |
| `animation` | short silent loops (GIF-like)    | plays by itself only while on screen; muted; no controls   |

Always give `video` and `animation` a `poster` (`name-poster.jpg`, same folder). It is the only part that loads with the page.

## Preparing files

- **Stills**: long edge about 1600–2000 px, JPEG quality ~80. Keep each under ~500 KB unless it is a text-heavy poster people will zoom into.
- **Videos**: H.264 MP4, 720p, `+faststart`, loudness normalized to about -24 LUFS. Never commit raw camera files; keep each video well under 50 MB.
- **Never commit GIFs.** Convert them to an `animation` MP4 (about 10× smaller):

  ```bash
  ffmpeg -i clip.gif -an -movflags +faststart -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -vf "hqdn3d=1.5:1.5:3:3,scale=trunc(iw/2)*2:trunc(ih/2)*2" clip.mp4
  ffmpeg -i clip.mp4 -frames:v 1 -q:v 4 clip-poster.jpg
  ```

- **Poster for a video**: `ffmpeg -ss 1.2 -i clip.mp4 -frames:v 1 -q:v 4 clip-poster.jpg`
