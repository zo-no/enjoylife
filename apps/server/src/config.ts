import { readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export interface ServerConfig {
  host: string;
  port: number;
  serviceName: string;
  legacyOrigin: string;
  legacyToken: string;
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

function readLegacyTokenFromDefaultAuthFiles(): string {
  const candidates = [
    join(homedir(), '.config', 'melody-sync', 'auth.json'),
    join(homedir(), '.config', 'remotelab', 'auth.json'),
  ];

  for (const filePath of candidates) {
    if (!existsSync(filePath)) continue;
    try {
      const parsed = JSON.parse(readFileSync(filePath, 'utf8'));
      const token = trimString(parsed?.token);
      if (token) return token;
    } catch {
      continue;
    }
  }

  return '';
}

export function readServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  return {
    host: trimString(env.ENJOYLIFE_HOST) || '127.0.0.1',
    port: parsePort(env.ENJOYLIFE_PORT, 8780),
    serviceName: trimString(env.ENJOYLIFE_SERVICE_NAME) || 'enjoylife-server',
    legacyOrigin: trimString(env.ENJOYLIFE_LEGACY_API_ORIGIN) || 'http://127.0.0.1:7760',
    legacyToken: trimString(env.ENJOYLIFE_LEGACY_API_TOKEN) || readLegacyTokenFromDefaultAuthFiles(),
  };
}
