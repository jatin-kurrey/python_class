# 🎓 PyHero — Multi-Course Coding Academy (Hinglish)

**PyHero** ek market-ready, fully static course platform hai — **5 coding courses, 200 structured
lessons** (Hinglish medium) ke saath. Koi backend nahi, koi login nahi — kholo aur seekhna shuru karo.

**Live:** https://jatin-kurrey.github.io/python.io/

## 📚 Courses

| Course | Days | Phases | Coverage |
|---|---|---|---|
| 🐍 **Python** | 90 | 17 | Basics → OOP → Advanced (decorators, asyncio, concurrency) → Testing → Databases & APIs → DSA → Capstone & Career |
| 🌐 **Web Dev** | 30 | 6 | HTML, CSS, Flexbox/Grid, JavaScript, DOM, Fetch/API, projects, deployment |
| ☕ **Java** | 30 | 6 | Core, OOP deep, Collections, Exceptions, JDBC, Multithreading, Spring Boot intro |
| ⚡ **C++** | 30 | 6 | Core, pointers, OOP, templates, STL, smart pointers, DSA foundations, CP |
| 🗄️ **SQL** | 20 | 4 | SELECT → JOINs → Window functions, CTEs → DB design → analytics project |

## ✨ Features

| Feature | Detail |
|---|---|
| 🗺️ **Course Catalog + Roadmaps** | Har course ka phase-wise roadmap — day cards, progress badges |
| 📚 **200 Full Lessons** | Teaching script, board work, live demos, questions, test, homework |
| 📊 **Dashboard** | Course tabs, progress ring, stats, phase-wise progress, continue-where-you-left |
| ✅ **Progress Tracking** | Per-course checklists + day completion — `localStorage` mein private save |
| 🔍 **Instant Search** | `Ctrl+K` ya `/` — saare lessons ka cross-course full-text search |
| 📝 **Quiz Engine** | Per-course quiz banks, instant scoring + explanations, best-score tracking |
| 🏆 **Certificates** | Har course ka alag certificate — canvas → PNG download |
| 🌙 **Dark / Light Theme** | Formal light-first design, optional dark mode — preference save hoti hai |
| 📱 **PWA + Offline** | Service worker — ek baar khologe toh offline bhi chalega |
| 🚀 **Zero Build Step** | Pure HTML/CSS/JS — koi framework, koi npm install nahi |

## 📁 Structure

```
pyhero-platform/
├── index.html          # Marketing landing page + course catalog
├── course.html         # Per-course roadmap (?c=python|webdev|java|cpp|sql)
├── dashboard.html      # Progress dashboard (course tabs, ring, stats, phases)
├── quizzes.html        # Quiz engine (per-course tabs)
├── certificate.html    # Certificate generator (canvas → PNG)
├── 404.html            # Custom 404
├── lessons/
│   ├── python/         # day1.html … day90.html
│   ├── webdev/         # day1.html … day30.html
│   ├── java/           # day1.html … day30.html
│   ├── cpp/            # day1.html … day30.html
│   └── sql/            # day1.html … day20.html
├── css/style.css       # Design system (formal, light-first + dark mode)
├── js/
│   ├── main.js         # Platform engine (theme, search, progress, quiz, cert)
│   ├── data.js         # COURSES registry (auto-generated)
│   ├── quizzes*.js     # Quiz banks (per course)
│   └── search-index.js # Full-text search index (auto-generated)
├── assets/             # Favicon + cover images
├── docs/               # LESSON-TEMPLATE.md + CURRICULUM.md (content standards)
├── tools/              # build-data.py, build-sitemap.py (generators)
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (offline support)
├── netlify.toml        # Deploy config (Netlify)
├── vercel.json         # Deploy config (Vercel)
└── robots.txt / sitemap.xml
```

## 🛠️ Content Pipeline

Naye lessons add/update karne ke liye:

1. `docs/CURRICULUM.md` — course curriculum reference
2. `docs/LESSON-TEMPLATE.md` — lesson ka exact HTML skeleton + rules
3. `python3 tools/build-data.py` — data.js + search-index.js regenerate
4. `python3 tools/build-sitemap.py` — sitemap regenerate
5. Commit + push → GitHub Pages auto-deploy

## 🚀 Local Run

```bash
cd pyhero-platform
python3 -m http.server 8091
# → http://localhost:8091
```

> Direct file kholna (`file://`) bhi chal jayega, lekin search index aur service worker
> ke liye local server better hai.

## 🌐 Deploy

Live GitHub Pages pe hai — `git push` karte hi auto-deploy:

```bash
git add -A && git commit -m "update" && git push
```

**Netlify:** `netlify.toml` included — drag-drop ya CLI. **Vercel:** `vercel.json` included.

## 📄 License

Content © PyHero Academy — personal learning use free. Platform code MIT.
