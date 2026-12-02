const { resolve } = require("node:path");
const { defineConfig } = require("vite");

module.exports = defineConfig({
  build: {
    rolldownOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        v1: resolve(__dirname, "v1.html"),
        v6video: resolve(__dirname, "v6video.html"),
      },
    },
  },
});
