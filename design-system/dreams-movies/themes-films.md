# Dreams Movies: six film themes (art direction)

Research notes for six selectable colour themes. Each one swaps the tokens already used in `src/app/globals.css` (`--background`, `--surface`, `--surface-2`, `--surface-3`, `--line-2`, `--foreground`, `--text-2`, `--muted`, `--faint`, `--accent`, `--on-accent`, `--accent-hi`, `--accent-soft`, `--heart`) through an `html[data-theme="…"]` block, the same way the existing `rouge` theme works.

How this was researched (December 2026):
- Film descriptions come from criticism and reference pages, listed under each film.
- Palettes were sampled from the images: Studio Ghibli's official still and the chosen Commons files were opened and averaged pixel by pixel. They were then adjusted for legibility.
- All contrast ratios use the WCAG 2.x relative-luminance formula, computed with a script rather than estimated.
- Every Commons page was fetched to confirm the file, its size and its licence. Some `upload.wikimedia.org` URLs answered HEAD requests with HTTP 429 (rate limiting). Their Commons pages resolved, and several files were downloaded through the fetch tool and opened.
- Pinterest and Film-Grab were not used as file sources. No film still other than Ghibli's free-to-use set is proposed for shipping.

Shared conventions:
- `--accent` is for buttons, links and active markers, and is at least 3:1 against `--background`. Where it is below 4.5:1, small link text uses `--accent-hi`, as stated per theme.
- `--heart` is the like icon (an icon or graphic, so 3:1 is the floor; most heart colours reach 4.5:1 on `--background`).
- `--faint` is decorative only (placeholders, disabled states, dividers), never body text.
- Background images sit under a scrim (`linear-gradient(var(--background) / 0.75–0.9)`), so text contrast is always measured against the solid token, not the photo.

---

## 1. Le vent se lève / The Wind Rises (Miyazaki, 2013): theme `vent`

### Visual identity
The film is painted in high-summer daylight: saturated cerulean skies, towering cumulus clouds and wind-combed grass. Most of its sky backgrounds were painted by Yoichi Nishikawa, who says this film earned him the nickname of Ghibli's "painter of clouds" (ANN). Studio Ghibli's official still of Nahoko painting on the hill (`kazetachinu024.jpg`, sampled for this palette) shows the key colours: a flat sky blue (#0087B5), cloud white-grey (#D6DDE5), a cream parasol, lime-to-mid green grass (#6FBA49 / #27883F trees), a butter-yellow dress (#EAD496) and pink wildflowers. Critics note that Miyazaki's colour comes from his long collaboration with colour designer Michiyo Yasuda (No Film School), and that the palette darkens as the story moves toward war (God is a Geek). The theme therefore takes the bright, paper-like "summer sketchbook" side for the interface, with the white parasol as its emblem and Jiro's pencil drawings and paper airplanes as secondary motifs.

### Palette: light scheme (`color-scheme: light`)
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#F4EFE1` | parasol / drawing-paper cream |
| Surface | `--surface` | `#FFFDF6` | parasol highlight |
| Surface 2 | `--surface-2` | `#E3EEF2` | pale sky haze |
| Surface 3 | `--surface-3` | `#D5E4EA` | cloud shadow |
| Border | `--line-2` | `#C9D6C3` | sage (grass in shade, desaturated) |
| Foreground | `--foreground` | `#1F3340` | deep ink-blue (pencil line) |
| Text 2 | `--text-2` | `#34495A` | |
| Muted | `--muted` | `#4E6470` | |
| Faint (decorative) | `--faint` | `#8A9AA2` | |
| Accent | `--accent` | `#00739A` | the sky (#0087B5) darkened for text |
| On accent | `--on-accent` | `#FFFFFF` | |
| Accent hover | `--accent-hi` | `#005F80` | |
| Heart | `--heart` | `#B8466E` | hillside wildflowers, deepened |
| Extras | `--sky` `#0087B5`, `--grass` `#6FBA49`, `--tree` `#27883F`, `--dress` `#EAD496` | | sampled from the still |

Contrast (computed):
- Foreground on background: 11.38:1. On surface: 12.85. On surface 2: 11.07. On surface 3: 10.04.
- Text 2 on background: 8.14:1.
- Muted on background: 5.41:1. On surface 2: 5.26. On surface 3: 4.77.
- Accent on background: 4.66:1, so it is AA even for small link text. On surface: 5.26. On surface 2: 4.54.
- White on accent (button label): 5.36:1.
- Heart on background: 4.42:1. On surface: 4.98 (icon, above 3:1).
- Do not use `--sky` #0087B5 for text: it is only 3.47:1 on the background. Use it for decoration only.

### Fonts (Google Fonts)
- **Shippori Mincho B1** for display: Japanese and Latin. A Meiji/Taisho-flavoured mincho with ink traps, matching the film's 1920s–30s setting. Use it for titles and a `風立ちぬ` kicker.
- **Klee One** for annotations (ratings, dates, "notes de carnet"). It is a pencil-stroke Japanese/Latin hand that echoes Jiro's sketchbooks.
- Body text stays **Jost** (current UI font).

### Background image (free to use)
Idea: the white parasol on the hill, full-bleed in the hero, sky side under the text. Elsewhere, a cream-paper scrim.

Studio Ghibli's free stills: Ghibli publishes these on https://www.ghibli.jp/info/013344/ with the note 「常識の範囲でご自由にお使いください」, meaning use freely within the bounds of common sense. This is not an open licence: Ghibli keeps the copyright. It fits a personal, non-commercial diary. Credit the film as **© 2013 Hayao Miyazaki/Studio Ghibli, NDHDMTK**, the notice shown on https://www.ghibli.jp/works/kazetachinu/. Do not resell, and do not redistribute the images as a pack.

1. **Chosen: Nahoko and Jiro under the parasol on the hill.** https://www.ghibli.jp/gallery/kazetachinu024.jpg. 1920 × 1038 px, verified: the file was opened and its pixels sampled. Sky on the left, so place text on the left third.
2. Nahoko launching back Jiro's paper airplane from the hotel balcony, above a sea of green trees: https://www.ghibli.jp/gallery/kazetachinu028.jpg. 1920 × 1038 px, HTTP 200.
3. Nahoko in the gust, holding her hat, with grass and cumulus behind her: https://www.ghibli.jp/gallery/kazetachinu023.jpg. 1920 × 1038 px, HTTP 200. Good for the profile banner.
- For Caproni's dream, the cumulus sky with Jiro beside a plane is `kazetachinu022.jpg` (same size).

### Signature motif: "le vent"
Thin wind streaks and a drifting paper airplane.
```css
html[data-theme="vent"] .hero::after { /* wind streaks */
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: repeating-linear-gradient(172deg, transparent 0 46px, rgb(255 253 246 / .55) 46px 47px, transparent 47px 120px);
  mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent);
  animation: wind 9s linear infinite;
}
@keyframes wind { to { background-position: 480px 0; } }
@media (prefers-reduced-motion: reduce) { html[data-theme="vent"] .hero::after { animation: none; } }
```
Section titles get a small inline-SVG paper plane (`::before`, 14 px, `--accent`) that rotates −8° on hover. The like button's filled state could be a tiny parasol instead of a heart (optional).

### Sources
- Official stills and terms: https://www.ghibli.jp/works/kazetachinu/ , https://www.ghibli.jp/info/013344/
- Cloud backgrounds, Yoichi Nishikawa: https://animenewsnetwork.com/convention/2024/all-the-news-from-anime-expo/the-art-of-clouds-yoichi-nishikawa-journey-goh-q-a/.212591
- BFI gallery of the film's landscape art: https://www.bfi.org.uk/sight-and-sound/gallery-landscape-art-wind-rises
- Colour and Michiyo Yasuda: https://nofilmschool.com/2017/07/how-hayao-miyazaki-uses-color-tell-stories
- Palette darkening with the story: https://godisageek.com/2014/05/the-wind-rises-review/
- Painterly light: https://api.thecrimson.com/article/2014/2/21/the-wind-rises-review

---

## 2. Rêves / Dreams (Kurosawa, 1990): theme `reves`

### Visual identity
*Dreams* is eight vignettes, each with its own palette (BenQ colour-design piece; Slant notes imagery "saturated with chromatic detail"). In "Crows", an art student walks into Van Gogh's paintings and ends in *Wheatfield with Crows*. For this, Kurosawa had a barley field replanted with wheat and released about 100 crows on cue, and Martin Scorsese plays Van Gogh (Wikipedia). The palette follows the painting itself. Sampled from the Van Gogh Museum canvas (Commons file), the dominant colours are a night-blue storm sky (#183858 / #182848 / #285888) and ochre-gold wheat (#B89838 / #C8A838), with a red-brown path and green verges. The other segments supply accents:
- "Sunshine through the Rain": the kitsune wedding procession in a misty forest, under an ILM rainbow.
- "The Peach Orchard": blossom pink, with petals thrown by hand.
- "Village of the Watermills": shot at the Daio wasabi farm in Nagano, water-green with flowers.
The cinematographers were Takao Saito and Shoji Ueda.

### Palette: dark scheme
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#101A2B` | storm sky, darkest |
| Surface | `--surface` | `#17253B` | |
| Surface 2 | `--surface-2` | `#1F3150` | sky mid-tone (#183858 family) |
| Surface 3 | `--surface-3` | `#2A3F63` | |
| Border | `--line-2` | `#2E4468` | |
| Foreground | `--foreground` | `#F1E6C4` | pale wheat |
| Text 2 | `--text-2` | `#D4CBB0` | |
| Muted | `--muted` | `#A9B3C6` | cloud blue-grey |
| Faint (decorative) | `--faint` | `#6C7A93` | |
| Accent | `--accent` | `#D9AE3C` | wheat gold (#C8A838 brightened) |
| On accent | `--on-accent` | `#101A2B` | |
| Accent hover | `--accent-hi` | `#E8C55A` | |
| Heart | `--heart` | `#E0563F` | the red-earth path |
| Extras | `--crow` `#0B0E14`, `--verge` `#3D7A4B`, `--peach` `#F2B8C6`, `--mist` `#C9D3CF` | | |

Contrast (computed):
- Foreground on background: 13.99:1. On surface: 12.36. On surface 2: 10.45. On surface 3: 8.47.
- Text 2 on background: 10.77:1.
- Muted on background: 8.26:1. On surface 3: 5.00.
- Accent on background: 8.36:1. On surface 2: 6.24.
- Background colour on accent (button label): 8.36:1.
- Heart on background: 4.63:1. On surface: 4.08. On surface 2: 3.45 (icon, above 3:1).

### Fonts
- **Cormorant Garamond**, italic for titles. A high-contrast Garamond with a 19th-century painter's-catalogue feel. It pairs with the Van Gogh museum walls of the segment and stays close to the app's Bodoni.
- **Yuji Syuku** for Japanese accents. A brush-written Japanese face for 夢 and the segment names (日照り雨, 桃畑, 鴉, 水車のある村), standing in for Kurosawa's own calligraphic title cards.

### Background image (public domain)
1. **Chosen: Vincent van Gogh, *Wheatfield with Crows* (1890), Van Gogh Museum.**
   - File: https://upload.wikimedia.org/wikipedia/commons/d/d3/Vincent_Van_Gogh_-_Wheatfield_with_Crows.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Vincent_Van_Gogh_-_Wheatfield_with_Crows.jpg
   - 4921 × 2361 px, HTTP 200, opened and sampled. Public domain (PD-Art; Public Domain Mark 1.0).
   - Its 2.08:1 panorama fits a cinemascope hero. Keep the sky band (top 45 %) under the text.
2. Van Gogh, *The Langlois Bridge at Arles with Women Washing* (1888), Kröller-Müller Museum. The student enters this painting first in the segment.
   - File: https://upload.wikimedia.org/wikipedia/commons/7/73/Van_Gogh_-Die_Br%C3%BCcke_von_Langlois_in_Arles_mit_W%C3%A4scherinnen.jpeg
   - Commons page: https://commons.wikimedia.org/wiki/File:Van_Gogh_-Die_Br%C3%BCcke_von_Langlois_in_Arles_mit_W%C3%A4scherinnen.jpeg
   - 3876 × 3228 px. Public domain.
3. Utagawa Hiroshige, *Fox Fires on New Year's Eve at the Changing Tree, Ōji* (1857). A night-blue kitsune image for a "Sunshine through the rain" variant.
   - MET scan: https://upload.wikimedia.org/wikipedia/commons/3/31/%E5%90%8D%E6%89%80%E6%B1%9F%E6%88%B8%E7%99%BE%E6%99%AF_%E7%8E%8B%E5%AD%90%E8%A3%85%E6%9D%9F%E3%82%91%E3%81%AE%E6%9C%A8%E5%A4%A7%E6%99%A6%E6%97%A5%E3%81%AE%E7%8B%90%E7%81%AB-Shozokuenoki_Tree_at_Oji-_Fox%E2%80%93fires_on_New_Years_Eve_MET_DP121555.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:%E5%90%8D%E6%89%80%E6%B1%9F%E6%88%B8%E7%99%BE%E6%99%AF_%E7%8E%8B%E5%AD%90%E8%A3%85%E6%9D%9F%E3%82%91%E3%81%AE%E6%9C%A8%E5%A4%A7%E6%99%A6%E6%97%A5%E3%81%AE%E7%8B%90%E7%81%AB-Shozokuenoki_Tree_at_Oji-_Fox%E2%80%93fires_on_New_Years_Eve_MET_DP121555.jpg
   - 2624 × 3875 px, portrait. CC0.
   - Brooklyn Museum scan, public domain: https://commons.wikimedia.org/wiki/File:Hiroshige,_New_Year%27s_Eve_foxfires_at_the_changing_tree,_Oji,_1857.jpg (3352 × 5115 px).

### Signature motif: impasto strokes and crows
Under titles, a row of short skewed "brush strokes" in wheat and sky colours. Every few seconds, three small crow glyphs (`︶` rotated, or a 10 px SVG "v") drift across the hero.
```css
html[data-theme="reves"] .title-rule {
  height: 10px;
  background: repeating-linear-gradient(100deg,
    #C8A838 0 7px, transparent 7px 10px, #E8C55A 10px 15px, transparent 15px 19px,
    #285888 19px 25px, transparent 25px 29px);
  transform: skewY(-2deg);
  mask-image: linear-gradient(90deg, #000 70%, transparent);
}
```

### Sources
- Segments, production facts, cinematographers: https://en.wikipedia.org/wiki/Dreams_(1990_film)
- Each segment's own palette: https://www.benq.com/en-me/knowledge-center/knowledge/akira-kurosawa-dreams-showcase-of-color-design-and-emotion.html
- Criterion Blu-ray review: https://www.slantmagazine.com/dvd/akira-kurosawas-dreams/
- "Crows" essay: https://www.sensesofcinema.com/2022/feature-articles/suicide-and-genius-insights-into-one-episode-of-akira-kurosawas-dreams/
- Scorsese as Van Gogh: https://www.openculture.com/2016/03/martin-scorsese-plays-vincent-van-gogh-in-a-short-surreal-film-by-akira-kurosawa.html

---

## 3. Close-Up / نمای نزدیک (Kiarostami, 1990): theme `closeup`

### Visual identity
*Close-Up* began with a magazine article. Kiarostami read in *Sorush* the story of Hossain Sabzian, the man who passed himself off as Mohsen Makhmalbaf, and dropped another project to film it. The real people re-enact their roles, and Kiarostami was allowed to film the actual trial (Wikipedia). Its texture is plain and documentary: the *New York Times* called it a "radically drab cinéma-vérité style" (quoted on Wikipedia/Criterion). The grainy courtroom footage, shot with a close-up lens and a second camera, contrasts with the staged scenes (Criterion essay, Wikipedia). The film ends warmly:
- Makhmalbaf picks Sabzian up on his motorbike.
- They stop to buy a pot of flowers for the Ahankhah family.
- Most of the soundtrack drops out.
Cinematographer: Ali-Reza Zarrindast. Format: 1.33:1.

The theme is the film's paper trail: newsprint, typewritten court records and grey Tehran daylight, with one warm accent for the flowers.

### Palette: light scheme (newsprint)
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#EDE6D6` | aged newsprint |
| Surface | `--surface` | `#F6F1E6` | fresh page |
| Surface 2 | `--surface-2` | `#E2D9C5` | |
| Surface 3 | `--surface-3` | `#D6CBB3` | |
| Border | `--line-2` | `#C4B89F` | column rules |
| Foreground | `--foreground` | `#1E1B16` | press ink |
| Text 2 | `--text-2` | `#3A342B` | |
| Muted | `--muted` | `#5E5648` | |
| Faint (decorative) | `--faint` | `#8C8270` | |
| Accent | `--accent` | `#1F5F6B` | faded Tehran tile-teal, typewriter-ribbon blue |
| On accent | `--on-accent` | `#FFFFFF` | |
| Accent hover | `--accent-hi` | `#174C56` | |
| Heart | `--heart` | `#B8322A` | the flowers on the motorbike |
| Extras | `--dust` `#B9A988` (Tehran dust), `--grain` `rgb(30 27 22 / .06)` | | |

Contrast (computed):
- Foreground on background: 13.80:1. On surface: 15.24. On surface 2: 12.23. On surface 3: 10.67.
- Text 2 on background: 9.90:1.
- Muted on background: 5.82:1. On surface 2: 5.16. On surface 3: 4.50.
- Accent on background: 5.81:1. On surface: 6.41. On surface 2: 5.15.
- White on accent (button label): 7.22:1.
- Heart on background: 4.79:1. On surface: 5.28. On surface 2: 4.24.

If a dark variant is wanted to stay close to the "argentique" base, invert to background `#17140F` and foreground `#EDE6D6`, keeping the accent at `#5FA3AE` and the heart at `#E0604F`. Recompute the ratios before shipping that variant.

### Fonts
- **Lalezar** for display: Persian and Latin. Borna Izadpanah designed it after the hand-painted cinema signage of Lalezar Street, Tehran's historic cinema district, which makes it the closest free face to Iranian film-poster lettering. Use it for `نمای نزدیک` and the titles.
- **Vazirmatn** for Persian body text, if any.
- **Courier Prime** for "court-record" metadata (dates, runtimes, ratings), set like typewritten transcripts.

### Background image (public domain / CC)
1. **Chosen: old paper scan as the page ground.** Use it under a newsprint-coloured multiply blend, plus the halftone motif below.
   - File: https://upload.wikimedia.org/wikipedia/commons/e/e8/Old_paper6.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Old_paper6.jpg
   - Author: Digital Yard Sale. Public domain (released by the author).
   - 2401 × 3500 px, 600 dpi. Tile or cover. Compress it: the original is 9 MB.
2. Hero alternative, a Tehran motorcycle park (2017), for the motorbike ending:
   - File: https://upload.wikimedia.org/wikipedia/commons/e/e5/20170418_Motorcycle_parking_Tehran.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:20170418_Motorcycle_parking_Tehran.jpg
   - Author: Evgeniy Isaev (Flickr "somiz"). **CC BY-SA 2.0**: credit is required, and a modified file must stay CC BY-SA.
   - 3572 × 2377 px. Desaturate it to about 40 % and add grain to match the 16 mm look.
- Not recommended: *Tehran Mosavvar* magazine scans on Commons (PD-Iran, 1979). Their subject is political protest, and they are only 1772 px wide.

### Signature motif: halftone grain and newspaper column
- A fixed overlay of 16 mm grain: an inline SVG `feTurbulence` as a data-URI, rendered once with `opacity: .08` and no animation, so it costs almost nothing.
- Images and posters get a newspaper halftone screen.
- Titles sit between a double hairline, like a newspaper column head.
```css
html[data-theme="closeup"] .poster::after {
  content: ""; position: absolute; inset: 0; mix-blend-mode: multiply; opacity: .18;
  background: radial-gradient(circle, #1E1B16 0.9px, transparent 1.1px) 0 0 / 4px 4px;
}
html[data-theme="closeup"] .section-title { border-block: 3px double var(--line-2); padding-block: .35em; }
```
Optional: a 300 ms audio-style "dropout" (`filter: blur(1px) grayscale(1)`) on hover over the hero, nodding to the ending's cut-out sound.

### Sources
- Production and story (Sorush article, trial, ending with flowers): https://en.wikipedia.org/wiki/Close-Up_(1990_film)
- Criterion edition (credits, 1.33:1): https://www.criterion.com/films/1092-close-up
- Criterion essay "Close-up: Prison and Escape" (second camera, close-up lens): https://www.criterion.com/current/posts/1492-close-up-prison-and-escape
- Kiarostami's style: https://en.wikipedia.org/wiki/Cinematic_style_of_Abbas_Kiarostami
- Blu-ray review: https://www.slantmagazine.com/dvd/close-up-1752/
- Lalezar typeface on Google Fonts: https://fonts.google.com/specimen/Lalezar

---

## 4. Twin Peaks / Fire Walk with Me (Lynch): theme `peaks`

### Visual identity
The Red Room / Black Lodge is the show's visual shorthand:
- Floor-to-ceiling red curtains on a black-and-white chevron floor. The floor was painted by Dave E. Robinson to look almost three-dimensional (Welcome to Twin Peaks).
- The chevron pattern descends from Cocteau's *Orphée*.
- The room stands out against the wood-panelled, naturalistic interiors of the rest of the town (Kenna Renee, Dazed).
- For the 2017 revival, the sets were rebuilt by Ruth De Jong, Cara Brower and Florencia Martin (The Spaces, Format).
- Red is Lynch's cue for dread. Douglas firs, coffee and cherry pie are the "daylight" counterpoints.
- The title logo is an outlined condensed geometric face, usually identified as ITC Avant Garde Gothic Condensed or ITC Benguiat (Fonts In Use, Art of the Title).

Sampling the chosen CC0 curtain photo gives pure black (#080808) and blood-reds from #680808 to #980808.

### Palette: dark scheme
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#0E0B0B` | the lodge black |
| Surface | `--surface` | `#1A1111` | |
| Surface 2 | `--surface-2` | `#2A1414` | curtain fold in shadow |
| Surface 3 | `--surface-3` | `#3A1A1A` | |
| Border | `--line-2` | `#4A1C1C` | |
| Foreground | `--foreground` | `#F2ECE4` | chevron off-white |
| Text 2 | `--text-2` | `#D8CEC4` | |
| Muted | `--muted` | `#B9A9A0` | |
| Faint (decorative) | `--faint` | `#7A6A64` | |
| Accent | `--accent` | `#D7263D` | curtain red (lit) |
| On accent | `--on-accent` | `#FFFFFF` | |
| Accent hover and link text | `--accent-hi` | `#F05A67` | |
| Heart | `--heart` | `#E8414F` | cherry |
| Extras | `--fir` `#1F3A2E`, `--logo-green` `#7FB08C`, `--coffee` `#4A2C1D`, `--chevron-dark` `#0B0B0B`, `--chevron-light` `#EDE8DC` | | |

Contrast (computed):
- Foreground on background: 16.70:1. On surface 3: 13.33.
- Text 2 on background: 12.64:1.
- Muted on background: 8.63:1. On surface 3: 6.89.
- Accent on background: 3.95:1. That is fine for buttons, markers and icons, but **use `--accent-hi` #F05A67 for small link text** (5.94:1 on the background, 5.27 on surface 2).
- White on accent: 4.96:1.
- Heart on background: 4.95:1. On surface 2: 4.39.
- Logo green on background: 7.93:1.

### Fonts
- **Questrial**, the closest free geometric to ITC Avant Garde. For the logo look, use `transform: scaleX(.82)` on large titles, `letter-spacing: -.02em`, and `-webkit-text-stroke: 1px var(--logo-green); color: transparent` for the outlined green credits.
- **Courier Prime** for "Diane, …" dictation notes (review drafts, timestamps).

### Background image (CC0 / public domain)
1. **Chosen: red stage curtain.**
   - File: https://upload.wikimedia.org/wikipedia/commons/0/0e/Curtain-939464.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Curtain-939464.jpg
   - Author: tommybuddy (Pixabay). **CC0 1.0**, Pixabay licence verified on 2017-05-24.
   - 3504 × 2336 px, HTTP 200, opened and sampled. Deep vertical folds falling into black at the top, ideal for headers.
2. Old-growth Douglas firs, Mt Hood National Forest, by Tom Iraci (U.S. Forest Service). Use it for a "daylight Twin Peaks" variant or the profile page.
   - File: https://upload.wikimedia.org/wikipedia/commons/a/a6/Mt_Hood_National_Forest%2C_douglas_fir_old_growth_%2837051406541%29.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Mt_Hood_National_Forest,_douglas_fir_old_growth_(37051406541).jpg
   - 5360 × 3588 px. **Public domain** (US federal work).
3. Alternatives:
   - Old-growth Douglas-fir, Malcolm Knapp Research Forest, BC, by Taylorkeraiff. **CC BY 3.0**, 3696 × 2448 px. https://commons.wikimedia.org/wiki/File:Old_growth_Douglas-fir,_Malcolm_Knapp_Research_Forest,_BC,_Canada.jpg (file: https://upload.wikimedia.org/wikipedia/commons/f/fd/Old_growth_Douglas-fir%2C_Malcolm_Knapp_Research_Forest%2C_BC%2C_Canada.jpg)
   - For the opening-credits waterfall: Snoqualmie Falls panorama, by Deathgleaner / Ilmari Karonen. CC BY-SA 3.0 / GFDL, 9551 × 2077 px. https://commons.wikimedia.org/wiki/File:Snoqualmie-Falls-panorama.jpg
   - Velvet curtain, close-up portrait framing, by IAVAI. CC BY-SA 4.0, 2322 × 4128 px. https://commons.wikimedia.org/wiki/File:Red_velvet_curtain.jpg

### Signature motif: the chevron floor
A 28 px strip of zig-zag floor under page titles. It is pure CSS, with no image. For a "floor in perspective" look, use `transform: perspective(300px) rotateX(55deg)` on the footer band.
```css
html[data-theme="peaks"] .title-floor {
  height: 28px;
  background:
    linear-gradient(135deg, #0B0B0B 25%, transparent 25%) -14px 0,
    linear-gradient(225deg, #0B0B0B 25%, transparent 25%) -14px 0,
    linear-gradient(315deg, #0B0B0B 25%, transparent 25%),
    linear-gradient(45deg,  #0B0B0B 25%, transparent 25%);
  background-size: 28px 28px;
  background-color: #EDE8DC;
}
/* curtain folds for the header, no image needed */
html[data-theme="peaks"] .site-header {
  background: repeating-linear-gradient(90deg, #5a0a0e 0 18px, #9e1b22 26px, #c8232c 30px, #7a0f15 38px, #3a0508 46px);
}
```

### Sources
- Red Room floor painter, carpet note: https://welcometotwinpeaks.com/behind-the-scenes/meet-the-unsung-hero-who-painted-the-original-black-lodge-for-david-lynch/
- 2017 sets: https://thespaces.com/inside-twin-peaks-scene-stealing-sets/ and https://www.format.com/magazine/features/design/twin-peaks-2017-art-director-cara-brower
- Lynch interiors, red and dread: https://kennarenee.substack.com/p/interiors-in-film-the-works-of-david and https://www.dazeddigital.com/artsandculture/article/35841/1/how-twin-peaks-set-the-standard-for-tv-aesthetics
- Lynch on curtain texture: https://www.slashfilm.com/703272/david-lynch-has-twin-peaks-red-room-memorized-right-down-to-the-curtain-texture-exclusive
- Title typography: https://fontsinuse.com/uses/17063/twin-peaks-opening-titles , https://www.artofthetitle.com/title/twin-peaks/ , https://eyeondesign.aiga.org/normality-tinged-with-perversion-david-lynchs-use-of-typography/

---

## 5. In the Mood for Love / 花樣年華 (Wong Kar-wai, 2000): theme `mood`

### Visual identity
Christopher Doyle and Mark Lee Ping-bin's images are built from three dominant colours, red, green and amber, each used symbolically: red for passion but also for danger and the forbidden (colorculture.org). *Film Comment* finds the palette more restrained than Wong's earlier films, mostly greys, whites and beiges, interrupted by large areas of red. It also notes:
- Maggie Cheung's cheongsams change from blue to red to green to mark the passing of days and months.
- The camera stays locked down in corridors, tiny rooms and the steps of the noodle stall.
*Dazed* lists lipstick-red curtains, a mustard-yellow carpet and jade-green office walls. To these the theme adds the film's amber lamplight, its rain and cigarette smoke, and the slow-motion walks set to Umebayashi's "Yumeji's Theme". It is a dark, warm and lacquered theme: oxblood surfaces, amber light, jade as a quiet second colour.

### Palette: dark scheme
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#140A0C` | night corridor |
| Surface | `--surface` | `#22100F` | |
| Surface 2 | `--surface-2` | `#3A171C` | damask in shadow |
| Surface 3 | `--surface-3` | `#4A1D24` | |
| Border | `--line-2` | `#5A2230` | |
| Foreground | `--foreground` | `#F3E6D3` | lamp-lit cream |
| Text 2 | `--text-2` | `#E0CDB5` | |
| Muted | `--muted` | `#C2A992` | cigarette-paper beige |
| Faint (decorative) | `--faint` | `#8A6F5E` | |
| Accent | `--accent` | `#E0A548` | amber lamp / mustard carpet |
| On accent | `--on-accent` | `#140A0C` | |
| Accent hover | `--accent-hi` | `#F0BC64` | |
| Heart | `--heart` | `#D8343F` | qipao red |
| Extras | `--damask` `#8A2A3A` (sampled), `--jade` `#4E9A82`, `--smoke` `#9A9590` | | |

Contrast (computed):
- Foreground on background: 15.83:1. On surface 3: 11.44.
- Text 2 on background: 12.58:1.
- Muted on background: 8.70:1. On surface 3: 6.29.
- Accent on background: 8.94:1. On surface 2: 7.31.
- Background colour on accent: 8.94:1.
- Heart on background: 4.16:1. On surface: 3.90. On surface 2: 3.40 (icon only, above 3:1).
- Jade on background: 5.81:1, usable as a secondary link or tag colour.

### Fonts
- **Bodoni Moda**, italic for titles. It is already in the app, and its 1960s-Hong-Kong-hotel elegance suits this film best of all the themes.
- **LXGW WenKai TC** (霞鶩文楷, Traditional Chinese) for 花樣年華 and Chinese kickers. Its soft brush-kai strokes suggest a handwritten letter; use **Noto Serif TC** if a stricter serif is preferred.

### Background image (public domain)
1. **Chosen: red satin damask, allover floral pattern, China, 19th century.** Cooper Hewitt, Smithsonian Design Museum, accession 1966-66-1.
   - File: https://upload.wikimedia.org/wikipedia/commons/5/5e/Textile_%28China%29%2C_19th_century_%28CH_18454275%29.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Textile_(China),_19th_century_(CH_18454275).jpg
   - **Public domain** (PD-Art; Public Domain Mark 1.0). 2854 × 4096 px, 15 MB, HTTP 200. A 1280 px rendition was opened and sampled: dominant colours #883848 / #782838.
   - Crop the central field. Avoid the accession label at the top left and the gold selvedges. Re-encode to WebP at about 2000 px.
2. A rainy-window bokeh of city lights at night, by Defi22, for a rain variant:
   - File: https://upload.wikimedia.org/wikipedia/commons/6/60/Rainy_Lights.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Rainy_Lights.jpg
   - **CC BY-SA 4.0**. 4928 × 3264 px. Tint it amber with `mix-blend-mode: multiply` over `--damask`.
3. Silk brocade fragments with vessels and flowers, China, 1700–1750, Cooper Hewitt. Lighter, for a cheongsam-pattern accent band.
   - https://commons.wikimedia.org/wiki/File:Fragments_(probably_China),_1700%E2%80%931750_(CH_18175699).jpg
   - File: https://upload.wikimedia.org/wikipedia/commons/d/da/Fragments_%28probably_China%29%2C_1700%E2%80%931750_%28CH_18175699%29.jpg
   - 2335 × 3000 px. Public domain.

### Signature motif: rain streaks and slow lamp glow
- A light diagonal rain layer over the hero.
- A warm radial "lamp" in one corner that breathes slowly, on a cycle of about 6 s, close to the tempo of "Yumeji's Theme".
- Page transitions run slower, about 0.6 s instead of 0.42 s, with a slight step to echo the step-printed slow motion.
```css
html[data-theme="mood"] .hero::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .35;
  background: repeating-linear-gradient(103deg, transparent 0 22px, rgb(243 230 211 / .18) 22px 23px, transparent 23px 61px);
  animation: rain 1.4s linear infinite;
}
html[data-theme="mood"] .hero::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(40% 50% at 85% 15%, rgb(224 165 72 / .28), transparent 70%);
  animation: lamp 6s ease-in-out infinite alternate;
}
@keyframes rain { to { background-position: -40px 180px; } }
@keyframes lamp { to { opacity: .6; } }
```

### Sources
- Palette and symbolism: https://colorculture.org/cinematography-analysis-of-in-the-mood-for-love/
- Restrained palette, cheongsams as time markers, corridors and noodle stall: https://www.filmcomment.com/article/of-love-and-the-city-wong-kar-wais-in-the-mood-for-love/
- Curtains, carpet, jade walls: https://www.dazeddigital.com/film-tv/article/52956/1/in-the-mood-for-love-remains-a-spellbinding-introduction-to-wong-kar-wai
- Wong and Doyle's colour vocabulary: https://independent-photo.com/news/wong-kar-wai-color-obsession/
- Criterion essay: https://www.criterion.com/current/posts/197
- Frame-by-frame palettes (inspiration): https://screenmusings.org/movie/blu-ray/In-the-Mood-For-Love/pages/In-the-Mood-for-Love-010.htm

---

## 6. All About Lily Chou-Chou / リリイ・シュシュのすべて (Iwai, 2001): theme `lily`

### Visual identity
Shunji Iwai shot the film on a beta Sony HDW-F900, the first 24p digital camera, and was the first Japanese director to use it (Screen Slate interview, Wikipedia). Michael Atkinson called it "possibly the loveliest film ever shot on high-def video". The DV image (cinematographer Noboru Shinoda) is crisp, over-saturated green under flat white skies; Exclaim! calls it "antiseptic digital green". Filming took place in Ashikaga, Tochigi, from August to November 2000. Against these fields, the film cuts to bursts of white text on black: posts from Yuichi's Lily fan BBS, where he goes by "Philia". This text comes from Iwai's own 2000 web novel *Lilyholic* (Filmmaker, Flipscreened, Metrograph). There is also the Okinawa trip, after which the camera turns restless and hand-held, and the soundtrack of Debussy (*Arabesque No. 1*) and Lily's "ether" (エーテル).

The theme is a black BBS screen with paddy green as the only bright colour, and a cold "ether" blue for the heart.

### Palette: dark scheme (BBS)
| Role | Token | Hex | Source |
|---|---|---|---|
| Background | `--background` | `#050605` | BBS black |
| Surface | `--surface` | `#0E120F` | |
| Surface 2 | `--surface-2` | `#16201A` | |
| Surface 3 | `--surface-3` | `#1F2C24` | |
| Border | `--line-2` | `#24362A` | |
| Foreground | `--foreground` | `#E8EFE6` | BBS white, slightly green-tinted CRT |
| Text 2 | `--text-2` | `#C8D3C6` | |
| Muted | `--muted` | `#9DAE9F` | overcast-sky grey-green |
| Faint (decorative) | `--faint` | `#5E6E61` | |
| Accent | `--accent` | `#8CC63F` | paddy green (sampled #78A838, lifted) |
| On accent | `--on-accent` | `#050605` | |
| Accent hover | `--accent-hi` | `#A6D85E` | |
| Heart | `--heart` | `#9CC9E8` | "ether" blue |
| Extras | `--paddy` `#78A838`, `--paddy-deep` `#587818`, `--overcast` `#D9DCD8`, `--okinawa` `#3FA7B5` | | sampled from the Tsuruga photo / assumed sea |

Contrast (computed):
- Foreground on background: 17.32:1. On surface 3: 12.41.
- Text 2 on background: 13.13:1.
- Muted on background: 8.69:1. On surface 3: 6.22.
- Accent on background: 9.92:1. On surface 2: 8.17.
- Background colour on accent: 9.92:1.
- Heart on background: 11.53:1. On surface 2: 9.50.

### Fonts (Google Fonts, Japanese-capable)
- **DotGothic16** for display. A bitmap-style Japanese gothic that reads as a 2001 PC screen. Use it for titles and the `リリイ・シュシュ` kicker.
- **M PLUS 1 Code** for BBS posts, timestamps and metadata. A true monospace with Japanese support (`BIZ UDGothic` is an MS-Gothic-like alternative).
- Body text stays **Jost**. Keep the bitmap face for display sizes only, for legibility.

### Background image (CC BY / CC BY-SA)
1. **Chosen: green rice fields below forested hills near Saifuku-ji, Tsuruga (June 2016), by NevinThompson.**
   - File: https://upload.wikimedia.org/wikipedia/commons/b/b8/Green_rice_fields_below_forested_hills_near_Saifuku-ji%2C_Tsuruga%2C_June_2016.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Green_rice_fields_below_forested_hills_near_Saifuku-ji,_Tsuruga,_June_2016.jpg
   - **CC BY-SA 4.0**: credit "NevinThompson, CC BY-SA 4.0", and a modified file stays CC BY-SA.
   - 4814 × 3209 px, opened and sampled. A white overcast sky and saturated young rice give exactly the flat-sky, intense-green DV look.
   - Crop to the lower 45 % (paddies only) for the hero. The temple is in the middle ground.
2. Paddy field in Utsunomiya, Tochigi (June 2017), by Σ64. This is the same prefecture as the shoot.
   - File: https://upload.wikimedia.org/wikipedia/commons/7/79/Paddy_field_in_Utsunomiya%2C_Tochigi_01.jpg
   - Commons page: https://commons.wikimedia.org/wiki/File:Paddy_field_in_Utsunomiya,_Tochigi_01.jpg
   - **CC BY 3.0** (or GFDL), a more permissive licence. 3695 × 2463 px, opened.
   - The sky is blue rather than overcast, and the rows are freshly planted. Desaturate the sky toward `--overcast`.
- Other candidates:
  - Rice field in Nasushiobara, Tochigi, by Douglas P. Perkins. CC BY-SA 3.0, 3500 × 2625 px. https://commons.wikimedia.org/wiki/File:Rice_field_in_Nasushiobara_1.jpg
  - A paddy field in Tochigi, by Joli Rumi. CC BY-SA 4.0, 4032 × 2268 px, but shot in November, so it is probably post-harvest. https://commons.wikimedia.org/wiki/File:A_paddy_field_in_Tochigi_prefecture,_Japan.jpg

### Signature motif: BBS text crawl on black
Section intros type out one line in the monospace font, with a blinking block caret. This uses only CSS: `steps()` on width, so no JS timer is needed. Write the lines from the user's own diary (for example, `◆ 2026/12/14 23:41 [philia] ★★★★ 『リリイ・シュシュのすべて』`), never film dialogue. Add a faint DV scanline overlay.
```css
html[data-theme="lily"] .bbs-line {
  font-family: var(--font-mplus-code), monospace; white-space: nowrap; overflow: hidden;
  width: 0; border-right: .6ch solid var(--accent);
  animation: type 2.4s steps(var(--chars, 40)) .3s forwards, caret .9s step-end infinite;
}
@keyframes type  { to { width: calc(var(--chars, 40) * 1ch); } }
@keyframes caret { 50% { border-color: transparent; } }
html[data-theme="lily"] body::after { /* DV scanlines */
  content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .05;
  background: repeating-linear-gradient(0deg, #000 0 1px, transparent 1px 3px);
}
@media (prefers-reduced-motion: reduce) { html[data-theme="lily"] .bbs-line { animation: none; width: auto; border: 0; } }
```
For CJK text, `ch` widths are approximate. Set `--chars` to roughly twice the number of full-width characters.

### Sources
- Camera, shoot dates and places, *Lilyholic* BBS, Debussy, Atkinson quote: https://en.wikipedia.org/wiki/All_About_Lily_Chou-Chou
- Iwai on the F900: https://www.screenslate.com/articles/music-and-film-conversation-shunji-iwai
- White text on black, BBS cuts: https://filmmakermagazine.com/?p=111925 and https://flipscreened.com/2021/09/22/perfect-humiliation-all-about-lily-chou-chou-2001-adolescence-and-the-dawn-of-the-internet-loner/
- Forum identity, *Lilyholic* origin: https://metrograph.com/all-about-lily-chou-chou/
- "Antiseptic digital green", ether: https://exclaim.ca/film/article/all_about_lily_chou-chou-shunji_iwai
- Shinoda's camera (critical view): https://www.rogerebert.com/reviews/all-about-lily-chou-chou-2002
- Comparison with Wong/Doyle: https://www.japantimes.co.jp/culture/2001/11/07/films/film-reviews/disturbing-signals-from-distant-planet-y

---

## Attribution block (credits page / footer)

- *Le vent se lève* stills: © 2013 Hayao Miyazaki/Studio Ghibli, NDHDMTK. Free stills, www.ghibli.jp.
- *Wheatfield with Crows* and *The Langlois Bridge at Arles*: Vincent van Gogh, public domain, via Wikimedia Commons.
- *Fox Fires at Ōji*: Utagawa Hiroshige, public domain / CC0, The Metropolitan Museum of Art, via Wikimedia Commons.
- Red curtain: tommybuddy, CC0, via Wikimedia Commons.
- Douglas firs, Mt Hood: Tom Iraci / U.S. Forest Service, public domain.
- Old paper: Digital Yard Sale, public domain.
- Tehran motorcycle parking: Evgeniy Isaev, CC BY-SA 2.0 (if used).
- Red damask: Cooper Hewitt, Smithsonian Design Museum, public domain.
- Rainy Lights: Defi22, CC BY-SA 4.0 (if used).
- Rice fields near Saifuku-ji: NevinThompson, CC BY-SA 4.0. Paddy field in Utsunomiya: Σ64, CC BY 3.0 (if used).

CC BY-SA files that are cropped or recoloured remain CC BY-SA. Keep them as separate assets with credit; this does not affect the app's code licence.
