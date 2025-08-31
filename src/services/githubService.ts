import { supabase } from '@/integrations/supabase/client';
import { GitHubIntegration, ManifestConfig, FileConfig, ManifestProject } from '@/types/github';

export class GitHubService {
  static async createIntegration(integration: Omit<GitHubIntegration, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('github_integrations')
      .insert(integration)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getIntegrations(userId: string) {
    const { data, error } = await supabase
      .from('github_integrations')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true);

    if (error) throw error;
    return data;
  }

  static async getIntegration(id: string) {
    const { data, error } = await supabase
      .from('github_integrations')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async updateIntegration(id: string, updates: Partial<GitHubIntegration>) {
    const { data, error } = await supabase
      .from('github_integrations')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async deleteIntegration(id: string) {
    const { error } = await supabase
      .from('github_integrations')
      .update({ is_active: false })
      .eq('id', id);

    if (error) throw error;
  }

  static async createManifestConfig(config: Omit<ManifestConfig, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('manifest_configs')
      .insert({
        github_integration_id: config.github_integration_id,
        projects: config.projects as any,
        files: config.files as any,
        version: config.version
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getManifestConfig(githubIntegrationId: string) {
    const { data, error } = await supabase
      .from('manifest_configs')
      .select('*')
      .eq('github_integration_id', githubIntegrationId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  }

  static async updateManifestConfig(
    githubIntegrationId: string, 
    projects: ManifestProject[], 
    files: FileConfig[]
  ) {
    const { data, error } = await supabase
      .from('manifest_configs')
      .upsert({
        github_integration_id: githubIntegrationId,
        projects: projects as any,
        files: files as any,
        version: '1.0.0'
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async trackGitOperation(operation: {
    user_id: string;
    github_integration_id: string;
    operation_type: 'commit' | 'push' | 'pull_request';
    file_path: string;
    commit_message?: string;
  }) {
    const { data, error } = await supabase
      .from('git_operations')
      .insert(operation)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async updateGitOperationStatus(
    id: string, 
    status: 'success' | 'failed', 
    commitSha?: string, 
    errorMessage?: string
  ) {
    const { data, error } = await supabase
      .from('git_operations')
      .update({
        status,
        commit_sha: commitSha,
        error_message: errorMessage
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getGitOperations(githubIntegrationId: string) {
    const { data, error } = await supabase
      .from('git_operations')
      .select('*')
      .eq('github_integration_id', githubIntegrationId)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) throw error;
    return data;
  }
}