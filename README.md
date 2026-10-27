# Balaji Sundarraj — Portfolio

Complete HTML, CSS, JavaScript, and local assets. No dependencies or build step required.

## Run locally

Extract this ZIP and open a terminal inside the `portfolio-code` folder:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Press Ctrl+C in the terminal to stop the server.

## Edit manually

- `portfolio.js`: edit the `defaults` object at the top for your name, headline, biography, email, social links, calendar URL, and photo path. Edit the `projects` array for project content and links.
- `index.html`: edit page structure, work experience, skills, and the HTML `<title>` fallback.
- `style.css`: edit styles, colors, spacing, and responsive breakpoints.
- `assets/`: illustrations, favicon, local font, and original ambient audio.

The browser tab title follows `defaults.name` when JavaScript runs. The current name and title are Balaji Sundarraj.

To add a photo, place it in `assets/` and set `photo` to a relative path such as `assets/profile.jpg`.

Profile details are read directly from your source. There is no personalization form or saved-profile override. Theme preference is still saved in the browser.

## Dock and music

The dock contains Home, GitHub, LinkedIn, X, YouTube, Instagram, Calendar, and Theme. Fill in your URLs in `defaults` to enable the corresponding links. Empty links display a coming-soon message.

Mouse proximity magnifies the dock on wider screens. Touch controls stay at 44px and the dock scrolls horizontally on narrow screens. Green music waves animate during playback and pause with the audio.

## Hosting

Upload `index.html`, `style.css`, `portfolio.js`, and the complete `assets/` folder together. Keep their relative paths intact.

If these files are at the root of your hosting repository, use `.` as the publish directory and leave the build command empty. If the repository includes the `portfolio-code` folder, use `portfolio-code` as the publish directory.

Font source: https://github.com/vercel/geist-font
