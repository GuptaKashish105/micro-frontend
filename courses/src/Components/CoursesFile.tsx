import React from "react";

type Course = {
  id: number;
  title: string;
  description: string;
  duration: string;
};

const sampleCourses: Course[] = [
  {
    id: 1,
    title: "Intro to React",
    description: "Learn the basics of React and components.",
    duration: "3 hours",
  },
  {
    id: 2,
    title: "TypeScript Fundamentals",
    description: "Get started with TypeScript and types.",
    duration: "2.5 hours",
  },
  {
    id: 3,
    title: "Web Accessibility",
    description: "Accessibility best practices for the web.",
    duration: "1.5 hours",
  },
  {
    id: 4,
    title: "Testing with Jest",
    description: "Write unit tests for your JavaScript code.",
    duration: "2 hours",
  },
];

const CoursesFile: React.FC = () => {
  return (
    <div style={{ padding: 20 }}>
      <h2>Courses</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {sampleCourses?.map((c) => (
          <li
            key={c?.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: 12,
              marginBottom: 10,
            }}
          >
            <h3 style={{ margin: "0 0 6px 0" }}>{c.title}</h3>
            <p style={{ margin: "0 0 6px 0" }}>{c.description}</p>
            <small style={{ color: "#555" }}>Duration: {c.duration}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CoursesFile;
