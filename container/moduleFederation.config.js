const { dependencies } = require("./package.json");
module.exports = {
  name: "container",
  filename: "remoteEntry.js",
  remotes: {
    landingpage: "landingpage@http://localhost:5173/remoteEntry.js",
    coursespage: "coursespage@http://localhost:5174/remoteEntry.js",
  },
  exposes: {},
  shared: {
    ...dependencies,
    react: {
      singleton: true,
      import: "react",
      shareScope: "default",
      requiredVersion: dependencies.react,
    },
    "react-dom": {
      singleton: true,
      requiredVersion: dependencies["react-dom"],
    },
  },

};
