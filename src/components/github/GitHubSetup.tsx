import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Github, ExternalLink, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { GitHubService } from '@/services/githubService';
import { useToast } from '@/hooks/use-toast';

interface GitHubSetupProps {
  onIntegrationCreated: () => void;
}

export const GitHubSetup = ({ onIntegrationCreated }: GitHubSetupProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [repositoryUrl, setRepositoryUrl] = useState('');
  const [manifestPath, setManifestPath] = useState('.config-hub/manifest.json');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !repositoryUrl.trim()) return;

    setLoading(true);
    try {
      // Parse repository URL to extract owner and repo name
      const url = repositoryUrl.trim();
      const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      
      if (!match) {
        throw new Error('Invalid GitHub repository URL');
      }

      const [, owner, repo] = match;
      const repoName = repo.replace('.git', '');
      const fullName = `${owner}/${repoName}`;

      // Create integration
      await GitHubService.createIntegration({
        user_id: user.id,
        installation_id: 'temp-installation-id', // This would be replaced with actual GitHub App installation
        repository_name: repoName,
        repository_full_name: fullName,
        repository_url: `https://github.com/${fullName}`,
        manifest_path: manifestPath,
        is_active: true,
      });

      toast({
        title: "Repository Connected",
        description: `Successfully connected to ${fullName}`,
      });

      onIntegrationCreated();
    } catch (error) {
      console.error('Error creating integration:', error);
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Failed to connect repository",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Connect GitHub Repository</h2>
        <p className="text-muted-foreground">
          Set up GitHub integration to manage your configuration files
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            GitHub App Installation
          </CardTitle>
          <CardDescription>
            For production use, you'll need to install the Config-Hub GitHub App
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Setup Steps:</h4>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Install the Config-Hub GitHub App on your repository</li>
              <li>Grant necessary permissions (repository access, contents, metadata)</li>
              <li>Create or select a private repository for configuration files</li>
              <li>Set up the manifest file structure</li>
            </ol>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full gap-2"
            onClick={() => window.open('https://github.com/apps/config-hub', '_blank')}
          >
            <ExternalLink className="h-4 w-4" />
            Install GitHub App (Production)
          </Button>
        </CardContent>
      </Card>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>Repository Configuration</CardTitle>
          <CardDescription>
            For demo purposes, you can manually configure a repository
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="repository-url">Repository URL</Label>
              <Input
                id="repository-url"
                type="url"
                placeholder="https://github.com/username/repository"
                value={repositoryUrl}
                onChange={(e) => setRepositoryUrl(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="manifest-path">Manifest File Path</Label>
              <Input
                id="manifest-path"
                placeholder=".config-hub/manifest.json"
                value={manifestPath}
                onChange={(e) => setManifestPath(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                Path to the manifest file that defines your project structure
              </p>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Connecting...' : 'Connect Repository'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-semibold text-green-900 dark:text-green-100">
                Recommended Repository Structure
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300">
                Create a private repository with the following structure for best results:
              </p>
              <pre className="text-xs bg-green-100 dark:bg-green-900 p-3 rounded mt-2 overflow-x-auto">
{`.config-hub/
├── manifest.json
├── projects/
│   ├── user-service/
│   │   ├── application-dev.yml
│   │   └── application-prod.yml
│   └── payment-service/
│       ├── .env.development
│       └── .env.production`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};