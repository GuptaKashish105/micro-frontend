/// <reference types="react" />

// Module Federation / named remote declarations
declare module "coursespage/CoursesFile" {
  const CoursesFile: React.ComponentType<object>;
  export default CoursesFile;
}

declare module "landingpage/Home" {
  const Home: React.ComponentType<object>;
  export default Home;
}

// Allow TypeScript to accept dynamic imports from these remote dev servers (URL imports).
// This silences "Cannot find module 'http://...'{ }" (ts2307) errors when importing ESM by URL.
declare module "http://localhost:5174/*" {
  const Component: unknown;
  export default Component;
}

declare module "http://localhost:5175/*" {
  const Component: unknown;
  export default Component;
}

// Generic fallback for other absolute http(s) imports if needed
declare module "http://*" {
  const Component: unknown;
  export default Component;
}
