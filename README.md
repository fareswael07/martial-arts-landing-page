# Martial arts landing page
Live demo: https://fareswael07.github.io/martial-arts-landing-page/


A single page about martial arts with five sections: martial arts in general, taekwondo, boxing, judo and wrestling. The navigation bar is not written in the HTML. It is generated in JavaScript from a `sections` array, so adding a section to that array adds a nav link too.

## What it does

- Builds the navigation list in JavaScript from the section ids and labels
- Smooth scrolls to a section when its nav link is clicked
- Highlights the nav link and the section that is currently in view, using an IntersectionObserver
- Hides the navigation bar while you are not scrolling and brings it back on scroll
- Comment form with validation: a comment is only added when name, email and comment text are all filled in, and it is appended to the page under the form
- Responsive layout for desktop, tablet and mobile

## Technologies

- HTML5
- CSS3 (grid and flexbox, media queries)
- JavaScript (DOM creation, IntersectionObserver, scroll events, form handling)

## How to run

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then go to `http://localhost:8000/`.
