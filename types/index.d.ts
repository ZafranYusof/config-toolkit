declare module 'config-toolkit' {
  /** Validate that all required environment variables are set */
  export function validateEnv(required: string[]): void;
  
  /** Get environment variable value, throws if missing and no default */
  export function getEnv(key: string, defaultValue?: string): string;
  
  /** Get environment variable as integer */
  export function getEnvInt(key: string, defaultValue?: number): number;
  
  /** Get environment variable as boolean (true/1/yes = true) */
  export function getEnvBool(key: string, defaultValue?: boolean): boolean;
  
  /** Load JSON config file for specified environment */
  export function loadConfig<T = Record<string, unknown>>(environment: string): T;
}