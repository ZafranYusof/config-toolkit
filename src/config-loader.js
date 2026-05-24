// Config loader
const path = require('path');
function loadConfig(env) { return require(path.join(process.cwd(), 'config', env + '.json')); }
module.exports = { loadConfig };