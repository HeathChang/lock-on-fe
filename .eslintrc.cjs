// Lock-On 모노레포 ESLint 설정
// .ruler/base.md + sdk.md + frontend.md 룰을 코드로 강제하는 첫 레이어.
// 패키지별 추가 룰은 packages/<name>/.eslintrc.cjs 에 두는 것을 권장.

module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'import'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    'no-console': 'warn',
    'no-restricted-syntax': [
      'error',
      {
        selector: "CallExpression[callee.name='eval']",
        message: 'eval 금지 — base.md / sdk.md',
      },
      {
        selector: "NewExpression[callee.name='Function']",
        message: 'new Function 금지 — base.md / sdk.md',
      },
    ],
  },
  overrides: [
    {
      // SDK 패키지 — vision.md §6.3 + sdk.md 절대 규칙 강제
      files: ['packages/sdk/**/*.{ts,tsx}'],
      rules: {
        'no-console': 'error',
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['react', 'react-*', 'vue', '@angular/*', 'svelte'],
                message: 'SDK 는 프레임워크 import 금지 — sdk.md 절대 규칙',
              },
              {
                group: ['node:*', 'fs', 'path', 'os', 'crypto', 'http', 'https'],
                message: 'SDK 는 Node.js API 금지 (브라우저 only) — sdk.md',
              },
              {
                group: ['@lockon/dashboard', '@lockon/ui', '@lockon/landing'],
                message: 'SDK 는 다른 내부 패키지 import 금지. shared 의 타입만 import type 으로 허용.',
              },
            ],
          },
        ],
      },
    },
    {
      // Dashboard / Landing 은 SDK 를 직접 import 하지 않는다
      files: ['packages/dashboard/**/*.{ts,tsx}', 'packages/landing/**/*.{ts,tsx,astro}'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@lockon/sdk'],
                message: 'dashboard/landing 은 SDK 를 직접 import 하지 않는다 (호스트 페이지가 박는 것) — base.md §모노레포',
              },
            ],
          },
        ],
      },
    },
  ],
  ignorePatterns: [
    'dist/',
    'build/',
    '.turbo/',
    '.astro/',
    'node_modules/',
    '*.config.*',
    // Astro 자동 생성 — astro check 가 검사
    '**/env.d.ts',
  ],
};
