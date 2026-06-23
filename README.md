# Secure Drive - Intelligent Transportation Systems

A premium, modern multi-page website showcasing advanced AI-driven vehicle telematics, fleet safety monitoring, and hardware/software surveillance solutions for enterprise logistics, taxi fleets, and public transport buses.

## 🚀 Features
- **Responsive Navigation**: A unified header dropdown, mobile drawer, and active state highlights compiled dynamically.
- **Bento Grid Layouts**: Clean, modern bento-style design with micro-animations.
- **Interactive Maps**: Real-time Leaflet.js map integration with customized popups for corporate locations.
- **Dynamic Compiling**: Single-source code updates (via directory components) compiled instantly into flat, SEO-friendly HTML files.

---

## 🛠️ Local Development & Build

This project uses a clean Node.js script to compile separate component pages into flat, production-ready files in the root folder.

### Prerequisites
- Install [Node.js](https://nodejs.org/) (v16 or higher recommended).

### Installation
1. Clone the repository to your local machine.
2. Install dependencies (hot-reloading dev server utilities):
   ```bash
   npm install
   ```

### Running the Dev Server
To run a local live-reloading development server on `http://localhost:3000`:
```bash
npm run dev
```

### Compiling Changes
If you modify any source files inside the component folders (e.g., `secure_drive_home/code.html`, `contact_us/code.html`), compile the changes to regenerate the root HTML files:
```bash
npm run build
```
*(This runs `node build.js` under the hood).*

---

## 📂 Project Structure
- `about.html`, `ai.html`, `index.html`, etc. — Flat production-ready compiled pages.
- `build.js` — Compiles component files into root files, injecting unified headers/footers.
- `site.js` — Client-side interactive scripts (modal triggers, search alerts, smooth scrolling).
- `secure_drive_home/`, `about_us_secure_drive/`, etc. — Development folders containing source HTML files (`code.html`).

---

## 🌐 Deploying to GitHub Pages
To host this website on GitHub Pages for free:
1. Push this repository to your GitHub account.
2. In your repository on GitHub, navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
4. Set the branch to `main` (or `master`) and the folder to `/ (root)`.
5. Click **Save**.
GitHub will automatically host your flat root-level files (like `index.html`) at your GitHub Pages URL!
