const { validateEnv, getEnv, getEnvInt, getEnvBool } = require('../src');

describe('validateEnv', () => {
  test('throws when required vars missing', () => {
    expect(() => validateEnv(['NONEXISTENT_VAR_XYZ'])).toThrow('Missing');
  });

  test('passes when all vars present', () => {
    process.env.TEST_VAR = 'hello';
    expect(() => validateEnv(['TEST_VAR'])).not.toThrow();
    delete process.env.TEST_VAR;
  });
});

describe('getEnv', () => {
  test('returns env value', () => {
    process.env.MY_VAR = 'test';
    expect(getEnv('MY_VAR')).toBe('test');
    delete process.env.MY_VAR;
  });

  test('returns default when not set', () => {
    expect(getEnv('MISSING_VAR', 'fallback')).toBe('fallback');
  });

  test('throws when no default and not set', () => {
    expect(() => getEnv('MISSING_VAR')).toThrow();
  });
});

describe('getEnvInt', () => {
  test('parses integer env var', () => {
    process.env.PORT = '3000';
    expect(getEnvInt('PORT')).toBe(3000);
    delete process.env.PORT;
  });
});

describe('getEnvBool', () => {
  test('parses boolean env var', () => {
    process.env.DEBUG = 'true';
    expect(getEnvBool('DEBUG')).toBe(true);
    delete process.env.DEBUG;
  });
});