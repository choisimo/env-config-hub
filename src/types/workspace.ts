export interface Workspace {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  github_organization?: string;
  settings: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  is_system_role: boolean;
  created_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  role_id: string;
  invited_by?: string;
  status: 'pending' | 'active' | 'suspended';
  created_at: string;
  updated_at: string;
  // Joined data
  role?: Role;
  user?: {
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
  };
}

export type Permission = 
  | 'workspace:admin'
  | 'workspace:read'
  | 'project:admin'
  | 'project:write' 
  | 'project:read'
  | 'config:admin'
  | 'config:write'
  | 'config:read'
  | 'user:admin'
  | 'user:write'
  | 'user:read';

export interface UserPermissions {
  workspace_id: string;
  role: Role;
  permissions: Permission[];
  isOwner: boolean;
  canManageWorkspace: boolean;
  canManageUsers: boolean;
  canManageProjects: boolean;
  canEditConfigurations: boolean;
}