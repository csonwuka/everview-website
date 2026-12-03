# Everview website

The download page for Everview. It's a plain static site (HTML, CSS, a little JavaScript) with no build step, built from the "Website · scroll demo" board of the Everview design.

## Preview

Double-click `index.html`, or run `open index.html` in Terminal. It works straight from the folder.

## Settings: `config.js`

All the values that change between releases are in `config.js`:

| Setting | What it does |
| --- | --- |
| `downloadURL` | Link to the signed `.dmg`. While it's empty, the button reads "Coming soon for Mac" |
| `version`, `minMacOS`, `sizeMB` | The line under the download button |
| `windowsURL` | While it's empty, the page shows "Windows version coming soon." |
| `coffeeURL`, `coffeePrices` | Your tip page and the three prices. While `coffeeURL` is empty, the button is disabled |
| `contactEmail` | Shows a Contact link in the footer |

## Files

- `index.html`: the page sections, in order: hero (sunrise on scroll), "Describe a view" demo, rotating screen, lock screen, download, coffee, FAQ, footer.
- `styles.css`: colours and type from the app (`#F6F5F2`, `#D4C4A8`, `#3C3C3E`, `#5F6B57`, Inter / SF).
- `script.js`: the scroll sunrise, the demo, the slideshows, the typing effect, and reading `config.js`. With Reduce Motion turned on, the sun is already up and nothing auto-plays.
- **Photos:** the `photos` list at the top of `script.js` has one Unsplash photo per prompt. They're loaded directly from images.unsplash.com, which Unsplash requires, and every photographer is credited in the footer, plus on the demo photo. To change one, replace its URL, photographer, and links there. The scene gradients only show while a photo loads.
- `privacy.html`: what the app sends online. Update it if the app starts sending requests through its own server.
- `assets/`: the logo mark (colour and one-colour) and app icons. `assets/dock/` holds the Dock icons for the desktop mockup, taken from the macOS apps (Finder, Safari, Mail…) plus Everview's own icon.

## Publishing (later)

Any static host works, for example GitHub Pages, Netlify, or Vercel (all free): upload this folder. Put the `.dmg` on GitHub Releases and paste its link into `downloadURL`.
