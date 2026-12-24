import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/**
 * Content Security Policy, written into the built index.html only: the dev
 * server needs inline scripts for hot reload, the production page does not.
 * The same policy, plus headers a meta tag cannot carry (frame-ancestors,
 * nosniff), is in public/_headers for hosts that read that file; the build
 * adds the leads backend to that file's connect-src too, or the header
 * policy would block every form.
 */
function csp(mode) {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  let leads = ''
  try {
    if (env.VITE_LEADS_ENDPOINT) {
      const url = new URL(env.VITE_LEADS_ENDPOINT)
      if (url.protocol === 'https:') leads = ' ' + url.origin
    }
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
    writeBundle(options) {
      if (!leads) return
      const file = resolve(options.dir || 'dist', '_headers')
      try {
        writeFileSync(file, readFileSync(file, 'utf8').replace("connect-src 'self'", `connect-src 'self'${leads}`))
      } catch {
        /* no _headers in this build */
      }
    },
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
      )
    },
  }
}

/**
 * The loader script (public/boot.js) keeps its plain name, so the built page
 * asks for it with a hash of its contents: a browser holding an old copy
 * fetches the new one the moment it changes.
 */
function bootVersion() {
  return {
    name: 'profile-boot-version',
    apply: 'build',
    transformIndexHtml(html) {
      const hash = createHash('sha256').update(readFileSync(resolve('public/boot.js'))).digest('hex').slice(0, 10)
      return html.replace('src="/boot.js"', `src="/boot.js?v=${hash}"`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), csp(mode), bootVersion()],
  build: { sourcemap: false },
}))
