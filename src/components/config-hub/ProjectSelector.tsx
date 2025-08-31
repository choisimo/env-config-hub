import { Project } from '@/types/config';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Folder } from 'lucide-react';

interface ProjectSelectorProps {
  projects: Project[];
  selectedProject: Project | null;
  onProjectChange: (project: Project) => void;
}

export const ProjectSelector = ({
  projects,
  selectedProject,
  onProjectChange,
}: ProjectSelectorProps) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">Select Project</label>
      <Select
        value={selectedProject?.id || ''}
        onValueChange={(value) => {
          const project = projects.find((p) => p.id === value);
          if (project) onProjectChange(project);
        }}
      >
        <SelectTrigger className="w-full bg-card border-border">
          <SelectValue placeholder="Choose a project to manage" />
        </SelectTrigger>
        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              <div className="flex items-center space-x-3 w-full">
                <Folder className="h-4 w-4 text-primary" />
                <div className="flex-1">
                  <div className="font-medium">{project.name}</div>
                  {project.description && (
                    <div className="text-xs text-muted-foreground">
                      {project.description}
                    </div>
                  )}
                </div>
                <Badge variant="secondary" className="text-xs">
                  {project.environments.length} envs
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};