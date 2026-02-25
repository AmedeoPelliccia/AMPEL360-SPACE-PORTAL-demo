export interface ATARecord {
  ata: string;
  description: string;
  domain: string;
  aor: string;
  stks: string[];
  context: string[];
  note: string;
  motivation: string;
  interfacedAtas: string[];
  rbac: string;
  knots: string[];
  knotSlugs: string[];
  knotDirPaths: string[];
  knotSkeleton: string;
  // UI helpers
  scope: string;
  stakeholders: string[];
  pathways: PathwayStage[];
}

export interface TaskTemplate {
  id: string;
  title: string;
}

export interface KnotRegisterItem {
  id: string;
  label: string;
  category: 'Regulatory' | 'Technical' | 'Operational' | 'Data' | 'Supply Chain';
  owner: string;
  decisionCriteria: string;
  evidenceNeeded: string;
  targetGate: string;
  status: 'Open' | 'In Progress' | 'Closed';
  tasks?: TaskTemplate[];
}

export interface PathwayStage {
  name: string;
  activities: string;
  deliverables: string[];
}

export interface PortalFeature {
  id: string;
  title: string;
  priority: 'MUST' | 'SHOULD' | 'COULD' | 'WON\'T';
  description: string;
  owner: string;
  knotId: string;
  stkDependencies: string[];
  evidenceSalida: string;
  uiComponent: string;
  backendService: string;
  capabilities: string[];
  acceptance: string[];
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  LIST = 'LIST',
  KNOTS = 'KNOTS',
  GLOSSARY = 'GLOSSARY',
  FEATURES = 'FEATURES'
}

export const DOMAIN_COLORS: Record<string, string> = {
  'P-PROGRAM': '#3b82f6', // Blue
  'O-OPS/ORG': '#f97316', // Orange
  'T-TECHNOLOGY': '#10b981', // Emerald
  'I-INFRASTRUCTURES': '#a855f7', // Purple
  'N-NEURAL_NETWORKS': '#ec4899', // Pink
  'S-SIM_TEST': '#eab308', // Yellow
  'Not Assigned': '#64748b', // Slate
};

export const STK_COLORS: Record<string, string> = {
  'STK_CM': '#3b82f6',
  'STK_PMO': '#6366f1',
  'STK_SE': '#06b6d4',
  'STK_DAB': '#ec4899',
  'STK_DATA': '#ec4899', // Alias
  'STK_PHM': '#f59e0b',
  'STK_PH': '#f59e0b', // Alias
  'STK_SAF': '#ef4444',
  'STK_CERT': '#8b5cf6',
  'STK_TEST': '#eab308',
  'STK_OPS': '#10b981',
  'STK_MRO': '#14b8a6',
  'STK_AI': '#d946ef',
  'STK_CY': '#475569',
  'STK_SPACEPORT': '#0ea5e9',
  'STK_HFE': '#6366f1',
};