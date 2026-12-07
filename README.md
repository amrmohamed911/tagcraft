# TagCraft

TagCraft is a browser based HTML learning app with 20 lessons, quizzes, a code playground, and local progress tracking.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is needed. For the best browser compatibility, serve this folder with any static file server.

## Features

- Four learning levels and 20 lessons
- Interactive HTML playground
- Timed quizzes and progress tracking
- Light and dark themes
- Responsive layout

## Data and authentication

This is a static, client side demo. Progress and demo accounts are stored in the browser's `localStorage`; passwords are not protected by a server and can be read or changed by anyone with access to that browser profile. Do not use real credentials or personal information. Login and social sign in are demonstrations only, not production authentication. A production account system needs a trusted backend and a secure identity provider.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment and open the published URL.

The included Content Security Policy is delivered through HTML metadata because GitHub Pages does not provide configurable response headers for this static site. Its inline script allowance is needed by the existing login page; a server backed deployment should move inline code into separate files and enforce a stricter policy with response headers.

## Project files

- `index.html` — app structure
- `login.html` — demo login and signup screen
- `app.js` — app interactions and local progress
- `data.js` — lesson and quiz content
- `style.css` — site styles
- `SECURITY.md` — security reporting and deployment notes

## License

No license has been specified. All rights remain with the project author unless a license is added.
