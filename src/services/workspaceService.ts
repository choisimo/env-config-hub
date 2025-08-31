import { supabase } from '@/services/supabase';
import { Workspace, WorkspaceMember, Role, Permission, UserPermissions } from '@/types/workspace';

export class WorkspaceService {
  static async getCurrentUserWorkspaces(): Promise<Workspace[]> {
    const { data, error } = await supabase
      .from('workspaces')
      .select(`
        *,
        workspace_members!inner(user_id, status)
      `)
      .eq('workspace_members.status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async getWorkspace(workspaceId: string): Promise<Workspace> {
    const { data, error } = await supabase
      .from('workspaces')
      .select('*')
      .eq('id', workspaceId)
      .single();

    if (error) throw error;
    return data;
  }

  static async createWorkspace(workspace: {
    name: string;
    slug: string;
    github_organization?: string;
  }): Promise<Workspace> {
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('workspaces')
      .insert({
        ...workspace,
        owner_id: user.user.id,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async updateWorkspace(workspaceId: string, updates: Partial<Workspace>): Promise<Workspace> {
    const { data, error } = await supabase
      .from('workspaces')
      .update(updates)
      .eq('id', workspaceId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async deleteWorkspace(workspaceId: string): Promise<void> {
    const { error } = await supabase
      .from('workspaces')
      .delete()
      .eq('id', workspaceId);

    if (error) throw error;
  }

  static async getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMember[]> {
    const { data, error } = await supabase
      .from('workspace_members')
      .select(`
        *,
        role:roles(*),
        user:profiles(user_id, display_name, github_username, github_avatar_url)
      `)
      .eq('workspace_id', workspaceId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async addWorkspaceMember(
    workspaceId: string, 
    userId: string, 
    roleId: string
  ): Promise<WorkspaceMember> {
    const { data: currentUser } = await supabase.auth.getUser();
    if (!currentUser.user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('workspace_members')
      .insert({
        workspace_id: workspaceId,
        user_id: userId,
        role_id: roleId,
        invited_by: currentUser.user.id,
        status: 'active',
      })
      .select(`
        *,
        role:roles(*),
        user:profiles(user_id, display_name, github_username, github_avatar_url)
      `)
      .single();

    if (error) throw error;
    return data;
  }

  static async updateWorkspaceMember(
    memberId: string,
    updates: { role_id?: string; status?: 'active' | 'suspended' }
  ): Promise<WorkspaceMember> {
    const { data, error } = await supabase
      .from('workspace_members')
      .update(updates)
      .eq('id', memberId)
      .select(`
        *,
        role:roles(*),
        user:profiles(user_id, display_name, github_username, github_avatar_url)
      `)
      .single();

    if (error) throw error;
    return data;
  }

  static async removeWorkspaceMember(memberId: string): Promise<void> {
    const { error } = await supabase
      .from('workspace_members')
      .delete()
      .eq('id', memberId);

    if (error) throw error;
  }

  static async getRoles(): Promise<Role[]> {
    const { data, error } = await supabase
      .from('roles')
      .select('*')
      .eq('is_system_role', true)
      .order('name');

    if (error) throw error;
    return data || [];
  }

  static async getUserPermissions(workspaceId: string): Promise<UserPermissions | null> {
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) return null;

    const { data, error } = await supabase
      .from('workspace_members')
      .select(`
        *,
        role:roles(*),
        workspace:workspaces(*)
      `)
      .eq('workspace_id', workspaceId)
      .eq('user_id', user.user.id)
      .eq('status', 'active')
      .single();

    if (error) return null;
    if (!data?.role) return null;

    const permissions = data.role.permissions as Permission[];
    const isOwner = data.workspace?.owner_id === user.user.id;

    return {
      workspace_id: workspaceId,
      role: data.role,
      permissions,
      isOwner,
      canManageWorkspace: isOwner || permissions.includes('workspace:admin'),
      canManageUsers: isOwner || permissions.includes('user:admin'),
      canManageProjects: isOwner || permissions.includes('project:admin'),
      canEditConfigurations: isOwner || 
        permissions.includes('config:admin') || 
        permissions.includes('config:write'),
    };
  }

  static hasPermission(userPermissions: UserPermissions | null, permission: Permission): boolean {
    if (!userPermissions) return false;
    return userPermissions.isOwner || userPermissions.permissions.includes(permission);
  }
}