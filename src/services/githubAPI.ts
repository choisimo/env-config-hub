import { supabase } from '@/services/supabase';
import { GitHubUser, GitHubRepository, GitHubInstallation } from '@/types/github';

export class GitHubAPIClient {
  private accessToken: string;
  
  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  private async makeRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`https://api.github.com${url}`, {
      ...options,
      headers: {
        'Authorization': `token ${this.accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Config-Gitway/1.0.0',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getCurrentUser(): Promise<GitHubUser> {
    return this.makeRequest<GitHubUser>('/user');
  }

  async getUserRepositories(page = 1, perPage = 30): Promise<GitHubRepository[]> {
    return this.makeRequest<GitHubRepository[]>(`/user/repos?page=${page}&per_page=${perPage}&sort=updated`);
  }

  async getOrganizationRepositories(org: string, page = 1, perPage = 30): Promise<GitHubRepository[]> {
    return this.makeRequest<GitHubRepository[]>(`/orgs/${org}/repos?page=${page}&per_page=${perPage}&sort=updated`);
  }

  async getUserInstallations(): Promise<{ installations: GitHubInstallation[] }> {
    return this.makeRequest<{ installations: GitHubInstallation[] }>('/user/installations');
  }

  async getInstallationRepositories(installationId: number): Promise<{ repositories: GitHubRepository[] }> {
    return this.makeRequest<{ repositories: GitHubRepository[] }>(`/user/installations/${installationId}/repositories`);
  }

  async getRepository(owner: string, repo: string): Promise<GitHubRepository> {
    return this.makeRequest<GitHubRepository>(`/repos/${owner}/${repo}`);
  }

  async getFileContent(owner: string, repo: string, path: string, ref = 'main'): Promise<{
    name: string;
    path: string;
    sha: string;
    size: number;
    content: string;
    encoding: string;
  }> {
    return this.makeRequest(`/repos/${owner}/${repo}/contents/${path}?ref=${ref}`);
  }

  async createOrUpdateFile(
    owner: string,
    repo: string,
    path: string,
    content: string,
    message: string,
    sha?: string
  ): Promise<{
    content: { sha: string };
    commit: { sha: string };
  }> {
    const body: any = {
      message,
      content: btoa(content), // base64 encode
    };

    if (sha) {
      body.sha = sha;
    }

    return this.makeRequest(`/repos/${owner}/${repo}/contents/${path}`, {
      method: 'PUT',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

export class GitHubIntegrationService {
  static async connectRepository(userId: string, repositoryData: {
    installationId: string;
    repositoryName: string;
    repositoryFullName: string;
    repositoryUrl: string;
    manifestPath: string;
  }) {
    const { data, error } = await supabase
      .from('github_integrations')
      .insert({
        user_id: userId,
        installation_id: repositoryData.installationId,
        repository_name: repositoryData.repositoryName,
        repository_full_name: repositoryData.repositoryFullName,
        repository_url: repositoryData.repositoryUrl,
        manifest_path: repositoryData.manifestPath,
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getUserIntegrations(userId: string) {
    const { data, error } = await supabase
      .from('github_integrations')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  static async disconnectRepository(integrationId: string) {
    const { error } = await supabase
      .from('github_integrations')
      .update({ is_active: false })
      .eq('id', integrationId);

    if (error) throw error;
  }
}