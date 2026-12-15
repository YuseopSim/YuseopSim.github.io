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

The Nano Energy article (2024, volume 129, Article 110082) deliberately uses the published title, "One-step fabrication of functionalized electrodes on 3D-printed polymers for triboelectric nanogenerators," and includes J.-T. Tsai after J. Lee in the author list. These corrections follow the first page of the [published paper hosted by Purdue](https://engineering.purdue.edu/StickTronics/wp-content/uploads/2024/09/2024-Nano-Energy_Martin.pdf), which differs from the CV. The CV file itself is unchanged.

Feel free to download this website for your own personal use.
