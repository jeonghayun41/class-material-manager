import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  /** GitHub Pages 배포 주소(https://{사용자명}.github.io/class-material-manager/)에 맞춘 기본 경로 */
  base: '/class-material-manager/',
})
