# Aerythm website

The public website for **Aerythm**, our Conrad Challenge 2026–27 entry (Health & Nutrition).
Conrad asks for a website that describes the team, the innovation and its intended impact to the general public.

It's a [Lovable](https://lovable.dev/projects/bb54aad9-ff32-4187-b934-819e92af8b8e) project, synced both ways with this repo.

## Where things are

- **What changes often:** `src/content/site.ts`. Test results, the plan, sources, and everything still to fill in.
- **Each section's words:** `src/components/site/`, one file per section (`Hero.tsx`, `Problem.tsx`, `Press.tsx` ...). `src/components/AerythmSite.tsx` sets the order.
- **Colours, type and layout:** `src/styles/site.css`
- **3D model:** `public/models/aerythm-cap-b4.glb`, converted from the Rev B4 STL files. `src/lib/cap-scene.ts` draws it; `src/lib/cap-model.ts` holds the press rules, copied from the cap code.
- **App recordings:** `public/media/` · **pictures:** `public/images/`
- **Page title and link preview:** `src/routes/index.tsx`

## How to edit

- **In Lovable:** describe the change in the chat (e.g. "set surveyResponses to 86"). Lovable commits to this repo.
- **On GitHub:** open the file, click the pencil icon, edit, then "Commit changes". It syncs back into Lovable.
- Only edit text between tags or inside quotes. If you break the code, Lovable shows an error; ask it to fix it or undo the commit.
- Never force-push or rewrite history: Lovable loses its project history.

## Still to fill in

These are `null` in `src/content/site.ts`. The page hides each one until you give it a value, so visitors never see an empty box.

- [ ] `surveyResponses` and `surveyFinding`
- [ ] `pilotDosesLogged` and `pilotFinding`
- [ ] `quote`, with permission
- [ ] `capPhoto`: the printed cap or the test rig
- [ ] `teamPhoto`
- [ ] `videoEmbedUrl`: the innovation video
- [ ] `contactEmail`

Also update `capTests` in the same file as each test is done. Include the ones that fail.

## Rules we keep

- No medical claims. Aerythm doesn't give medical advice or change anyone's dose.
- The Aerythm Cap is marked "in development" until it's built and tested.
- First names only. Use quotes, photos and Dr Thong's name only with permission.
- No pilot users' real names or health data on the site.

- Real app recordings use a test profile, and the page says so.
- Simulations are labelled as simulations.

## Design

- Apricot `#EE8450` is the inhaler people already have. Violet `#55419A` is what Aerythm adds. The 3D model uses the same rule.
- Grounds: haze `#D9D2EE`, lilac `#F1EEF9`, peach `#FCEFE6`, night `#1D1533`, white. Text: ink `#241A3A`
- Font: Instrument Sans, installed from npm. Colours are at the top of `src/styles/site.css`; the canvas colours are in `CapStage.tsx` and `cap-scene.ts`
- A full dot means "in use", a half dot "in development", a ring "planned"
