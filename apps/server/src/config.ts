export interface ServerConfig {
  host: string;
  port: number;
  serviceName: string;
}

function parsePort(value: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(value || '', 10);
  return Number.isInteger(parsed) && parsed > 0 && parsed < 65536
    ? parsed
    : fallback;
}

function trimString(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function readServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  return {
    host: trimString(env.ENJOYLIFE_HOST) || '127.0.0.1',
    port: parsePort(env.ENJOYLIFE_PORT, 8780),
    serviceName: trimString(env.ENJOYLIFE_SERVICE_NAME) || 'enjoylife-server',
  };
}
