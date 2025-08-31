export interface EnvironmentVariable {
  id: string;
  key: string;
  value: string;
  isSecret: boolean;
  description?: string;
  lastModified: string;
  modifiedBy: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  environments: Environment[];
}

export interface Environment {
  id: string;
  name: string;
  displayName: string;
  variables: EnvironmentVariable[];
  lastSync?: string;
  status: 'synced' | 'pending' | 'error';
}

export type EnvironmentType = 'dev' | 'staging' | 'prod';