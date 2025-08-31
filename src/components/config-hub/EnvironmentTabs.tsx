import { Environment } from '@/types/config';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertCircle, CheckCircle, Clock3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VariableTable } from './VariableTable';

interface EnvironmentTabsProps {
  environments: Environment[];
  onVariableChange: (envId: string, variables: any[]) => void;
}

export const EnvironmentTabs = ({ environments, onVariableChange }: EnvironmentTabsProps) => {
  const getStatusIcon = (status: Environment['status']) => {
    switch (status) {
      case 'synced':
        return <CheckCircle className="h-3 w-3 text-success" />;
      case 'pending':
        return <Clock3 className="h-3 w-3 text-warning" />;
      case 'error':
        return <AlertCircle className="h-3 w-3 text-destructive" />;
      default:
        return <Clock className="h-3 w-3 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: Environment['status']) => {
    switch (status) {
      case 'synced':
        return <Badge variant="success" className="text-xs">Synced</Badge>;
      case 'pending':
        return <Badge variant="warning" className="text-xs">Pending</Badge>;
      case 'error':
        return <Badge variant="destructive" className="text-xs">Error</Badge>;
      default:
        return <Badge variant="secondary" className="text-xs">Unknown</Badge>;
    }
  };

  return (
    <Tabs defaultValue={environments[0]?.id} className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-secondary/50">
        {environments.map((env) => (
          <TabsTrigger
            key={env.id}
            value={env.id}
            className="flex items-center space-x-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {getStatusIcon(env.status)}
            <span>{env.displayName}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {environments.map((env) => (
        <TabsContent key={env.id} value={env.id} className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                {env.displayName} Environment
              </h3>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  {getStatusIcon(env.status)}
                  <span>Status: </span>
                  {getStatusBadge(env.status)}
                </div>
                {env.lastSync && (
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Last sync: {new Date(env.lastSync).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <VariableTable
            variables={env.variables}
            environmentId={env.id}
            onVariableChange={(variables) => onVariableChange(env.id, variables)}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
};