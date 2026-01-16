# React TypeScript Project with React Router DOM

A modern React TypeScript project built with the latest versions of React and React Router DOM.

## 🚀 Tech Stack

- **React** 19.2.0 - Latest version of React
- **React Router DOM** 7.12.0 - Latest version for client-side routing
- **TypeScript** 5.9.3 - Type-safe JavaScript
- **Vite** 7.2.4 - Fast build tool and dev server
- **ESLint** - Code linting

## 📦 Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## 🏃 Running the Project

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Run ESLint to check for code issues:

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── pages/          # Page components
│   ├── Home.tsx    # Home page
│   ├── About.tsx   # About page
│   └── Contact.tsx # Contact page
├── assets/         # Static assets
├── App.tsx         # Main app component with routing
├── main.tsx        # Entry point
├── App.css         # App styles
└── index.css       # Global styles
```

## 🧭 Routing

The project uses React Router DOM v7 for client-side routing. Three routes are configured:

- `/` - Home page
- `/about` - About page
- `/contact` - Contact page

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint configuration
- `.gitignore` - Git ignore patterns

## 📝 Notes

This project uses:
- Vite for fast HMR (Hot Module Replacement)
- React 19 with the latest features
- TypeScript for type safety
- React Router DOM v7 for modern routing patterns
