// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";  //will help us resolve the path to our src directory

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
    // plugins: [react()],
  resolve: { //this is where we define our path aliases
    alias: {
      "@": path.resolve(__dirname, "./src"), //this means that whenever we import something using @, it will resolve to the src directory
    },
  },
});