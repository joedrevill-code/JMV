# Joedre Marl Villanueva Portfolio (React + Vite + Firebase)

## Run
    npm install
    npm run dev

## Content
Edit src/data.js (profile, skills, experience, projects, certificates). Resume PDF is public/resume.pdf.

## Database (Firebase Firestore, optional)
Without it the site still works (local data). With it you get:
- projects loaded from `projects` (edit in the console, no redeploy)
- live visitor counter in `stats/site`

Setup:
1. console.firebase.google.com > create project > Build > Firestore Database > create.
2. Project settings > Your apps > Web app > copy config values into `.env` (copy `.env.example`).
3. Firestore > Rules > paste `firestore.rules` > Publish.
4. Optional: seed projects. Temporarily set `allow write: if true` on /projects, run `npm run seed`, then restore the rules.
