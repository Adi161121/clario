import cloudflare from '@cloudflare/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: cloudflare.ignorePatterns,
  rules: {
    'react/button-has-type': 'off',
    'react/no-unescaped-entities': 'off',
    'typescript/array-type': 'off',
    'typescript/no-non-null-assertion': 'off',
    'unicorn/numeric-separators-style': 'off',
  },
})
