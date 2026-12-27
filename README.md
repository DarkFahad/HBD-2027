# MAISHA 2027 — a little universe

A responsive, single-page birthday experience in a soft fairytale style: pastel pink, lavender, clouds, stars, a personal letter, memories, and an interactive birthday wish.

## Run it
No build tools or dependencies are required.

1. Unzip the project.
2. Open `index.html` in a browser to preview it.
3. To publish with GitHub Pages, upload the contents of this folder to a GitHub repository and enable **Settings → Pages → Deploy from a branch → main / root**.

## Personalize before publishing
- In `index.html`, edit the birthday message inside `#letterBody`.
- Change the sign-off `Kala` if needed.
- Replace the three `.photo-placeholder` blocks with your own photos. Example:

  ```html
  <div class="photo-placeholder lavender">
    <img src="assets/maisha-01.jpg" alt="A favourite memory">
  </div>
  ```

  Then add this CSS to `style.css`:

  ```css
  .photo-placeholder img {
    width: 100%; height: 100%; object-fit: cover;
  }
  ```

- Add your photos to `assets/` and keep filenames simple, e.g. `maisha-01.jpg`.
- The optional sound button uses a few original synthesized tones and starts only after the visitor clicks it. No music file or third-party audio is required.

## Files
- `index.html` — page content
- `style.css` — layout, colors, responsive styling, animations
- `script.js` — reveal effects, wish interaction, confetti, optional ambient tones
- `assets/` — add personal photos here

## Notes
This is a starter project inspired by the structure and personal tone of your previous MAISHA page, not a pixel-for-pixel copy. It intentionally uses photo placeholders because the original personal photo files were not provided as downloadable assets here.



಄ ˙⋆✮