import { createRequire } from "node:module";

// app.js and everything it loads is CommonJS. Loading it through `require`
// (instead of `import`) keeps it out of the server bundle, so the bundler
// traces the real files and ships them together with their node_modules.
const require = createRequire(import.meta.url);
const { app } = require("../../app.js");

export const config = {
  // EJS templates and static assets are read from disk at runtime.
  includedFiles: ["../../views/**", "../../public/**"],
};

const server = app.listen(process.env.PORT, () => {
  console.log("running");
});

server.on("error", (err) => {
  console.error(err);
});
