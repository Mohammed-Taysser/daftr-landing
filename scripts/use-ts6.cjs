// typescript-eslint does not support TypeScript 7 yet (peer range < 6.1). Lint runs with a TS 6
// copy in this process only; `tsc` and `next build` keep TypeScript 7. Remove this shim
// when typescript-eslint supports TS 7.1 (typescript-eslint issue 10940).
const Module = require('node:module');
const original = Module._resolveFilename;

Module._resolveFilename = function (request, parent, ...rest) {
  if (request === 'typescript') {
    return original.call(this, 'typescript-6', parent, ...rest);
  }
  return original.call(this, request, parent, ...rest);
};
