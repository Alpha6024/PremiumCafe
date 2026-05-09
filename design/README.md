# ☕ Premium Cafe

A cozy, minimal and fresh café booking website built with **React**, **Tailwind CSS v4**, and **Framer Motion**.

## ✨ Features

- Full-screen hero slider with 4 booking categories — Couple, Solo, Family, Friends
- Each slide shows a full-screen image/video with animated left-side text using the **Carattere** font
- Smooth Framer Motion crossfade transitions between slides
- 4 separate booking form pages with unique themes and fields
- Sticky navbar with smooth scroll to sections (Menu, About, Reviews, Contact)
- Mobile responsive with hamburger menu
- Indian-themed menu items and testimonials
- Newsletter subscription in footer

## 🗂️ Pages

| Route | Description |
|---|---|
| `/` | Home — hero slider + menu + about + reviews + footer |
| `/book/couple` | Couple booking form |
| `/book/solo` | Solo booking form |
| `/book/family` | Family booking form |
| `/book/friends` | Friends booking form |

## 🛠️ Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router DOM v7](https://reactrouter.com/)
- Google Fonts — [Carattere](https://fonts.google.com/specimen/Carattere)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
design/
├── public/
│   ├── couple.png
│   ├── solo.png
│   ├── soloo.mp4
│   ├── family.png
│   └── friends.png
├── src/
│   ├── components/
│   │   ├── hero.jsx
│   │   ├── CoupleBooking.jsx
│   │   ├── SoloBooking.jsx
│   │   ├── FamilyBooking.jsx
│   │   └── FriendsBooking.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── index.html
```

## 📸 Booking Themes

- 💑 **Couple** — Warm rose tones, romantic occasion selector
- ☕ **Solo** — Beige tones, vibe selector (quiet corner, window seat...)
- 🏡 **Family** — Green tones, adults + kids count
- 🎉 **Friends** — Peach tones, squad size + vibe selector

---

Made with 🤎 by Premium Cafe · © 2025
