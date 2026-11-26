export type EditorialRoute = 
  | 'cover'
  | 'teardown-recon'
  | 'teardown-sanchaya'
  | 'teardown-profiliio'
  | 'philosophy'
  | 'ledger'
  | 'dossier';

export interface TeardownMeta {
  id: EditorialRoute;
  number: string;
  title: string;
  headline: string;
  client: string;
  year: string;
  tags: string[];
  metricPrimary: string;
  metricLabel: string;
  summary: string;
  readTime: string;
}
