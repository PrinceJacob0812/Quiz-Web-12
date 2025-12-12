<<<<<<< HEAD
# Test Your Knowledge Quiz

A beautiful, pixel-perfect quiz application built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Framer Motion provides elegant entrance and interaction animations
- **Progress Tracking**: Visual progress bar shows quiz completion
- **Smart Navigation**: Previous/Next buttons with intelligent enabling/disabling
- **Answer Preservation**: Your answers are preserved when navigating between questions
- **Final Score Calculation**: Automatic percentage-based scoring
- **Accessible UI**: Semantic buttons, ARIA labels, and keyboard focus support

## Setup

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will start on `http://localhost:5173`

### Build

```bash
npm run build
```

Output will be in the `dist/` directory.

## Project Structure

```
src/
├── components/
│   ├── QuizLayout.tsx       # Main wrapper component
│   ├── QuestionPage.tsx     # Reusable question display
│   ├── ProgressDots.tsx     # Segmented progress bar
│   ├── OptionCard.tsx       # Individual option card
│   ├── NavButtons.tsx       # Previous/Next buttons
│   ├── Paw.tsx             # Animated paw mascot
│   └── ResultPage.tsx       # Final score screen
├── App.tsx                  # Main app with state management
├── main.tsx                 # React entry point
└── index.css                # Global styles
```

## Customization

### Color Palette

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  'quiz-canvas': '#eef9fb',    // Background
  'quiz-panel': '#e8f7fb',     // Question panel
  'quiz-title': '#1f5f6f',     // Title text
  'quiz-selected': '#dff6fb',  // Selected option
  'quiz-highlight': '#cfeff6', // Hover highlight
}
```

### Questions

Edit the `QUESTIONS` array in `src/App.tsx`:

```typescript
const QUESTIONS = [
  {
    question: 'Your question here?',
    options: ['Option 1', 'Option 2', 'Option 3'],
    correct: 'Option 1',
  },
  // Add more questions...
];
```

### Paw Animation

The paw component includes a placeholder SVG. To replace with your own PNG:

1. Add your paw image to `src/assets/paw.png`
2. Update `src/components/Paw.tsx` to use the image instead of the SVG:

```typescript
<motion.img
  src="/paw.png"
  alt="Paw mascot"
  className="w-16 h-16"
  // ... animation props
/>
```

## Typography

- **Headings**: Playfair Display (italic)
- **Body**: Inter

Fonts are loaded from Google Fonts in `index.html`

## Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 3** - Utility-first styling
- **Framer Motion 11** - Animation library
- **Lucide React** - Icon library
- **Vite 5** - Build tool

## License

MIT
=======
# Quiz-Web
Frontend Developer Intern – Assignment
📋 Overview

This project is a pixel-perfect desktop web interface built based on the provided Figma design as part of the Frontend Developer Intern Assignment.
The goal was to accurately implement the UI with smooth interactions, clean code, and modern frontend best practices.

🎯 Features Implemented

Pixel-perfect UI matching the Figma design (desktop only)

Responsive layout for desktop screens

Smooth animations and transitions

Clean component-based architecture

Accessible markup following WCAG 2.1 guidelines

Optimized performance using modern tooling

🛠️ Tech Stack

React (with TypeScript)

Tailwind CSS

Vite

Framer Motion (animations)

ES6+ JavaScript

🎨 Design Reference

Figma Design:
(Provided as part of the assignment)

🚀 Live Demo

👉 Live URL:
https://YOUR-VERCEL-URL.vercel.app

📂 Folder Structure
project/
├── public/
│   └── assets/
│       ├── paw.gif
│       └── speech.png
├── src/
│   ├── components/
│   │   ├── NavButtons.tsx
│   │   ├── OptionCard.tsx
│   │   ├── Paw.tsx
│   │   ├── ProgressDots.tsx
│   │   ├── QuestionPage.tsx
│   │   ├── QuizLayout.tsx
│   │   └── ResultPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git

2️⃣ Navigate to Project Folder
cd project

3️⃣ Install Dependencies
npm install

4️⃣ Run Locally
npm run dev


The app will run at:

http://localhost:5173

📦 Build for Production
npm run build

☁️ Deployment

The project is deployed on Vercel.

Deployment Steps:

Connect GitHub repository to Vercel

Set root directory as project

Build command: npm run build

Output directory: dist

🧠 Assumptions Made

Desktop-only design (as specified)

No backend/API integration required

Static assets handled via public folder

Quiz data is static for demonstration

⏱️ Time Spent

Design implementation & layout: ~6 hours

Animations & polish: ~2 hours

Debugging & deployment: ~1 hour

Total: ~9 hours.


Live Demo:
https://YOUR-VERCEL-URL.vercel.app

🙌 Author

Prince Jacob
Frontend Developer Intern Applicant
>>>>>>> aecb69fe39c1e82adee6088414fbf6551f3e40ff
