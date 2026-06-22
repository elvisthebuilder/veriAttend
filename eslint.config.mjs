// ESLint configuration for Next.js
// Flat config format with Next.js ESLint plugin
export default [
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    rules: {
      'no-console': 'warn',
      'no-debugger': 'warn',
    },
  },
];
