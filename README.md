# Vraj Parmar: Data Analyst Portfolio

React, Vite, Tailwind CSS 4, Lucide React, Framer Motion.

## Run locally
1. Install Node.js 20 or newer (https://nodejs.org).
2. In this folder: `npm install`
3. `npm run dev`, then open http://localhost:5173
4. Before deploying, check the production build: `npm run build` and `npm run preview`

## Before you share it
- [ ] Get iSecurify's permission to name clients, or set `showClientNames: false`
- [ ] Check every project feature and resume bullet matches what you actually did
- [ ] To update your resume, replace `public/resume/Vraj_Parmar_Resume.pdf`

## Editing
| What | Where |
|---|---|
| Links, photo, screenshots | `src/config/site.js` |
| Projects, skills, experience, certificates | `src/data/content.js` |
| Hero and About text | `src/components/sections/` |
| Colours and fonts | `src/index.css` |
| Page title and SEO text | `index.html` |

Put screenshots in `public/images/` (WebP, about 1200px wide, no confidential data).

## Deploy to Vercel
1. Push this folder to a new GitHub repository:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main`
   `git remote add origin <your-repository-url> && git push -u origin main`
2. On https://vercel.com, choose **Add New > Project** and import the repository.
3. Vercel detects Vite (build `npm run build`, output `dist`). Click **Deploy**.

Later pushes redeploy automatically.

## Contact form
It uses `mailto:`, so it opens the visitor's email app. To receive messages without that,
create a form on a service such as Formspree and, in
`src/components/sections/Contact.jsx`, replace the `mailto:` line with a `fetch` POST
of `new FormData(form)` to your endpoint, showing success or error from the response.
