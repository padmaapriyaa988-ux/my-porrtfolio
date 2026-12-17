# Padmapriya M — 3D Interactive Developer Portfolio

An ultra-premium, futuristic, dark-themed 3D developer portfolio built for **Padmapriya M** (BCA Student & Aspiring IT Professional, Bengaluru). Designed with a cyber-teal obsidian aesthetic, Three.js interactive 3D visuals, GSAP + ScrollTrigger choreography, glassmorphism UI, and full static hosting compatibility for **GitHub Pages**.

---

## ✨ Key Features

- **Futuristic Design System**: Deep obsidian (`#050809`) & dark slate (`#0D1416`) surfaces paired with glowing neon teal (`#00E5D4`, `#65FFF0`) accents, glassmorphism cards, animated gradient meshes, light beams, and cursor-following ambient spotlight.
- **Interactive Three.js 3D Experience**: Full-viewport depth-sorted 3D particle star-field + rotating multi-layered holographic geometric sculpture (`Icosahedron`, `Octahedron`, orbital torus rings, dynamic lights) with smooth mouse parallax and lightweight mobile optimization.
- **GSAP + ScrollTrigger Animations**:
  - Cinematic geometric preloader & seamless entrance choreography
  - Character-by-character hero name reveal, typewriter cycling roles, word-by-word reveals, and text-scramble section eyebrows
  - Animated SVG/CSS experience timeline line-drawing on scroll
  - 3D cursor tilt cards, magnetic buttons with ripple feedback, smooth scroll progress indicator, and modal transitions
  - Full `prefers-reduced-motion` accessibility support
- **Authentic Resume Content**:
  - **About Me**: Split layout with 3D floating profile card, educational highlights, career focus, spoken languages, and soft skills
  - **Interactive Skills**: Category-filtered skill cards (`Programming Languages`, `Frontend`, `Backend`, `Frameworks & Libraries`, `Data & Analytics Tools`, `Development Tools & Core CS`) with zero invented proficiency percentages
  - **Projects Showcase**: Interactive filterable gallery featuring *Purchase Bill and Sales Invoice Data Extraction System* and *Online Escape Room Game*, complete with animated image masks and glassmorphic detail modals
  - **Experience Timeline**: Internship at *SraAI Enterprise Pvt Ltd* (`App Developer / Python Developer Intern`)
  - **Education & Certifications**: Mount Carmel College (BCA 2027 Expected), 12th & 10th Standard scores, plus Udemy *The Complete Computer Networks Course: From Zero to Expert!*
  - **Contact & Resume Download**: Direct `mailto:` trigger, one-click Copy Email / Copy Phone with toast notifications, and functional static PDF download (`assets/resume/resume.pdf`)

---

## 🛠️ Technology Stack

- **Core**: HTML5, CSS3, ES6+ JavaScript
- **Layout & Grid**: Bootstrap 5.3
- **3D WebGL**: Three.js (`r160`)
- **Motion & Scroll**: GSAP 3 + ScrollTrigger
- **Icons & Typography**: Lucide Icons, Google Fonts (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`)

---

## 📁 Project Structure

```text
MyPortfolio/
├── index.html
├── README.md
├── .gitignore
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── three-scene.js
│   ├── animations.js
│   └── script.js
└── assets/
    ├── images/
    │   ├── profile-portrait.jpg
    │   ├── project-invoice-system.jpg
    │   └── project-escape-room.jpg
    ├── icons/
    │   └── favicon.svg
    └── resume/
        └── resume.pdf
```

---

## 🔧 Customization Guide

1. **Profile Image**: Replace `assets/images/profile-portrait.jpg` with your personal headshot (keep the same filename or update the `src` in `index.html`).
2. **Add GitHub / LinkedIn Links**: Open `js/script.js` and fill in the `PORTFOLIO_CONFIG.social` object (`github` and `linkedin` URLs). Once populated, the corresponding buttons appear automatically in both the Hero and Contact sections.
3. **Add Project Repository / Live Demo Links**: Update `PROJECTS_DATA` in `js/script.js` with `githubUrl` or `liveUrl` strings whenever repositories become public.
4. **Update Resume PDF**: Replace `assets/resume/resume.pdf` with any updated PDF resume.

---

## 🚀 GitHub Pages Deployment

This portfolio uses **100% relative asset paths** and requires no build tools or backend server.

### Option A: Deploy from a Repository Root (`main` branch)
1. Create a new public repository on GitHub (e.g., `padmapriya-portfolio` or `<username>.github.io`).
2. Push the contents inside `MyPortfolio/` to the repository root:
   ```bash
   cd MyPortfolio
   git init
   git add .
   git commit -m "Initial 3D developer portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Actions to publish your site at:
   - `https://<your-username>.github.io/<your-repo>/` (or `https://<your-username>.github.io/` if named `<your-username>.github.io`).

---

## 💻 Local Preview

Run any static HTTP server inside `MyPortfolio/`:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.
