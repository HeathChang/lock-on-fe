// vite.config.ts
import { resolve } from "node:path";
import { defineConfig } from "file:///Users/null_ong2/Documents/heath/programming/projects/lock-on/lock-on-fe/node_modules/.pnpm/vite@5.4.21_@types+node@20.19.41/node_modules/vite/dist/node/index.js";
import dts from "file:///Users/null_ong2/Documents/heath/programming/projects/lock-on/lock-on-fe/node_modules/.pnpm/vite-plugin-dts@3.9.1_@types+node@20.19.41_rollup@4.60.3_typescript@5.9.3_vite@5.4.21_@types+node@20.19.41_/node_modules/vite-plugin-dts/dist/index.mjs";
var __vite_injected_original_dirname = "/Users/null_ong2/Documents/heath/programming/projects/lock-on/lock-on-fe/packages/sdk";
var vite_config_default = defineConfig({
  build: {
    target: "es2018",
    minify: "terser",
    sourcemap: true,
    lib: {
      entry: resolve(__vite_injected_original_dirname, "src/index.ts"),
      name: "LockOn",
      fileName: (format) => {
        if (format === "es") return "lockon.mjs";
        if (format === "cjs") return "lockon.cjs";
        return "lockon.iife.js";
      },
      formats: ["es", "cjs", "iife"]
    },
    rollupOptions: {
      // 외부 의존성 없음. 다 번들.
      external: [],
      output: {
        // IIFE 빌드에서 전역 namespace 강제: window.LockOn 하나만.
        extend: true
      }
    },
    terserOptions: {
      compress: {
        // sdk.md §에러 처리 — 프로덕션 빌드에서 console.* 제거.
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  plugins: [dts({ rollupTypes: true })]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvbnVsbF9vbmcyL0RvY3VtZW50cy9oZWF0aC9wcm9ncmFtbWluZy9wcm9qZWN0cy9sb2NrLW9uL2xvY2stb24tZmUvcGFja2FnZXMvc2RrXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvbnVsbF9vbmcyL0RvY3VtZW50cy9oZWF0aC9wcm9ncmFtbWluZy9wcm9qZWN0cy9sb2NrLW9uL2xvY2stb24tZmUvcGFja2FnZXMvc2RrL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy9udWxsX29uZzIvRG9jdW1lbnRzL2hlYXRoL3Byb2dyYW1taW5nL3Byb2plY3RzL2xvY2stb24vbG9jay1vbi1mZS9wYWNrYWdlcy9zZGsvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyByZXNvbHZlIH0gZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnO1xuaW1wb3J0IGR0cyBmcm9tICd2aXRlLXBsdWdpbi1kdHMnO1xuXG4vLyBMb2NrLU9uIFNESyBcdUI0QzBcdUM1QkMgXHVCRTRDXHVCNERDIFx1MjAxNCBzZGsubWQgXHUwMEE3XHVDNzU4XHVDODc0XHVDMTMxL1x1QkM4OFx1QjRFNCBcdUQwNkNcdUFFMzAuXG4vLyBFU00obnBtKSArIElJRkUoQ0ROKSBcdUIzRDlcdUMyREMgXHVDMEREXHVDMTMxLiBcdUM2NzhcdUJEODAgXHVDNzU4XHVDODc0XHVDMTMxIDAsIHRyZWUtc2hha2UgXHVENjVDXHVDMTMxLlxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgYnVpbGQ6IHtcbiAgICB0YXJnZXQ6ICdlczIwMTgnLFxuICAgIG1pbmlmeTogJ3RlcnNlcicsXG4gICAgc291cmNlbWFwOiB0cnVlLFxuICAgIGxpYjoge1xuICAgICAgZW50cnk6IHJlc29sdmUoX19kaXJuYW1lLCAnc3JjL2luZGV4LnRzJyksXG4gICAgICBuYW1lOiAnTG9ja09uJyxcbiAgICAgIGZpbGVOYW1lOiAoZm9ybWF0KSA9PiB7XG4gICAgICAgIGlmIChmb3JtYXQgPT09ICdlcycpIHJldHVybiAnbG9ja29uLm1qcyc7XG4gICAgICAgIGlmIChmb3JtYXQgPT09ICdjanMnKSByZXR1cm4gJ2xvY2tvbi5janMnO1xuICAgICAgICByZXR1cm4gJ2xvY2tvbi5paWZlLmpzJztcbiAgICAgIH0sXG4gICAgICBmb3JtYXRzOiBbJ2VzJywgJ2NqcycsICdpaWZlJ10sXG4gICAgfSxcbiAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICAvLyBcdUM2NzhcdUJEODAgXHVDNzU4XHVDODc0XHVDMTMxIFx1QzVDNlx1Qzc0Qy4gXHVCMkU0IFx1QkM4OFx1QjRFNC5cbiAgICAgIGV4dGVybmFsOiBbXSxcbiAgICAgIG91dHB1dDoge1xuICAgICAgICAvLyBJSUZFIFx1QkU0Q1x1QjREQ1x1QzVEMFx1QzExQyBcdUM4MDRcdUM1RUQgbmFtZXNwYWNlIFx1QUMxNVx1QzgxQzogd2luZG93LkxvY2tPbiBcdUQ1NThcdUIwOThcdUI5Q0MuXG4gICAgICAgIGV4dGVuZDogdHJ1ZSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICB0ZXJzZXJPcHRpb25zOiB7XG4gICAgICBjb21wcmVzczoge1xuICAgICAgICAvLyBzZGsubWQgXHUwMEE3XHVDNUQwXHVCN0VDIFx1Q0M5OFx1QjlBQyBcdTIwMTQgXHVENTA0XHVCODVDXHVCMzU1XHVDMTU4IFx1QkU0Q1x1QjREQ1x1QzVEMFx1QzExQyBjb25zb2xlLiogXHVDODFDXHVBQzcwLlxuICAgICAgICBkcm9wX2NvbnNvbGU6IHRydWUsXG4gICAgICAgIGRyb3BfZGVidWdnZXI6IHRydWUsXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG4gIHBsdWdpbnM6IFtkdHMoeyByb2xsdXBUeXBlczogdHJ1ZSB9KV0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBaWIsU0FBUyxlQUFlO0FBQ3pjLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sU0FBUztBQUZoQixJQUFNLG1DQUFtQztBQU16QyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixPQUFPO0FBQUEsSUFDTCxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxLQUFLO0FBQUEsTUFDSCxPQUFPLFFBQVEsa0NBQVcsY0FBYztBQUFBLE1BQ3hDLE1BQU07QUFBQSxNQUNOLFVBQVUsQ0FBQyxXQUFXO0FBQ3BCLFlBQUksV0FBVyxLQUFNLFFBQU87QUFDNUIsWUFBSSxXQUFXLE1BQU8sUUFBTztBQUM3QixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxDQUFDLE1BQU0sT0FBTyxNQUFNO0FBQUEsSUFDL0I7QUFBQSxJQUNBLGVBQWU7QUFBQTtBQUFBLE1BRWIsVUFBVSxDQUFDO0FBQUEsTUFDWCxRQUFRO0FBQUE7QUFBQSxRQUVOLFFBQVE7QUFBQSxNQUNWO0FBQUEsSUFDRjtBQUFBLElBQ0EsZUFBZTtBQUFBLE1BQ2IsVUFBVTtBQUFBO0FBQUEsUUFFUixjQUFjO0FBQUEsUUFDZCxlQUFlO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsU0FBUyxDQUFDLElBQUksRUFBRSxhQUFhLEtBQUssQ0FBQyxDQUFDO0FBQ3RDLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
