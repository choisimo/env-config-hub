import { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { WorkspaceService } from '@/services/workspaceService';
import { Workspace, UserPermissions, Permission } from '@/types/workspace';

interface WorkspaceContextType {
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  userPermissions: UserPermissions | null;
  loading: boolean;
  setCurrentWorkspace: (workspace: Workspace) => void;
  refreshWorkspaces: () => Promise<void>;
  refreshPermissions: () => Promise<void>;
  hasPermission: (permission: Permission) => boolean;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [currentWorkspace, setCurrentWorkspaceState] = useState<Workspace | null>(null);
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshWorkspaces = async () => {
    if (!user) return;
    
    try {
      const workspaceList = await WorkspaceService.getCurrentUserWorkspaces();
      setWorkspaces(workspaceList);
      
      // Set current workspace if not already set
      if (!currentWorkspace && workspaceList.length > 0) {
        const defaultWorkspace = workspaceList[0];
        setCurrentWorkspaceState(defaultWorkspace);
        localStorage.setItem('currentWorkspace', JSON.stringify(defaultWorkspace));
      }
    } catch (error) {
      console.error('Failed to load workspaces:', error);
    }
  };

  const refreshPermissions = async () => {
    if (!currentWorkspace) return;
    
    try {
      const permissions = await WorkspaceService.getUserPermissions(currentWorkspace.id);
      setUserPermissions(permissions);
    } catch (error) {
      console.error('Failed to load permissions:', error);
    }
  };

  const setCurrentWorkspace = (workspace: Workspace) => {
    setCurrentWorkspaceState(workspace);
    localStorage.setItem('currentWorkspace', JSON.stringify(workspace));
    // Refresh permissions for the new workspace
    WorkspaceService.getUserPermissions(workspace.id).then(setUserPermissions);
  };

  const hasPermission = (permission: Permission): boolean => {
    return WorkspaceService.hasPermission(userPermissions, permission);
  };

  useEffect(() => {
    if (user) {
      // Try to restore current workspace from localStorage
      const savedWorkspace = localStorage.getItem('currentWorkspace');
      if (savedWorkspace) {
        try {
          const workspace = JSON.parse(savedWorkspace);
          setCurrentWorkspaceState(workspace);
        } catch (error) {
          console.error('Failed to parse saved workspace:', error);
        }
      }
      
      refreshWorkspaces().finally(() => setLoading(false));
    } else {
      setWorkspaces([]);
      setCurrentWorkspaceState(null);
      setUserPermissions(null);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (currentWorkspace) {
      refreshPermissions();
    }
  }, [currentWorkspace]);

  const value = {
    workspaces,
    currentWorkspace,
    userPermissions,
    loading,
    setCurrentWorkspace,
    refreshWorkspaces,
    refreshPermissions,
    hasPermission,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}