# Yuseop Sim's website

A static academic website for GitHub Pages. No build step is required.

## Local preview

Run from the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. Use an HTTP server because the navigation loads HTML fragments with `fetch`.

## Updating content

- `documents/CV_Yuseop.pdf` is the source for academic history, publication status, teaching, and projects. The HTML content is maintained manually.
- `sections/` contains the Home, Research, Teaching, Publications, and Projects content.
- `css/style.css` contains shared responsive styles; `js/main.js` handles navigation and direct links such as `#publication/easeir`.
- `images/publications/README.md` records the source of newly added shared publication figures.
- `video/README.md` describes the project videos and web playback files.

When replacing the CV, keep its filename or update the download links. Keep published articles, manuscripts under review, and accepted future contributions in their respective groups.

Feel free to download this website for your own personal use.
