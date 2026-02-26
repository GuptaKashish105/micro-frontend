# 🚀 Micro-Frontend Architecture

A modern, scalable micro-frontend application built with **React**, **Vite**, and **Module Isolation**. This project demonstrates how to build independent applications that can be dynamically loaded and composed at runtime.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Applications](#running-the-applications)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Configuration Files](#configuration-files)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

This micro-frontend project consists of **three independent React applications** that communicate through a shell/container application:

1. **Container App** - The main shell that orchestrates navigation and lazy-loads remote modules
2. **Homepage App** - A remote micro-frontend serving the home/landing page
3. **Courses App** - A remote micro-frontend serving the courses listing page

Each application is developed, built, and deployed independently, yet works seamlessly as a unified user experience.

### Why Micro-Frontends?

✅ **Independent Development** - Teams can work on different features without blocking each other  
✅ **Isolated Deployments** - Deploy updates to individual apps without redeploying the entire system  
✅ **Technology Flexibility** - Each micro-frontend can use different frameworks/versions  
✅ **Scalability** - Easier to scale and maintain large applications  
✅ **Code Reusability** - Share common logic across multiple frontends

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Container App (Port 5173)              │
│              ┌─────────────────────────────┐             │
│              │   React Router Navigation    │             │
│              │    (Controls App Flow)       │             │
│              └──────────────┬──────────────┘             │
│                             │                             │
│          ┌──────────────────┼──────────────────┐         │
│          │                  │                  │         │
│    ┌─────▼────────┐  ┌─────▼────────┐  ┌────▼──────┐  │
│    │   Navbar     │  │   Routes     │  │ Suspense  │  │
│    │  (Links)     │  │  (HOME/      │  │ (Loading) │  │
│    │              │  │   COURSES)   │  │           │  │
│    └──────────────┘  └──────────────┘  └───────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
          │                              │
          │                              │
          ▼                              ▼
┌──────────────────────┐    ┌──────────────────────┐
│  Homepage App        │    │  Courses App         │
│  (Port 5174)         │    │  (Port 5175)         │
├──────────────────────┤    ├──────────────────────┤
│ ▪ Home Component     │    │ ▪ CoursesFile Comp.  │
│ ▪ remoteEntry.tsx   │    │ ▪ remoteEntry.tsx    │
│ ▪ Vite Config        │    │ ▪ Vite Config        │
└──────────────────────┘    └──────────────────────┘
```

---

## 🛠️ Tech Stack

| Technology           | Version | Purpose                 |
| -------------------- | ------- | ----------------------- |
| **React**            | ^19.2.0 | UI Framework            |
| **React Router DOM** | ^6.20.0 | Client-side Navigation  |
| **Vite**             | ^7.3.1  | Build Tool & Dev Server |
| **TypeScript**       | ~5.9.3  | Type Safety             |
| **ESLint**           | ^9.39.1 | Code Linting            |
| **Prettier**         | Latest  | Code Formatting         |

---

## 📁 Project Structure

```
micro-frontend/
│
├── container/                    # Main shell application
│   ├── src/
│   │   ├── App.tsx              # Main router & navigation
│   │   ├── App.css              # Navbar & global styles
│   │   ├── main.tsx             # React entry point
│   │   ├── index.css            # Global styles
│   │   ├── remote-declarations.d.ts    # Type declarations for federated modules
│   │   └── remote-modules.d.ts         # Type declarations for URL imports
│   ├── vite.config.ts           # Vite configuration
│   ├── tsconfig.json            # TypeScript config (references)
│   ├── tsconfig.app.json        # App-specific TS config
│   └── package.json
│
├── homepage/                     # First remote micro-frontend
│   ├── src/
│   │   ├── Components/
│   │   │   └── Home.tsx         # Home page component
│   │   ├── App.tsx              # App wrapper
│   │   ├── main.tsx             # React entry point
│   │   ├── remoteEntry.tsx      # Export point for container
│   │   └── index.css            # Styles
│   ├── vite.config.ts           # Vite config (Port 5174, CORS enabled)
│   ├── tsconfig.json            # TypeScript config
│   └── package.json
│
├── courses/                      # Second remote micro-frontend
│   ├── src/
│   │   ├── Components/
│   │   │   └── CoursesFile.tsx  # Courses listing component
│   │   ├── App.tsx              # App wrapper
│   │   ├── main.tsx             # React entry point
│   │   ├── remoteEntry.tsx      # Export point for container
│   │   └── index.css            # Styles
│   ├── vite.config.ts           # Vite config (Port 5175, CORS enabled)
│   ├── tsconfig.json            # TypeScript config
│   └── package.json
│
├── .vscode/
│   └── settings.json            # VS Code settings (format on save)
│
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **VS Code** (recommended)

### Installation

1. **Clone or navigate to the project directory:**

```bash
cd micro-frontend
```

2. **Install dependencies for all three apps:**

```bash
# Homepage app
cd homepage
npm install
cd ..

# Courses app
cd courses
npm install
cd ..

# Container app
cd container
npm install
cd ..
```

3. **Optional: Install VS Code Extensions**
   - Install **Prettier** for code formatting: `esbenp.prettier-vscode`
   - This will enable format-on-save when you press `Cmd+S` (Mac) or `Ctrl+S` (Windows/Linux)

---

## ▶️ Running the Applications

The architecture requires **all three applications running simultaneously** for everything to work correctly.

### Start All Apps (Recommended: Use 3 terminals)

**Terminal 1 - Container (Main Shell, Port 5173):**

```bash
cd container
npm run dev
```

Opens at: `http://localhost:5173`

**Terminal 2 - Homepage (Remote App, Port 5174):**

```bash
cd homepage
npm run dev
```

Serves at: `http://localhost:5174`

**Terminal 3 - Courses (Remote App, Port 5175):**

```bash
cd courses
npm run dev
```

Serves at: `http://localhost:5175`

### Production Build

```bash
# Build each app
cd container && npm run build
cd ../homepage && npm run build
cd ../courses && npm run build
```

---

## ✨ Key Features

### 1. **Dynamic Module Loading**

Remote applications are loaded dynamically at runtime using:

```typescript
const HomePage = lazy(
  () => import("http://localhost:5174/src/remoteEntry.tsx"),
);
```

### 2. **Client-Side Routing**

Navigation between remote apps using **React Router**:

```
/ → Homepage
/courses → Courses
```

### 3. **Lazy Loading with Suspense**

Components are loaded asynchronously with a loading fallback:

```tsx
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/courses" element={<Courses />} />
  </Routes>
</Suspense>
```

### 4. **CORS Enabled**

Remote apps have CORS enabled to allow cross-origin requests from the container.

### 5. **Type Safety**

TypeScript declarations ensure type-safe imports from remote modules:

```typescript
declare module "http://localhost:5174/*" {
  import { ComponentType } from "react";
  const Component: ComponentType<object>;
  export default Component;
}
```

### 6. **Auto Format on Save**

VS Code automatically formats code when you save (`Cmd+S` / `Ctrl+S`).

---

## 🔧 How It Works

### Container App (`App.tsx`)

The container app acts as the **orchestrator**:

1. **Sets up React Router** with all routes
2. **Creates a Navigation Bar** with links to HOME and COURSES
3. **Lazy loads remote components** from their respective dev servers
4. **Handles navigation** using React Router
5. **Shows loading states** using Suspense

```tsx
export default function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">{/* Navigation Links */}</nav>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>{/* Remote Routes */}</Routes>
        </Suspense>
      </div>
    </Router>
  );
}
```

### Remote Apps (`remoteEntry.tsx`)

Each remote app exports its main component through `remoteEntry.tsx`:

**Homepage:**

```tsx
import Home from "./Components/Home";
export default Home;
```

**Courses:**

```tsx
import CoursesFile from "./Components/CoursesFile";
export default CoursesFile;
```

This entry point is what the container dynamically imports.

### Component Structure

**Home Component** - Basic landing page with:

- Welcome header
- Simple introduction text

**Courses Component** - Displays sample courses with:

- Course title, description, and duration
- List of 4 sample courses
- Clean card-based layout

---

## ⚙️ Configuration Files

### Vite Configuration

**Container (`vite.config.ts`):**

```typescript
export default defineConfig({
  plugins: [react()],
  // Default port: 5173
});
```

**Homepage (`vite.config.ts`):**

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    cors: true, // Enable CORS for container to load this app
  },
});
```

**Courses (`vite.config.ts`):**

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    cors: true, // Enable CORS for container to load this app
  },
});
```

### VS Code Settings (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

**What this does:** Automatically formats your code using Prettier whenever you save a file.

### TypeScript Configuration

**App-level (`tsconfig.app.json`):**

- Includes `src` and `remote-declarations.d.ts`
- Ensures TypeScript knows about remote module types
- Enables strict type checking

---

## 📜 Package.json Scripts

Each app includes these scripts (defined in `package.json`):

| Script            | Purpose                          |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start development server         |
| `npm run build`   | Build for production             |
| `npm run lint`    | Run ESLint to check code quality |
| `npm run preview` | Preview production build locally |
| `npm start`       | Execute custom start script      |

---

## 🐛 Troubleshooting

### ❌ Problem: "Cannot find module 'http://localhost:5174/...'"

**Solution:**

- Ensure the homepage app is running on port 5174
- Check that CORS is enabled in `vite.config.ts`
- Verify the `remoteEntry.tsx` file exists

### ❌ Problem: "Homepage not loaded" or "Courses not loaded" appears

**Solution:**

- Check browser console for errors
- Look at Network tab to see if the remote module is being fetched
- Ensure all three dev servers are running
- Restart the dev servers

### ❌ Problem: CORS errors in console

**Solution:**

- Make sure `cors: true` is set in homepage and courses `vite.config.ts`
- Restart the dev server after changing config

### ❌ Problem: Code doesn't auto-format on save

**Solution:**

- Install Prettier extension: `code --install-extension esbenp.prettier-vscode`
- Restart VS Code
- Ensure `.vscode/settings.json` has `formatOnSave: true`

### ❌ Problem: TypeScript errors about missing module types

**Solution:**

- Check that `remote-declarations.d.ts` and `remote-modules.d.ts` exist in `container/src/`
- Verify `tsconfig.app.json` includes these files
- Restart the TypeScript server in VS Code

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Micro-Frontend Architecture](https://micro-frontends.org)

---

## 📝 Summary

This micro-frontend architecture demonstrates:

✅ **Independent App Development** - Each app can be developed separately  
✅ **Dynamic Module Loading** - Components loaded at runtime  
✅ **Type-Safe Imports** - TypeScript ensures correctness  
✅ **Scalable Architecture** - Easy to add more micro-frontends  
✅ **Developer Experience** - Auto-formatting, hot reload, TypeScript support

---

## 🤝 Contributing

To add a new micro-frontend:

1. Create a new folder (e.g., `services/`)
2. Set up Vite with React and TypeScript
3. Create a `src/remoteEntry.tsx` exporting your main component
4. Add CORS and a new port in `vite.config.ts`
5. Update `container/src/App.tsx` to import your remote app
6. Add type declarations in `container/src/remote-declarations.d.ts`

---

## 📄 License

This project is for educational purposes. Feel free to modify and use it as needed.

---

**Happy Coding! 🚀**
