import { defineConfig } from 'vite';

export default defineConfig({
  // Dùng './' để deploy lên Netlify / GitHub Pages đều hoạt động
  base: 'https://github.com/lcvtien2007-maker/UIT-tycoon',

  server: {
    port: 3000,
    open: false,
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Không split chunk — game nhỏ, gọn 1 file tốt hơn
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
});

// npm install
// npm run dev