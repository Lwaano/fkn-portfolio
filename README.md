# FNK's Portfolio

A black-and-silver portfolio website for a creative media professional working in videography, filmmaking and marketing.

Built with plain HTML, CSS and JavaScript. There are no dependencies and no build step.

## Run it

Open `index.html` in a browser.

## Project structure

```
index.html        Page layout
css/styles.css    Theme, layout and animations (colours and fonts set at the top)
js/data.js        All site content: bio, services, skills, tools, projects, contact
js/main.js        Fills the page from data.js and runs the interactive features
```

## Updating content

Edit `js/data.js`:

- **Contact:** set `email` and the `socials` links.
- **Projects:** each entry in `work` takes:
  - a `thumbnail` image path (for example `assets/promo.jpg`)
  - an optional `video` embed URL (for example `https://www.youtube.com/embed/VIDEO_ID`)
