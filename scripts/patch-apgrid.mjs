import { readFileSync, writeFileSync } from 'node:fs'

const src = 'node_modules/@avi-pathak/apgrid/dist/esm/apgrid.mjs'
const out = 'src/vendor/apgrid/apgrid.mjs'

let code = readFileSync(src, 'utf8')

// The published bundle contains a stub that throws on load instead of importing
// its (already-separately-shipped) stylesheet. Neutralize just that IIFE.
const stub = `Object(function(){const t=new Error("Cannot find module './styles/apgrid.scss'");throw t.code="MODULE_NOT_FOUND",t}())`
if (!code.includes(stub)) {
  console.error('PATCH FAILED: stub not found — apgrid bundle changed')
  process.exit(1)
}
code = code.replace(stub, 'void 0')
writeFileSync(out, code)
console.log('patched apgrid ESM ->', out)
