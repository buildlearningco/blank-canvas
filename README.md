# Aerythm website

The public website for **Aerythm**, our Conrad Challenge 2026–27 entry (Health & Nutrition).
Conrad asks for a website that describes the team, the innovation and its intended impact to the general public.

It's a [Lovable](https://lovable.dev/projects/bb54aad9-ff32-4187-b934-819e92af8b8e) project, synced both ways with this repo.

## Where things are

- **All the page text:** `src/components/AerythmSite.tsx` (one long file, top to bottom in page order)
- **Pictures:** `public/images/` (use them as `src="/images/your-file.jpg"`)
- **Page title and link preview:** `src/routes/index.tsx`
- **Fonts:** `src/routes/__root.tsx` · **extra styles:** bottom of `src/styles.css`

## How to edit

- **In Lovable:** describe the change in the chat (e.g. "replace [n] survey responses with 86"), or use Visual edits to change text directly. Lovable commits to this repo.
- **On GitHub:** open `src/components/AerythmSite.tsx`, click the pencil icon, edit the text, then "Commit changes". It syncs back into Lovable.
- **Add a picture:** upload it to `public/images/` (Add file → Upload files), then swap the grey placeholder box for `<img src="/images/your-file.jpg" alt="what it shows" style={{ width: "100%", borderRadius: "20px" }} />`.
- Only edit text between tags. If you break the code, Lovable shows an error; ask it to fix it or undo the commit.
- Never force-push or rewrite history: Lovable loses its project history.

## Still to fill in

Search `AerythmSite.tsx` for `[` to find every placeholder:

- [ ] Survey: number of responses, the % and the main finding
- [ ] Pilot: doses logged so far, and one thing the pilot showed
- [ ] Survey results chart (image)
- [ ] A quote from a pilot user or the teen we interviewed (with permission) and their name or role
- [ ] Test rig photo
- [ ] Cap test results, as each test is done
- [ ] Family plan and clinic/school licence prices
- [ ] Funding needed for the first 12 months, and the split
- [ ] Pilot partner (school or clinic)
- [ ] Innovation video (unlisted YouTube): see the comment in the video section
- [ ] Team photo
- [ ] Team email and the website address in the footer

Each grey box with a dashed outline (`class="placeholder"`) is waiting for a photo, chart or the video.

## Rules we keep

- No medical claims. Aerythm doesn't give medical advice or change anyone's dose.
- The Aerythm Cap is marked "in development" until it's built and tested.
- First names only. Use quotes, photos and Dr Thong's name only with permission.
- No pilot users' real names or health data on the site.

## Design

- Colours: white `#FFFFFF` (background), cream `#F4F0E7` (text on dark), ink `#16181D`, grey `#4A4F59`, navy `#1C2950`, orange `#EE5A24`
- Fonts: Newsreader (headings), Atkinson Hyperlegible Next (body), IBM Plex Mono (labels)
