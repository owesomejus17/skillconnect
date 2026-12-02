import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The proxy sends each API call to the right microservice,
// so the React code can just call "/api/..." without worrying about ports.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api/courses': 'http://localhost:8081',
      '/api/enrollments': 'http://localhost:8082',
      '/api/auth': 'http://localhost:8083'
    }
  }
})
