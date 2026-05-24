const { loadConfig } = require('./config-loader');
const { validateEnv } = require('./env-validator');

function getEnv(key, defaultValue) {
  const value = process.env[key];
  if (value === undefined && defaultValue === undefined) {
    throw new Error('Environment variable ' + key + ' is not set');
  }
  return value || defaultValue;
}

function getEnvInt(key, defaultValue) {
  const raw = getEnv(key, String(defaultValue));
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed)) throw new Error(key + ' must be an integer');
  return parsed;
}

function getEnvBool(key, defaultValue = false) {
  const raw = getEnv(key, String(defaultValue));
  return ['true', '1', 'yes'].includes(raw.toLowerCase());
}

module.exports = { loadConfig, validateEnv, getEnv, getEnvInt, getEnvBool };