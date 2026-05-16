import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

// Lock-On SDK 듀얼 빌드 — sdk.md §의존성/번들 크기.
// ESM(npm) + IIFE(CDN) 동시 생성. 외부 의존성 0, tree-shake 활성.
export default defineConfig({
  build: {
    target: 'es2018',
    minify: 'terser',
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'LockOn',
      fileName: (format) => {
        if (format === 'es') return 'lockon.mjs';
        if (format === 'cjs') return 'lockon.cjs';
        return 'lockon.iife.js';
      },
      formats: ['es', 'cjs', 'iife'],
    },
    rollupOptions: {
      // 외부 의존성 없음. 다 번들.
      external: [],
      output: {
        // IIFE 빌드에서 전역 namespace 강제: window.LockOn 하나만.
        extend: true,
      },
    },
    terserOptions: {
      compress: {
        // sdk.md §에러 처리 — 프로덕션 빌드에서 console.* 제거.
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  plugins: [dts({ rollupTypes: true })],
});
