# A little celebration

A dependency-free, purple accomplishment cake on an otherwise blank canvas.
One entry creates one candle. The flames gently flicker.
The original mixed-media SVG artwork combines patterned purple paper, gingham,
painted frosting, cut-paper flowers, and foil-like silver details.
No generated image or external asset is used.
The flowers and leaves are a separate foreground SVG in `index.html`, above
the candle layer without intercepting hover or tap interactions.
Hover or focus a candle to reveal its message; move away to hide it.
Tap or click to pin a message, then tap again, tap outside, or press Escape to
dismiss it. Arrow keys move between candles. There is no visible text at rest.
Reduced-motion preferences disable flame animation.

## Personalize

Edit `content.js`:

- Edit `accomplishments` as `{ title }` entries; each title becomes a candle's
  message. An optional non-empty `description` adds supporting text.

The site currently contains the 16 supplied accomplishments, with no sample text
or added descriptions. No personal content is sent anywhere: there are no analytics,
third-party fonts, external images, or backend. Messages are part of the site's
public source once published, so include only what you are comfortable sharing.

The layout scatters candles at varied depths across the cake's elliptical top.
Positions stay the same between visits, with rear candles drawn behind front ones.
Dense layouts use smaller candles to keep the individual stems reachable.
A very large list will make the cake crowded; keyboard navigation still reaches
every candle. An empty list shows the cake without candles or placeholder text.

## Preview locally

From this directory, run:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173>. No install or build step is needed.
You can also open `index.html` directly in a modern browser.

## Publish on GitHub Pages

Repository: <https://github.com/ananya-33/happy-new-year>

1. Upload this directory's contents, **including** `.github/workflows/pages.yml`,
   to the repository's `main` branch.
2. In **Settings > Pages > Build and deployment**, select **GitHub Actions**.
3. In **Actions**, run **Deploy cake to GitHub Pages** (or push another commit).
4. Once deployment succeeds, the URL is
   <https://ananya-33.github.io/happy-new-year/>.

All asset paths are relative, so both a repository subpath and a root
`USERNAME.github.io` site work. The workflow publishes only the six public
website files, not these instructions or other repository files.

Pushing changes to `main` automatically republishes the site.
