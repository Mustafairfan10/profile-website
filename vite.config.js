import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/**
 * Content Security Policy, written into the built index.html only: the dev
 * server needs inline scripts for hot reload, the production page does not.
 * The same policy, plus headers a meta tag cannot carry (frame-ancestors,
 * nosniff), is in public/_headers for hosts that read that file.
 */
function csp(mode) {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  let leads = ''
  try {
    if (env.VITE_LEADS_ENDPOINT) leads = ' ' + new URL(env.VITE_LEADS_ENDPOINT).origin
  } catch {
    /* not a URL: leave connect-src at 'self' */
  }
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    `connect-src 'self'${leads}`,
    'frame-src https://www.google.com https://maps.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ')
  return {
    name: 'profile-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), csp(mode)],
  build: { sourcemap: false },
}))
