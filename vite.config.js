import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/https://github.com/MaungKo83/e-plantShopping/',
  plugins: [react()],
});