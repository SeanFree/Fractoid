/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-tailwindcss'],
  plugins: ['stylelint-order'],
  rules: {
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['apply'] }],
    'custom-property-pattern': null,
    'hue-degree-notation': null,
    'import-notation': null,
    'lightness-notation': null,
    'nesting-selector-no-missing-scoping-root': null,
  },
}
