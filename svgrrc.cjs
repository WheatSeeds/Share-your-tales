module.exports = {
  jsxRuntime: "automatic",
  index: false,
  native: true,
  typescript: true,
  outDir: "../share-your-tales/src/shared/assets/icons/components",
  filenameCase: "kebab",
  template: require("../share-your-tales/src/shared/assets/icons/svgr-template.cjs"),
  prettierConfig: {
    parser: "typescript",
    arrowParens: "always",
    bracketSameLine: false,
    bracketSpacing: true,
    singleQuote: true,
    trailingComma: "all",
    printWidth: 110,
  },
  svgoConfig: {
    plugins: [
      {
        name: "removeViewBox",
        active: false,
      },
      {
        name: "removeXMLNS",
        active: true,
      },
    ],
  },
};
