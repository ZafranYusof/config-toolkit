# config-toolkit

> Zero-dependency configuration loader with environment validation for Node.js applications.

## Installation

```bash
npm install config-toolkit
```

## Usage

```javascript
const { loadConfig, validateEnv } = require('config-toolkit');

// Validate required env vars exist
validateEnv(['DATABASE_URL', 'API_KEY', 'PORT']);

// Load config based on NODE_ENV
const config = loadConfig(process.env.NODE_ENV || 'development');
```

## Features

- Zero dependencies
- Environment variable validation with clear error messages
- JSON-based config files per environment
- Supports development, staging, and production configs
- Throws descriptive errors for missing variables

## Config Structure

```
config/
  development.json
  staging.json
  production.json
```

## License

MIT