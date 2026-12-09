# DEEPAKKUMAR S (DEEPX) — Temporal Portfolio

A dual-theme (**Dark Obsidian/Gold** & **Editorial Light**) interactive engineering portfolio inspired by `dark.netflix.io`, featuring:
- **Infinity (`∞`) SVG Preloader & Tab Transitions**
- **Dual-Layer Magnetic Custom Cursor**
- **Interactive Golden Constellation Particle Field**
- **Chronological SVG Node Timelines** for Education, Internships, and Projects
- **Zero-Admin-Portal Content Management** via `public/data/portfolio.json` + GitHub Actions auto-deploy to **Firebase Hosting ($0/month permanently)**

---

## 1. Run Locally (Optional)
```bash
npm install
npm run dev
```

---

## 2. Deploy Permanently for Free ($0) on Firebase Hosting + GitHub Auto-Deploy

### Step A: Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new) (e.g., `deepx-portfolio`).
2. Extract this ZIP folder, open a terminal inside `deepakkumar-portfolio`, and run:
```bash
git init
git add .
git commit -m "Initial commit: DEEPX Temporal Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deepx-portfolio.git
git push -u origin main
```

### Step B: Create Free Firebase Hosting Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Create a project** (use the free **Spark Plan** — $0 forever).
2. In the left sidebar, click **Build → Hosting → Get started**.
3. Open `.firebaserc` in this repo and replace `"your-firebase-project-id"` with your actual Firebase Project ID.

### Step C: Connect GitHub Auto-Deploy (1-Time Setup)
1. Install Firebase CLI locally once (`npm install -g firebase-tools`) and run:
```bash
firebase login
firebase init hosting:github
```
   *(Follow the prompts to select your GitHub repo and automatically generate the `FIREBASE_SERVICE_ACCOUNT` secret, or add `FIREBASE_SERVICE_ACCOUNT` and `FIREBASE_PROJECT_ID` in GitHub Repo → Settings → Secrets and variables → Actions.)*

---

## 3. How to Update Your Portfolio Anytime Without Touching Code
1. Open your repository on **GitHub.com** (even from your phone).
2. Navigate to **`public/data/portfolio.json`**.
3. Click the **Edit (pencil icon)**, add a new project, internship, achievement, or update your LinkedIn URL / portrait image URL (`portraitUrl`), and click **Commit changes**.
4. GitHub Actions will automatically build and deploy your updated site to Firebase Hosting in ~30 seconds.
