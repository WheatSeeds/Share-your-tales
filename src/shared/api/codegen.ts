import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "https://internship-social-media.purrweb.net/graphql",
  documents: "src/**/**/api/*.graphql",

  generates: {
    "src/": {
      preset: "near-operation-file",
      presetConfig: {
        extension: ".generated.ts",
        baseTypesPath: "shared/api/types.ts",
      },
      plugins: ["typescript-operations", "typescript-react-apollo"],
      config: {
        withHooks: true,
      },
    },

    "src/shared/api/types.ts": {
      plugins: ["typescript"],
    },
  },
};

export default config;
