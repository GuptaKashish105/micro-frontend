import { ComponentType } from "react";

// Allow TypeScript to accept dynamic imports from these remote dev servers.
// These modules are expected to export React components as default.

declare module "http://localhost:5174/*" {
  const Component: ComponentType<object>;
  export default Component;
}

declare module "http://localhost:5175/*" {
  const Component: ComponentType<object>;
  export default Component;
}

// Generic fallback for other absolute http(s) imports if needed
declare module "http://*" {
  const Component: ComponentType<object>;
  export default Component;
}
