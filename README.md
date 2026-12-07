# Shobhanaa R – Portfolio

React + Vite portfolio. Run locally:

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customize
- All content (links, projects, skills, certifications…) lives in `src/data.js`.
- Put your resume PDF in `public/resume/` and set its filename in `resume.file` (`src/data.js`).
- Profile photo: add an image to `public/` and set `profile.photo` (e.g. `"/profile.jpg"`).
- Replace the placeholder email, GitHub and LinkedIn URLs, and the HelpNet details.
- The contact form validates input and opens the visitor's email app (`mailto:`). To send messages directly, connect a service such as EmailJS or Formspree.
