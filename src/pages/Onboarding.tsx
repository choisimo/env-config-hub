import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { GitHubAPIClient, GitHubIntegrationService } from '@/services/githubAPI';
import { GitHubRepository, GitHubInstallation } from '@/types/github';
import { Loader2, Github, Check, ArrowRight, ArrowLeft } from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'connect',
    title: 'Connect GitHub',
    description: 'Link your GitHub account to get started'
  },
  {
    id: 'installations',
    title: 'App Installations',
    description: 'Manage GitHub App installations'
  },
  {
    id: 'repositories',
    title: 'Select Repositories',
    description: 'Choose repositories to manage'
  },
  {
    id: 'complete',
    title: 'All Set!',
    description: 'Your workspace is ready'
  }
];

const Onboarding = () => {
  const { signInWithGitHub, user, session } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [installations, setInstallations] = useState<GitHubInstallation[]>([]);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [selectedRepos, setSelectedRepos] = useState<GitHubRepository[]>([]);

  const currentStepData = ONBOARDING_STEPS[currentStep];
  const progress = ((currentStep + 1) / ONBOARDING_STEPS.length) * 100;

  useEffect(() => {
    if (user && session) {
      // Move to next step if user is already connected
      if (currentStep === 0) {
        setCurrentStep(1);
        loadInstallations();
      }
    }
  }, [user, session, currentStep]);

  const loadInstallations = async () => {
    if (!session?.provider_token) return;
    
    setLoading(true);
    try {
      const client = new GitHubAPIClient(session.provider_token);
      const { installations } = await client.getUserInstallations();
      setInstallations(installations);
    } catch (error) {
      console.error('Failed to load installations:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRepositories = async (installationId: number) => {
    if (!session?.provider_token) return;
    
    setLoading(true);
    try {
      const client = new GitHubAPIClient(session.provider_token);
      const { repositories } = await client.getInstallationRepositories(installationId);
      setRepositories(repositories);
      setCurrentStep(2);
    } catch (error) {
      console.error('Failed to load repositories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRepositoryToggle = (repo: GitHubRepository) => {
    setSelectedRepos(prev => {
      const exists = prev.find(r => r.id === repo.id);
      if (exists) {
        return prev.filter(r => r.id !== repo.id);
      } else {
        return [...prev, repo];
      }
    });
  };

  const completeOnboarding = async () => {
    if (!user || selectedRepos.length === 0) return;

    setLoading(true);
    try {
      // Create integrations for selected repositories
      for (const repo of selectedRepos) {
        await GitHubIntegrationService.connectRepository(user.id, {
          installationId: installations[0]?.id.toString() || '',
          repositoryName: repo.name,
          repositoryFullName: repo.full_name,
          repositoryUrl: repo.html_url,
          manifestPath: 'config-gitway.json',
        });
      }
      setCurrentStep(3);
    } catch (error) {
      console.error('Failed to complete onboarding:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <Github className="mx-auto h-16 w-16 text-primary" />
            <div>
              <h3 className="text-lg font-semibold mb-2">Connect Your GitHub Account</h3>
              <p className="text-muted-foreground mb-6">
                To manage your configuration files, we need access to your GitHub repositories.
              </p>
            </div>
            <Button onClick={signInWithGitHub} size="lg" className="w-full">
              <Github className="mr-2 h-4 w-4" />
              Connect with GitHub
            </Button>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">GitHub App Installations</h3>
              <p className="text-muted-foreground">
                Choose an installation to access its repositories.
              </p>
            </div>
            
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : installations.length > 0 ? (
              <div className="space-y-3">
                {installations.map((installation) => (
                  <Card 
                    key={installation.id} 
                    className="cursor-pointer hover:bg-accent/50 transition-colors"
                    onClick={() => loadRepositories(installation.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={installation.account.avatar_url} 
                            alt={installation.account.login}
                            className="h-10 w-10 rounded-full"
                          />
                          <div>
                            <div className="font-medium">{installation.account.login}</div>
                            <div className="text-sm text-muted-foreground">
                              {installation.repository_selection === 'all' ? 'All repositories' : 'Selected repositories'}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No GitHub App installations found.</p>
                <p className="text-sm mt-2">
                  Install our GitHub App to continue.
                </p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Select Repositories</h3>
                <p className="text-muted-foreground">
                  Choose repositories you want to manage with Config Gitway.
                </p>
              </div>
              <Badge variant="secondary">
                {selectedRepos.length} selected
              </Badge>
            </div>

            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {repositories.map((repo) => {
                  const isSelected = selectedRepos.find(r => r.id === repo.id);
                  return (
                    <Card 
                      key={repo.id}
                      className={`cursor-pointer transition-all ${
                        isSelected 
                          ? 'bg-primary/10 border-primary' 
                          : 'hover:bg-accent/50'
                      }`}
                      onClick={() => handleRepositoryToggle(repo)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                              isSelected 
                                ? 'bg-primary border-primary text-primary-foreground' 
                                : 'border-border'
                            }`}>
                              {isSelected && <Check className="h-3 w-3" />}
                            </div>
                            <div>
                              <div className="font-medium">{repo.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {repo.full_name}
                              </div>
                            </div>
                          </div>
                          <Badge variant={repo.private ? 'secondary' : 'outline'}>
                            {repo.private ? 'Private' : 'Public'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(1)}
                disabled={loading}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button 
                onClick={completeOnboarding}
                disabled={selectedRepos.length === 0 || loading}
              >
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  'Continue'
                )}
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Welcome to Config Gitway!</h3>
              <p className="text-muted-foreground mb-6">
                Your workspace is ready. You've connected {selectedRepos.length} repositories.
              </p>
            </div>
            <Button onClick={() => window.location.href = '/'} size="lg">
              Go to Dashboard
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center pb-2">
          <div className="mb-4">
            <Progress value={progress} className="w-full" />
          </div>
          <CardTitle className="text-2xl">
            {currentStepData.title}
          </CardTitle>
          <CardDescription>
            {currentStepData.description}
          </CardDescription>
          <div className="text-sm text-muted-foreground mt-2">
            Step {currentStep + 1} of {ONBOARDING_STEPS.length}
          </div>
        </CardHeader>
        <CardContent className="pt-2">
          {renderStepContent()}
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
