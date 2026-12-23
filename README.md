
# Juliet S. Pontanares | Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-2563EB?style=for-the-badge)](https://julpontanares-byte.github.io/personal-portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github)](https://github.com/julpontanares-byte)
[![Deployment](https://github.com/julpontanares-byte/personal-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/julpontanares-byte/personal-portfolio/actions)

A responsive personal developer portfolio showcasing my technical skills, academic projects, research experience, and background in software development and artificial intelligence.

## About Me

I am Juliet S. Pontanares, a Computer Science student at Camarines Sur Polytechnic Colleges (CSPC) and an aspiring software developer.

I am passionate about building practical software solutions, exploring artificial intelligence, and creating meaningful digital experiences through technology. My academic and collaborative projects have allowed me to develop experience in programming, user interface design, system analysis, and technical documentation.

I am open to internship opportunities, entry-level development roles, and collaborative projects that allow me to apply and further develop my technical skills.

## Live Website

Visit my portfolio:

**[julpontanares-byte.github.io/personal-portfolio](https://julpontanares-byte.github.io/personal-portfolio/)**


## Website Preview

### Desktop View

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Desktop Dark Mode](public/images/preview/desktop-dark.png) | ![Desktop Light Mode](public/images/preview/desktop-light.png) |

### Mobile View

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Mobile Dark Mode](public/images/preview/mobile-dark.png) | ![Mobile Light Mode](public/images/preview/mobile-light.png) |


## Features

- Responsive layouts for desktop, tablet, and mobile devices
- Light and dark themes with persistent user preferences
- Smooth scrolling and active navigation highlighting
- Interactive project cards with category filtering
- Expandable project highlights
- Full-size project image previews
- Resume viewing
- Contact information and social links
- Custom favicon and SEO metadata
- Automated deployment through GitHub Actions

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface development |
| Vite | Development environment and production bundling |
| Tailwind CSS | Responsive styling and theme customization |
| Motion | Animations and interactive transitions |
| Lucide React | User interface icons |
| JavaScript | Application logic and interactivity |
| Git and GitHub | Version control and source code management |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Website hosting |

## Featured Projects

### BuzzBee

**Vision-Based Autonomous Delivery Robot**

An autonomous delivery robot that uses real-time indoor sign recognition to navigate delivery destinations and respond to obstacles and restricted areas.

- Technologies: Python, YOLOv8, PyTorch, OpenCV, ESP32
- Role: Team Member
- [View Source Code](https://github.com/julpontanares-byte/projects-portfolio/tree/main/BuzzBee)

### campusKubo

**Boarding and Bedspace Finder for Students**

A localized application that helps students discover boarding houses and bedspaces through property listings, advanced filters, reservations, and role-based portals.

- Technologies: Python, Flet, SQLite, Argon2
- Role: Front-End Co-Developer
- [View Source Code](https://github.com/julpontanares-byte/projects-portfolio/tree/main/campusKubo)

### FocusBreaker

**Productivity Timer Application**

A productivity application inspired by the Pomodoro technique, featuring customizable work modes, automated breaks, session tracking, and productivity analytics.

- Technologies: Python, PySide6, Flet, SQLite
- Role: Team Member
- [View Source Code](https://github.com/julpontanares-byte/projects-portfolio/tree/main/focusBreakerv2)

### Automated Concept Map Generation

**BSCS Research Paper Navigation Using NLP and Graph Algorithms**

An undergraduate thesis project that extracts key concepts and semantic relationships from research papers and presents them through interactive concept maps and knowledge graphs.

- Technologies: Natural Language Processing, Graph Algorithms, Knowledge Graphs, Data Visualization
- Role: Co-Developer
- Project Type: Undergraduate Thesis
- [View Research Prototype](https://chiaseedss.github.io/csthesis-navtool/repository_level_map.html)

### Computer Vision Laboratories

**Google Colab Notebook Collection**

A collection of hands-on laboratory activities demonstrating practical knowledge of image processing, computer vision techniques, and Python programming.

- Technologies: Python, Google Colab, Jupyter Notebook
- Role: Student Developer
- [View Laboratory Activities](https://github.com/julpontanares-byte/projects-portfolio/tree/main/cv-labs)

For more academic and collaborative projects, visit my [Projects Repository](https://github.com/julpontanares-byte/projects-portfolio).

## Project Structure

```text
personal-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/
│   ├── favicon.svg
│   └── Vita_Pontanares.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ImageModal.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── projects.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js 24 (recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/julpontanares-byte/personal-portfolio.git
```

Navigate to the project directory:

```bash
cd personal-portfolio
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm ci` | Install project dependencies from the lockfile |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check source code using ESLint |

## Deployment

This portfolio is hosted on GitHub Pages and deployed automatically through GitHub Actions.

Whenever changes are pushed to the `main` branch, the deployment workflow:

1. Checks out the repository.
2. Configures the Node.js environment.
3. Installs project dependencies.
4. Generates the production build.
5. Uploads the build artifact.
6. Deploys the website to GitHub Pages.

The deployment workflow is located in:

`.github/workflows/deploy.yml`

## Contact

I am open to professional opportunities, internships, and collaborative development projects.

- Personal Email: [pontanaresjuliet41@gmail.com](mailto:pontanaresjuliet41@gmail.com)
- Academic Email: [julpontanares@my.cspc.edu.ph](mailto:julpontanares@my.cspc.edu.ph)
- GitHub: [@julpontanares-byte](https://github.com/julpontanares-byte)
- Portfolio: [Personal Developer Portfolio](https://julpontanares-byte.github.io/personal-portfolio/)
- Location: Philippines

## Acknowledgments

This portfolio was developed using open-source technologies and reflects my ongoing learning and experience in Computer Science, software development, and artificial intelligence.

The featured collaborative projects are credited to their respective team members and contributors.

---

Designed and developed by **Juliet S. Pontanares**.
