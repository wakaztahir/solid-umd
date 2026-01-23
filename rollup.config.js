import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import replace from "@rollup/plugin-replace";
import terser from "@rollup/plugin-terser";

const plugins = [
  resolve({
    browser: true,
    exportConditions: ["browser", "import"]
  }),
  commonjs(),
  replace({
    "process.env.NODE_ENV": JSON.stringify("production"),
    preventAssignment: true
  }),
  terser()
];

export default [
  // solid-js
  {
    input: "node_modules/solid-js/dist/solid.js",
    output: {
      file: "dist/solid.min.js",
      format: "umd",
      name: "Solid",
      exports: "named",
      sourcemap: true
    },
    plugins
  },
  // solid-js/web
  {
    input: "node_modules/solid-js/web/dist/web.js",
    output: {
      file: "dist/solid-web.min.js",
      format: "umd",
      name: "SolidWeb",
      exports: "named",
      sourcemap: true,
      globals: {
        "solid-js": "Solid"
      }
    },
    external: ["solid-js"],
    plugins
  },
  // solid-js/h
  {
    input: "node_modules/solid-js/h/dist/h.js",
    output: {
      file: "dist/solid-h.min.js",
      format: "umd",
      name: "SolidH",
      exports: "named",
      sourcemap: true,
      globals: {
        "solid-js": "Solid"
      }
    },
    external: ["solid-js"],
    plugins
  }
];
