export interface GitHubUser {
  id: number;
  login: string;
  name: string;
  email: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  clone_url: string;
  ssh_url: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}

export interface GitHubInstallation {
  id: number;
  account: {
    login: string;
    id: number;
    avatar_url: string;
  };
  repository_selection: 'all' | 'selected';
  permissions: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface GitHubIntegration {
  id: string;
  user_id: string;
  installation_id: string;
  repository_name: string;
  repository_full_name: string;
  repository_url: string;
  manifest_path: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FileConfig {
  projectId: string;
  path: string;
  environment: string;
  format: 'dotenv' | 'springboot-yaml' | 'docker-compose' | 'json' | 'yaml';
  description?: string;
}

export interface ManifestProject {
  id: string;
  name: string;
  description?: string;
}

export interface ManifestConfig {
  id: string;
  github_integration_id: string;
  projects: ManifestProject[];
  files: FileConfig[];
  version: string;
  created_at: string;
  updated_at: string;
}

export interface GitOperation {
  id: string;
  user_id: string;
  github_integration_id: string;
  operation_type: 'commit' | 'push' | 'pull_request';
  file_path: string;
  commit_sha?: string;
  commit_message?: string;
  status: 'pending' | 'success' | 'failed';
  error_message?: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  github_username?: string;
  github_avatar_url?: string;
  display_name?: string;
  created_at: string;
  updated_at: string;
}