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
  - **Student Dashboard**: Color-coded subject cards (Mathematics, Physics, Chemistry, Biology, History, Geography), difficulty selector (Easy 30s, Medium 20s, Hard 12s), timed MCQ gameplay with live points/accuracy/streak tracking, Join Class via 6-character code, custom live SVG avatar builder, and curated Interactions directory.
  - **Teacher Dashboard**: Create classes with auto-generated unique 6-character Join Codes, assign quizzes to classes, view joined students and stats, build custom MCQ quizzes with a two-column editor, and browse/clone/assign from the Template Library.
  - **Admin Dashboard** *(stealth entry)*: Log in via the Teacher tab using the stored Admin credentials (default on first run: `Admin_Teacher` / `Admin@123`). First-time login prompts for a custom Admin Name and Password. Manage all quizzes, interactive websites, and Admin profile, and switch into pure **Teacher Demo Mode** or **Student Demo Mode**.
- **Pure Demo Mode Return Controls**:
  - **Desktop / Keyboard**: Press `Ctrl + A` silently to return to the Admin Dashboard.
  - **Phones / Touchscreens**: Tap the **StudyCraft** logo **5 times quickly** (within 2.5 seconds) or **press and hold** it for ~1 second to return silently.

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

## Project Structure

```text
.
├── index.html          # Complete self-contained application (CSS + SVG + JS)
├── metadata.json       # App metadata
├── package.json        # Optional Vite dev/build scripts
├── README.md           # Project overview and usage guide
├── CONTRIBUTING.md     # Guidelines for contributors
└── LICENSE             # MIT License
```

## Data & Privacy

- All data is stored locally in your browser's `localStorage` under the key `studycraft_neo_data_v1`.
- No data is sent to any external server.
- To reset all data to its default state, clear site data in your browser or run `localStorage.removeItem('studycraft_neo_data_v1')` in the browser console and refresh.

> **Note**: Because credentials and app data are stored client-side in `localStorage` for offline use, StudyCraft Neo is best suited for local study, classroom demos, and personal projects rather than high-security production deployments.

## Contributing

Contributions, bug reports, and quiz content improvements are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
