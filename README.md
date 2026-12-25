# StudyCraft Neo

An offline-ready, interactive educational study studio for **Classes 1 to 8** packaged into a single self-contained `index.html` file with zero external libraries, fonts, or build requirements.

## Features

- **100% Offline & Self-Contained**: All HTML, CSS, inline SVG icons/avatars, and JavaScript live inside a single `index.html` file that opens directly in any modern browser without internet access.
- **Mobile-First Full-Screen Layout**: Clean, borderless edge-to-edge design that uses the full screen on phones, tablets, and desktops.
- **Full Browser Storage Persistence (`localStorage`)**: Automatically saves and restores quizzes, interactive study websites, teacher classes, student profiles, avatar customizations, scores, streaks, and active sessions across page refreshes.
- **Prefilled Sample Content**:
  - **2 Sample Quizzes**: *Class 5 General Science* (8 MCQs) and *Class 6 Mental Ability and Math* (8 MCQs).
  - **2 Interactive Study Websites**: *PhET Interactive Simulations* and *GeoGebra*, complete with step-by-step interaction guides.
- **Role-Based Dashboards**:
  - **Student Dashboard**: Colour-coded subject cards (Mathematics, Physics, Chemistry, Biology, History, Geography), difficulty selector (Easy 30s, Medium 20s, Hard 12s), timed MCQ gameplay with live points/accuracy/streak tracking, Join Class via 6-character code, custom live SVG avatar builder, and curated Interactions directory.
  - **Teacher Dashboard**: Create classes with auto-generated unique 6-character Join Codes, assign quizzes to classes, view joined students and stats, build custom MCQ quizzes with a two-column editor, and browse/clone/assign from the Template Library.

## Getting Started

### Option 1: Open Directly (Recommended)
1. Download or clone this repository.
2. Double-click `index.html` (or drag it into any browser such as Chrome, Edge, Firefox, or Safari).
3. No installation, server, or internet connection required.

### Option 2: Run with a Local Dev Server
If you want a local server while developing:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Deploy to GitHub Pages

This project includes `.github/workflows/deploy.yml` and sets `base: '/StudyCraft/'` in `vite.config.ts` so it deploys cleanly to `https://<username>.github.io/StudyCraft/`.

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy StudyCraft Neo to GitHub Pages** workflow in the **Actions** tab to finish (or run it manually via **Run workflow**).
5. Your site will be live at `https://<username>.github.io/StudyCraft/`.
6. **For Google Sign-In / Firestore Sync / Drive / Classroom**: In Firebase Console (**Authentication → Settings → Authorized domains**), add `<username>.github.io`. Also add your GitHub Pages URL as an authorized JavaScript origin in Google Cloud Console (**APIs & Services → Credentials → OAuth 2.0 Client IDs**).

## Project Structure

```text
.
├── .github/workflows/deploy.yml  # Automatic GitHub Pages deploy
├── index.html                    # Main application (HTML + CSS + SVG + JS)
├── src/cloudBridge.ts            # Firebase Firestore, Drive & Classroom bridge
├── firebase-applet-config.json   # Public Firebase project config
├── firestore.rules               # Firestore security rules
├── vite.config.ts                # Vite static build config (base: '/StudyCraft/')
├── package.json                  # Minimal dependencies (Firebase + Vite + TS/ESLint)
├── public/sitemap.xml            # Sitemap for search engines
├── public/robots.txt             # Crawler rules + sitemap reference
├── metadata.json                 # App metadata
├── README.md                     # Project overview and usage guide
├── CONTRIBUTING.md               # Guidelines for contributors
└── LICENSE                       # MIT License
```

## Data & Privacy

- Offline data is stored locally in your browser's `localStorage` under `studycraft_neo_data_v1`.
- When signed in with Google, data syncs across devices through Firebase Firestore.
- OAuth access tokens for Google Drive and Classroom stay in memory only and are never saved to `localStorage`.
- To reset local data to its default state, clear site data in your browser or run `localStorage.removeItem('studycraft_neo_data_v1')` in the browser console and refresh.

## Contributing

Contributions, bug reports, and quiz content improvements are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
