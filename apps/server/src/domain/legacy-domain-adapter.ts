export interface LegacyDomainAdapterStatus {
  ready: boolean;
  source: 'legacy-domain' | 'stub';
  note: string;
}

export interface LegacyDomainAdapter {
  readonly name: 'legacy-domain-adapter';
  getStatus(): Promise<LegacyDomainAdapterStatus>;
  listSessions(): Promise<never[]>;
}

export function createLegacyDomainAdapter(): LegacyDomainAdapter {
  return {
    name: 'legacy-domain-adapter',
    async getStatus() {
      return {
        ready: false,
        source: 'stub',
        note: 'Legacy domain adapter is not wired yet. Bridge the existing Session/Run storage here during the migration.',
      };
    },
    async listSessions() {
      return [];
    },
  };
}
