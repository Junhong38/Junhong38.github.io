# Personal homepage

Static site (no build step). Edit **`data.js`** only, for bio, news, publications and education.

## Structure
- `index.html`, `style.css`, `main.js`: layout, styling and rendering. Rarely touched.
- `data.js`: all content. Search for `TODO`.
- `assets/img/`: profile photo and paper thumbnails (jpg/png, or a short mp4 that plays on hover)
- `projects/model-free-6d-pose/`: project page for the 6D pose paper

## Local preview
    cd ~/homepage && python3 -m http.server 8000   # → http://localhost:8000 (ssh -L 8000:localhost:8000)

## Deploy (GitHub Pages)
1. Create a repo named `<github-id>.github.io` on GitHub
2. `git init && git add . && git commit -m "init" && git branch -M main`
3. `git remote add origin https://github.com/<github-id>/<github-id>.github.io.git && git push -u origin main`
4. Settings → Pages → Branch: main / root. Live at https://<github-id>.github.io within a few minutes

## Adding a publication
Copy one object in `data.js` → `publications`. Set `tags` to one of pose/assembly/symmetry/gen.
For the thumbnail, use a 4:3 image (≥ 480×360). `mediaHover` is the image shown on hover.
A video thumbnail is an mp4 under 2 MB:
    ffmpeg -i in.mp4 -t 6 -vf "scale=480:-2,fps=20" -an -c:v libx264 -crf 28 -movflags +faststart out.mp4
