# ROADIVA — Traffic Rules & Legal Awareness Made Simple

> **Drive Smart. Know the Law.**

ROADIVA is a modern web and Android application designed to make essential traffic rules and road safety laws easy to understand. Instead of burying legal information in complex jargon, ROADIVA presents concise plain-language explanations, real-world examples, interactive quizzes, and a quick-access legal reference.

---

## Features of the App

- **Plain-Language Traffic Rules** — Covers 6 core traffic rule topics with clear, concise explanations and practical real-world examples (e.g., right of way, unmarked intersections, pedestrian crossings, and more).
- **Interactive Quizzes** — Test your understanding of road laws with quick, interactive quizzes and instant feedback.
- **Quick-Access Legal Reference** — Fast pocket reference designed for 2-minute reads while learning or reviewing traffic rules.
- **Light & Dark Mode** — Built-in theme toggle for comfortable reading in any lighting condition.
- **Responsive Design** — Clean, mobile-first layout that works smoothly on desktop browsers, mobile browsers, and as a native Android APK.
- **Multi-Page Navigation** — Dedicated sections and pages for Home, Rules, Quiz, About (`about.html`), and Contact (`contact.html`).
- **Android APK Support** — Packaged as an installable Android application (`roadiva.apk`) using Capacitor and Gradle.
- **Local Download Server** — Includes a lightweight Node.js server (`server.js`) to preview the web app and download the APK locally.

---

## Who Will Use This App (End Users)

- **New Drivers & Learner's License Applicants** — People preparing for driving tests or learner's permit exams who need clear explanations and practice quizzes.
- **Daily Commuters & Experienced Drivers** — Motorists looking for a quick refresher on road laws, right-of-way rules, and legal awareness.
- **Two-Wheeler Riders & Cyclists** — Riders who want to understand shared-road rules and intersection safety.
- **Pedestrians** — Individuals interested in knowing their legal rights and safety rules at crosswalks and unmarked intersections.
- **Driving Schools & Educators** — Instructors who can use ROADIVA as a simple, visual teaching aid for traffic safety classes.
- **General Public** — Anyone who wants accessible, jargon-free knowledge of traffic laws.

---

## Technical Flow

### Architecture Overview

```text
Web UI (HTML / CSS / JS)
   ├── index.html, about.html, contact.html
   ├── styles.css (Light/Dark theming & responsive layout)
   └── app.js (Interactive quizzes, navigation, theme toggle)
          │
          ├──► Local Preview & Download Server (server.js on Node.js)
          │       └── Serves web app & roadiva.apk at http://localhost:8080
          │
          └──► Android Packaging (Capacitor 6 + Gradle + OpenJDK 17)
                  └── Bundles web assets into native Android project
                          └── Builds roadiva.apk (debug APK)
```

### Step-by-Step Flow

1. **Web Application Layer**
   - Built with semantic HTML5 (`index.html`, `about.html`, `contact.html`), modern CSS (`styles.css`), and vanilla JavaScript (`app.js`).
   - User interactions (topic browsing, quiz questions/scoring, mobile menu, and dark/light theme toggle) are handled entirely on the client side.

2. **Local Hosting & Distribution (`server.js`)**
   - A lightweight Node.js HTTP server serves all static web files with proper MIME types, including `application/vnd.android.package-archive` for `.apk` downloads.
   - Running `node server.js` starts the server at `http://localhost:8080` and allows direct download of `http://localhost:8080/roadiva.apk`.

3. **Android Build Pipeline**
   - **Capacitor 6** wraps the web assets (`www/`) inside a native Android project (`com.roadiva.app`).
   - **Gradle** compiles the Android project using **OpenJDK 17** and **Android SDK 34**.
   - Running `.\gradlew.bat assembleDebug` generates `app-debug.apk`, which is copied to `roadiva.apk` for easy installation and distribution.

---

## Project Files

| File | Description |
| :--- | :--- |
| `index.html` | Main landing page with hero, traffic rules topics, and interactive quiz |
| `about.html` | About page explaining ROADIVA's mission |
| `contact.html` | Contact page |
| `styles.css` | Responsive styling and light/dark theme variables |
| `app.js` | Client-side logic for quizzes, navigation, and theme switching |
| `server.js` | Node.js static server for local preview and APK downloads |
| `roadiva.apk` | Pre-built Android debug APK |

---

## Running Locally

```bash
node server.js
```

- Open the web app: `http://localhost:8080/`
- Download the Android APK: `http://localhost:8080/roadiva.apk`
