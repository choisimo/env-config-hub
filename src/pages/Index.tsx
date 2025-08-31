import { useState, useEffect } from 'react';
import { Header } from '@/components/config-hub/Header';
import { ProjectSelector } from '@/components/config-hub/ProjectSelector';
import { EnvironmentTabs } from '@/components/config-hub/EnvironmentTabs';
import { RepositorySelector } from '@/components/github/RepositorySelector';
import { GitHubSetup } from '@/components/github/GitHubSetup';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { GitHubService } from '@/services/githubService';
import { mockProjects } from '@/data/mockData';
import { Project } from '@/types/config';
import { GitHubIntegration } from '@/types/github';

const Index = () => {
  const { user, loading } = useAuth();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [integrations, setIntegrations] = useState<GitHubIntegration[]>([]);
  const [selectedIntegration, setSelectedIntegration] = useState<GitHubIntegration | null>(null);
  const [showSetup, setShowSetup] = useState(false);

  useEffect(() => {
    if (user) {
      loadIntegrations();
    }
  }, [user]);

  const loadIntegrations = async () => {
    if (!user) return;
    
    try {
      const data = await GitHubService.getIntegrations(user.id);
      setIntegrations(data || []);
    } catch (error) {
      console.error('Error loading integrations:', error);
    }
  };

  const handleVariableChange = (envId: string, variables: any[]) => {
    if (!selectedProject) return;

    const updatedProject = {
      ...selectedProject,
      environments: selectedProject.environments.map(env => 
        env.id === envId ? { ...env, variables } : env
      )
    };

    setSelectedProject(updatedProject);
    
    setProjects(prevProjects =>
      prevProjects.map(project =>
        project.id === selectedProject.id ? updatedProject : project
      )
    );
  };

  const handleIntegrationCreated = () => {
    setShowSetup(false);
    loadIntegrations();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto">
            <CardContent className="pt-6 text-center space-y-4">
              <h2 className="text-2xl font-bold">Welcome to Config Hub</h2>
              <p className="text-muted-foreground">
                Sign in with GitHub to start managing your configuration files
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (showSetup) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <GitHubSetup onIntegrationCreated={handleIntegrationCreated} />
        </main>
      </div>
    );
  }

  if (!selectedIntegration) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <RepositorySelector
            integrations={integrations}
            selectedIntegration={selectedIntegration}
            onIntegrationSelect={setSelectedIntegration}
            onCreateNew={() => setShowSetup(true)}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {selectedIntegration.repository_name}
              </h2>
              <p className="text-muted-foreground">
                {selectedIntegration.repository_full_name}
              </p>
            </div>
            <button
              onClick={() => setSelectedIntegration(null)}
              className="text-sm text-primary hover:underline"
            >
              Switch Repository
            </button>
          </div>

          <ProjectSelector
            projects={projects}
            selectedProject={selectedProject}
            onProjectChange={setSelectedProject}
          />

          {selectedProject ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {selectedProject.name}
                  </h3>
                  {selectedProject.description && (
                    <p className="text-muted-foreground">
                      {selectedProject.description}
                    </p>
                  )}
                </div>
              </div>

              <EnvironmentTabs
                environments={selectedProject.environments}
                onVariableChange={handleVariableChange}
              />
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Select a project to get started
              </h3>
              <p className="text-muted-foreground">
                Choose a project from the dropdown above to manage its environment variables.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;