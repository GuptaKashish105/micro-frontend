import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const HomePage = lazy(() =>
  import("http://localhost:5174/src/remoteEntry.tsx").catch(() => ({
    default: () => <div>Homepage not loaded</div>,
  })),
);
const Courses = lazy(() =>
  import("http://localhost:5175/src/remoteEntry.tsx").catch(() => ({
    default: () => <div>Courses not loaded</div>,
  })),
);

export default function App() {
  return (
    // used browser routers which are /, /courses
    <Router>
      <div>
        <nav className="navbar">
          <ul>
            <li>
              <Link to="/">HOME</Link>
            </li>
            <li>
              <Link to="/courses">COURSES</Link>
            </li>
          </ul>
        </nav>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<Courses />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}
