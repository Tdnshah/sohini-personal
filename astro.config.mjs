// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
 vite: {
   plugins: [tailwindcss()],
 },
 server: {
    allowedHosts: ['a1f10b961d8b.ngrok-free.app'], // Add your ngrok host here
  },
});
