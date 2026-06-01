# TaskFlow — Black & Gold Todo App

A modern, glassmorphism Todo app built with **React + Vite + Tailwind CSS**, themed in **Black (#000000) and Yellow (#FFD700)**.

## ✨ Features
- Add, edit, delete, and complete tasks
- Search + filter (All / Active / Completed)
- Due dates and priority levels (Low / Medium / High)
- Progress indicator with completion %
- LocalStorage persistence
- Toast notifications
- Dark mode by default
- **Picture-in-Picture mini window** — floating, draggable, always-on-top
- Keyboard shortcuts: `Enter` to add, `Esc` to close PiP
- Fully responsive (desktop / tablet / mobile)

## 🛠️ Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS
- lucide-react icons
- sonner toasts

## 🚀 Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:5173

### Production build
```bash
npm run build
npm run preview
```

## 🐳 Docker
```bash
docker build -t taskflow .
docker run -p 8080:80 taskflow
```
Open http://localhost:8080

## 🤖 CI/CD
GitHub Actions workflow at `.github/workflows/ci.yml` runs `npm install` and `npm run build` on every push and PR to `main`.

## 📁 Structure
```
src/
  components/todo/TodoApp.tsx   # All Todo UI (form, list, stats, PiP)
  pages/Index.tsx               # Mounts TodoApp
```
