// Environment validator
function validateEnv(required) { const missing = required.filter(k => !process.env[k]); if (missing.length) throw new Error('Missing: ' + missing.join(', ')); }
module.exports = { validateEnv };