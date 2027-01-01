# News & Magazine Frontend

A responsive editorial homepage built with React, Bootstrap, and SCSS. It brings news-style sections, article cards, author details, and newsletter content together in a reusable page layout.

## Highlights

- Responsive layout built with Bootstrap's grid and spacing utilities
- Sports updates and sponsored article sections
- Article cards with category labels, author details, dates, and optional reading times
- Newsletter signup section and multi-column footer
- Cookie consent banner and floating back-to-top control
- Reusable React components with SCSS styling and Font Awesome icons

## Built With

- React
- Bootstrap 5
- Sass (SCSS)
- Font Awesome
- Create React App

## Getting Started

From the project directory:

```bash
npm install
npm start
```

The development server opens at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the app in development mode |
| `npm test` | Run the test suite |
| `npm run build` | Create an optimized production build in `build/` |

## Project Structure

```text
src/
├── components/ours/   # Shared UI components
├── db/internal.js     # Local sample content and user data
├── parts/             # Header, sports, sponsored, story, footer, and cookie sections
├── scss/              # Shared styles and utilities
├── App.js             # Page composition
└── App.scss           # Global styles
```

## Content Notes

The page uses local sample data, while article images and profile photos are loaded from remote URLs. Several links are placeholders (`#`) and should be replaced with real destinations before production use.
