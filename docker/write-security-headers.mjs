import { writeFileSync } from 'node:fs'

import { securityHeaders } from '../src/lib/security-headers.ts'

const directives = securityHeaders.map(
  ([name, value]) => `add_header ${name} ${JSON.stringify(value)} always;`
)

writeFileSync('/tmp/security-headers.conf', `${directives.join('\n')}\n`)
