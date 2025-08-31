import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { GitBranch, ExternalLink, Plus } from 'lucide-react';
import { GitHubIntegration } from '@/types/github';

interface RepositorySelectorProps {
  integrations: GitHubIntegration[];
  selectedIntegration: GitHubIntegration | null;
  onIntegrationSelect: (integration: GitHubIntegration) => void;
  onCreateNew: () => void;
}

export const RepositorySelector = ({
  integrations,
  selectedIntegration,
  onIntegrationSelect,
  onCreateNew,
}: RepositorySelectorProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIntegrations = integrations.filter(integration =>
    integration.repository_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    integration.repository_full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">GitHub Repositories</h2>
          <p className="text-muted-foreground">
            Select a repository to manage configuration files
          </p>
        </div>
        <Button onClick={onCreateNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Connect Repository
        </Button>
      </div>

      <div className="space-y-4">
        <Input
          placeholder="Search repositories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />

        {filteredIntegrations.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <GitBranch className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No repositories found</h3>
              <p className="text-muted-foreground text-center mb-4">
                {searchTerm 
                  ? "No repositories match your search criteria."
                  : "Connect your first GitHub repository to get started."
                }
              </p>
              {!searchTerm && (
                <Button onClick={onCreateNew} variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Connect Repository
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredIntegrations.map((integration) => (
              <Card
                key={integration.id}
                className={`cursor-pointer transition-colors hover:bg-accent ${
                  selectedIntegration?.id === integration.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => onIntegrationSelect(integration)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{integration.repository_name}</CardTitle>
                      <CardDescription className="text-sm">
                        {integration.repository_full_name}
                      </CardDescription>
                    </div>
                    <Badge variant={integration.is_active ? 'default' : 'secondary'}>
                      {integration.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      Manifest: {integration.manifest_path}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(integration.repository_url, '_blank');
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};