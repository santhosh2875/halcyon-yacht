# HALCYON · 62 metre motor yacht

A site for a charter yacht. You choose a deck on a picture of the yacht, open that deck's plan, and walk through its rooms by clicking the dots on the plan. The Owner's Deck and the Main Deck have full plans; the Sun Deck and Lower Deck are marked "Plan on request".

Halcyon is a demo. The yacht, its prices and the contact details are invented.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it
```bash
python -m http.server 5189
```
Then open http://localhost:5189.

## Edit it
Everything the site says is in `config.js`: the yacht's facts, the four decks, and each deck's rooms with their sizes and descriptions.

Positions are in percent of the picture they sit on: `band` is where a deck is on the yacht picture, and `dot` is where a room is on the deck plan. To find a position, open the site with `?place` at the end of the address and click on the picture; the numbers appear in the corner.

## Media
`assets/yacht/` holds the yacht picture, the deck plans, and one picture per room named `<deck id>-<room id>.jpg` (for example `upper-suite.jpg`).

## Files
```
index.html      all sections
styles.css      all styles
config.js       all the content
app.js          deck picker, plans and room viewer
guide.html      how the pictures were made
```

## Below the yacht picture

Under the first screen the page continues: the yacht in a sentence with four numbers, "A day on board" (the picture stays put while seven
hours scroll past, each one a room you can step into), the four decks with the one you point at shown beside the list, the particulars,
the two charter seasons, an enquiry form (for show: nothing is sent) and the foot. On a wide screen the yacht picture stays where it is
and these sections slide up over it. `below.js` builds them from `below` in `config.js`; opening a deck or a room hides them, and coming
back returns to the same place on the page.

## Pictures and speed

Each picture is a `.webp` with a small copy beside it (`<name>-s.webp`, about 10 KB) that is shown at once while the full one arrives.
The full-size `.jpg` files are kept in `tools/halcyon/originals/`. A new picture dropped in as `.jpg` still works, without a small copy.
Online: https://halcyon-yacht-demo.netlify.app (update with `python tools/halcyon/publish.py`).
