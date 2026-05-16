import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Lock-On 랜딩 — Islands Architecture.
// SSG 기본. 인터랙티브 라이브 데모(향후 sub-goal #10) 만 React island 로.
export default defineConfig({
  integrations: [react()],
  output: 'static',
  site: 'https://lock-on.kr',
  build: {
    inlineStylesheets: 'auto',
  },
});
