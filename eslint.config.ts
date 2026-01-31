import {defineConfig} from 'eslint/config';
import eslintPluginHtml from '@html-eslint/eslint-plugin';
// import eslintParserHtml from '@html-eslint/parser';
// @ts-expect-error no types
import eslintPluginInlineScripts from 'eslint-plugin-html';

export default defineConfig([
  {
    files: ['**/*.html'],
    plugins: {
      html: eslintPluginHtml,
      'inline-scipts': eslintPluginInlineScripts,
    },
    language: 'html/html',
    rules: {
      'no-irregular-whitespace': 2,
      'no-alert': 2,
      'html/lowercase': 2,
    },
    languageOptions: {
      // parser: eslintParserHtml,
      parserOptions: {},
    },
  },
]);
