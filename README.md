# 📰 E-News — India's Modern Digital Newspaper

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-brightgreen?style=for-the-badge&logo=github)](https://surajkh777.github.io/E_News/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 🌐 Live Site

👉 **[https://surajkh777.github.io/E_News/](https://surajkh777.github.io/E_News/)**

---

## 📋 Project Description

**E-News** is a fully responsive, modern digital newspaper UI built with vanilla HTML, CSS, and JavaScript. It features a premium editorial design inspired by world-class news publications, complete with a breaking news ticker, category filters, dark mode, search functionality, and an interactive article reader.

> No frameworks. No build tools. Pure web standards — fast, accessible, and production-ready.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Modern UI** | Playfair Display typography, editorial grid, glassmorphism accents |
| 🌙 **Dark Mode** | System-aware toggle with localStorage persistence |
| 📰 **Breaking Ticker** | Auto-scrolling live news ticker |
| 🔍 **Search** | Real-time article search with dropdown results |
| 🗂 **Category Filter** | Filter by Tech, Sports, India, World |
| ⭐ **Featured Hero** | Full-width hero for the top story |
| 🃏 **News Cards** | Image + title + description + author cards |
| 📖 **Article Modal** | Click any card to read the full article |
| 📈 **Trending Sidebar** | Top trending articles sidebar |
| 🏷 **Tags Cloud** | Browse by topic tags |
| 📧 **Newsletter** | Email signup widget |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |
| ♿ **Accessible** | ARIA roles, semantic HTML, keyboard navigation |

---

## 🗂 Project Structure

```
E_News/
│
├── index.html              # Main HTML
├── README.md               # This file
│
├── css/
│   └── style.css           # All styles (design system + components)
│
├── js/
│   └── app.js              # Application logic (data, rendering, interactions)
│
└── data/
    └── news.json           # Mock news data (reference)
```

> **Note:** All news data is embedded directly in `app.js` for GitHub Pages compatibility (no server needed).

---

## 🚀 How to Run Locally

### Option 1 — Just Open (Quickest)
```bash
# Clone the repo
git clone https://github.com/SurajKH777/E_News.git
cd E_News

# Open index.html directly in your browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Option 2 — Live Server (Recommended)
If you have VS Code with the **Live Server** extension:
1. Open the project folder in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Visit `http://127.0.0.1:5500`

### Option 3 — Python Simple Server
```bash
# Python 3
python -m http.server 8080
# Visit http://localhost:8080
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| **Primary Font** | Playfair Display (headlines) |
| **Body Font** | Inter |
| **Article Font** | Source Serif 4 |
| **Accent Red** | `#c0392b` |
| **Dark BG** | `#0d0d12` |
| **Border Radius** | 6px / 12px / 20px |
| **Transitions** | `0.25s cubic-bezier(0.4, 0, 0.2, 1)` |

---

## 📦 Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, CSS Grid, Flexbox, animations
- **Vanilla JavaScript** — ES6+, no dependencies
- **Google Fonts** — Playfair Display, Inter, Source Serif 4
- **Unsplash** — High-quality royalty-free images

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Suraj KH**  
GitHub: [@SurajKH777](https://github.com/SurajKH777)

---

<div align="center">
  <p>Built with ❤️ in India · © 2026 E-News</p>
</div>
