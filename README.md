# Little Chicken Baby Tracker

A slider that shows how big a baby is at each stage of pregnancy, compared to chicken foods.

It is a plain static site with no build step. Open `index.html` to run it.

- `stages.js`: the weeks, baby sizes, foods and text. Edit this to change what a stage says.
- `art.js`: the food drawings.
- `app.js`, `style.css`: the slider and the look.

Baby sizes come from the Mayo Clinic, the NHS and Perinatology.com. Links are at the bottom of the page.
Fonts are Bagel Fat One and Figtree, both under the SIL Open Font License (see `fonts/`).

When you change `style.css`, `stages.js`, `art.js` or `app.js`, raise the `?v=` number on all four in `index.html`.
Otherwise phones that visited recently can mix the new page with an old saved copy of a script, which breaks it.
