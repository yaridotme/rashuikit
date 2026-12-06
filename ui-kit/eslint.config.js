// One ESLint config for the whole frontend; every package runs `eslint .` against it.
import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/node_modules/**"] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { globals: globals.browser },
    plugins: { "react-hooks": reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    // The panel's service worker (RERP-3.44): its own globals (self, caches).
    files: ["**/public/sw.js"],
    languageOptions: { globals: globals.serviceworker },
  },
  {
    // Plain Node guards run by `lint` (packages/ui/scripts/check-tokens.mjs, RERP-3.28).
    files: ["**/scripts/**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    // ⛔ No raw text size, spacing or icon size in the UI (decision 040, RERP-3.58): they come from
    // tokens.json (`tokens.text.*.size`, `tokens.space[...]`, `tokens.icon.*`). 0 is allowed. Widths
    // of windows and columns, and sizes the live wallboard computes, keep their own numbers.
    files: ["apps/*/src/**/*.{ts,tsx}", "packages/ui/src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Property[key.name=/^(fontSize|gap|rowGap|columnGap|margin(Block|Inline)?(Start|End)?|padding(Block|Inline)?(Start|End)?)$/][value.type='Literal'][value.raw=/^[1-9]/]",
          message: "Raw size: use tokens.text.<step>.size or tokens.space[<step>] (07-brand.md).",
        },
        {
          selector: "JSXOpeningElement[name.name='Space'] > JSXAttribute[name.name='size'] > JSXExpressionContainer > Literal[raw=/^[1-9]/]",
          message: "Raw Space size: use tokens.space[<step>] (07-brand.md).",
        },
        {
          selector: "JSXAttribute[name.name='size'] > JSXExpressionContainer > Literal[raw=/^[12][0-9]$/]",
          message: "Raw icon size: use tokens.icon.sm | md | lg (decision 040).",
        },
        {
          selector: "JSXOpeningElement[name.object.name='Lucide'] > JSXAttribute[name.name='size'] > JSXExpressionContainer > Literal[raw!=/^[12][0-9]$/]",
          message: "Raw icon size: use tokens.icon.sm | md | lg (decision 040).",
        },
      ],
    },
  },
  {
    // ⛔ Apps never import antd directly — only through @erprash/ui (architecture, «Frontend»),
    // so changing the kit later touches one package. ⛔ No parseFloat on money (04-standards/01-money.md).
    files: ["apps/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["antd", "antd/*", "@ant-design/*"], message: "Import from @erprash/ui, not antd." },
          ],
        },
      ],
      "no-restricted-globals": ["error", { name: "parseFloat", message: "Money is a string; see 01-money.md." }],
    },
  },
);
