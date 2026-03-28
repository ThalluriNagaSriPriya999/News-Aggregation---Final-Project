import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // Fix react deduplication
      { find: 'react', replacement: path.resolve(__dirname, 'node_modules/react') },
      { find: 'react-dom', replacement: path.resolve(__dirname, 'node_modules/react-dom') },
      // Fix @mui/icons-material ESM resolution — force CJS files which exist
      {
        find: /^@mui\/icons-material$/,
        replacement: path.resolve(__dirname, 'node_modules/@mui/icons-material/index.js'),
      },
      {
        find: /^@mui\/icons-material\/(.*)/,
        replacement: path.resolve(__dirname, 'node_modules/@mui/icons-material/$1.js'),
      },
    ],
  },
})
