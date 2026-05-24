<div align="center">

# config-toolkit

[![CI](https://github.com/RaizenXxx/config-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/RaizenXxx/config-toolkit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/badge/npm-v1.0.3-blue)](https://www.npmjs.com/package/config-toolkit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](https://www.npmjs.com/package/config-toolkit)

Zero-dependency configuration management for Node.js. Load configs per environment, validate required variables, and access typed values safely.

[Installation](#installation) | [Usage](#usage) | [API](#api-reference) | [Recipes](#recipes)

</div>

---

## The Problem

```javascript
// This is fragile and repetitive
const port = parseInt(process.env.PORT) || 3000;
const debug = process.env.DEBUG === 'true';
if (!process.env.DATABASE_URL) throw new Error('Missing DATABASE_URL');
if (!process.env.API_KEY) throw new Error('Missing API_KEY');
```

## The Solution

```javascript
const { validateEnv, getEnvInt, getEnvBool } = require('config-toolkit');

// Validate all at once - fail fast with clear errors
validateEnv(['DATABASE_URL', 'API_KEY', 'JWT_SECRET']);

// Typed access with defaults
const port = getEnvInt('PORT', 3000);
const debug = getEnvBool('DEBUG', false);
```

## Installation

```bash
npm install config-toolkit
```

## Usage

### Environment Validation

```javascript
const { validateEnv } = require('config-toolkit');

// At app startup - validates all required vars exist
validateEnv(['DATABASE_URL', 'REDIS_URL', 'JWT_SECRET', 'API_KEY']);
// Throws: "Missing environment variables: REDIS_URL, JWT_SECRET"
```

### Typed Environment Access

```javascript
const { getEnv, getEnvInt, getEnvBool } = require('config-toolkit');

// String (throws if missing and no default)
const dbUrl = getEnv('DATABASE_URL');

// Integer with default
const port = getEnvInt('PORT', 3000);
const workers = getEnvInt('WORKER_COUNT', 4);

// Boolean (accepts: true/1/yes)
const debug = getEnvBool('DEBUG', false);
const verbose = getEnvBool('VERBOSE_LOGGING', false);
```

### File-based Config

```javascript
const { loadConfig } = require('config-toolkit');

// Loads config/<env>.json based on NODE_ENV
const config = loadConfig(process.env.NODE_ENV || 'development');

console.log(config.database.host); // 'localhost' in dev
```

## Project Structure

```
your-project/
  config/
    development.json    # Local dev settings
    staging.json        # Staging environment
    production.json     # Production (no secrets here!)
    test.json           # Test environment overrides
  src/
    index.js
```

## API Reference

### `validateEnv(requiredVars)`

Validates that all specified environment variables are set. Throws a descriptive error listing all missing variables.

| Parameter | Type | Description |
|-----------|------|-------------|
| `requiredVars` | `string[]` | Array of required env var names |

### `getEnv(key, [defaultValue])`

Returns the value of an environment variable. Throws if not set and no default provided.

### `getEnvInt(key, [defaultValue])`

Parses an environment variable as an integer. Throws if the value is not a valid integer.

### `getEnvBool(key, [defaultValue])`

Parses an environment variable as a boolean. Recognizes `true`, `1`, `yes` (case-insensitive) as truthy.

### `loadConfig(environment)`

Loads a JSON config file from the `config/` directory matching the environment name.

## Recipes

### Express.js App

```javascript
const { validateEnv, getEnvInt, getEnvBool } = require('config-toolkit');

// Validate before anything else
validateEnv(['DATABASE_URL', 'SESSION_SECRET']);

const app = require('express')();
const port = getEnvInt('PORT', 3000);
const trustProxy = getEnvBool('TRUST_PROXY', false);

if (trustProxy) app.set('trust proxy', 1);

app.listen(port, () => console.log('Server running on port ' + port));
```

### Docker Compose

```yaml
services:
  app:
    environment:
      - NODE_ENV=production
      - PORT=8080
      - DATABASE_URL=postgresql://db:5432/app
      - REDIS_URL=redis://cache:6379
      - DEBUG=false
```

## Comparison

| Feature | config-toolkit | dotenv | convict |
|---------|---------------|--------|---------|
| Zero deps | Yes | Yes | No (14) |
| Validation | Yes | No | Yes |
| Typed access | Yes | No | Yes |
| File configs | Yes | .env only | Yes |
| Bundle size | 1.2KB | 5.4KB | 89KB |

## License

[MIT](./LICENSE)