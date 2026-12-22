# Dev Portfolio

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

Personal portfolio website featuring project showcase, tech stack, and an interactive Whack-a-Miku minigame.

![Portfolio Screenshot](docs/images/hero.png)

## Features

- Projects and collaborations showcase
- Tech stack display with categorization
- Game-style "home port" layout shared with [Dekxi Atelier](https://dekxi-atelier.vercel.app)
- Azur Lane and Limbus Ishmael themes
- Responsive design: the home port and each tab become separate pages on tablet and mobile
- Contact form via Formspree
- Whack-a-Miku minigame with fever mode and high score tracking

## Installation

```bash
git clone https://github.com/Dekxisosta/dev-portfolio.git
cd dev-portfolio
npm install
cp .env.example .env
# Add your Formspree form ID to .env
npm run dev
```

## Configuration

Create `.env` file:

```env
VITE_FORMSPREE_FORM_ID=your_form_id_here
```

Update portfolio data in `src/data.js`.

Replace images in `public/images/` directories.

## Build

```bash
npm run build
```

## Tech Stack

React 18, Vite 5, Custom CSS, Lucide Icons, Formspree

## License

MIT

## Contact

rroquxii@gmail.com | [GitHub](https://github.com/Dekxisosta) | [LinkedIn](https://www.linkedin.com/in/nel-xedrik-ariscon-9b7a40387/)
