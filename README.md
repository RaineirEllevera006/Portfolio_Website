# Raineir Ellevera - Student Portfolio

A single, static portfolio containing the original browser-based Activities 1-13 and their project files. Activity source, stylesheets, scripts, and images remain in `projects/`; the site previews those pages in place.

## Run locally

Open `index.html` in a browser, or start a local static server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. There is no build step or package install.

## Activities included

| Activity | Original project |
| --- | --- |
| 1 | Personal introduction (`projects/activity1.html`) |
| 2 | Favorite things and bucket list (`projects/activity2.html`) |
| 3 | Image gallery (`projects/activity3.html`) |
| 4 | Linked home, about, products, and contact pages (`projects/activity4/`) |
| 5 | JavaScript alert (`projects/activity5.html`) |
| 6 | JavaScript prompt and response (`projects/activity6.html`) |
| 7 | Arithmetic operations (`projects/activity7/`) |
| 8 | For, while, and do-while loops (`projects/activity8/`) |
| 9 | Random number generator (`projects/activity9/`) |
| 10 | Mouse and DOM events (`projects/activity10/`) |
| 11 | Random name picker (`projects/activity11/`) |
| 12 | API user directory (`projects/activity12/`) |
| 13 | Leaflet location map (`projects/activity13/`) |

Activities that call a public API, map tiles, or the Leaflet CDN need an internet connection when opened.

## Deploy to Vercel

This is a static website. Import the portfolio GitHub repository in Vercel and leave the framework preset as **Other**. Set the root directory to the repository root; no build command or output directory is needed. Vercel serves `index.html` directly.

To push this folder to a new GitHub repository, first create an empty repository named `portfolio` under `RaineirEllevera006`, then run:

```powershell
cd C:\Users\Froi\Documents\Portfolio
git init -b main
git add --all
git commit -m "Build integrated student portfolio"
git remote add origin https://github.com/RaineirEllevera006/portfolio.git
git push -u origin main
```

Connect that repository in Vercel with **Add New > Project**, authorize GitHub if prompted, select `RaineirEllevera006/portfolio`, and choose **Deploy**.
