import { useState } from 'react';
import { EnvironmentVariable } from '@/types/config';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Key,
  Clock,
  User,
} from 'lucide-react';

interface VariableTableProps {
  variables: EnvironmentVariable[];
  environmentId: string;
  onVariableChange: (variables: EnvironmentVariable[]) => void;
}

export const VariableTable = ({ variables, environmentId, onVariableChange }: VariableTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSecrets, setShowSecrets] = useState(false);
  const [editingVariable, setEditingVariable] = useState<EnvironmentVariable | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredVariables = variables.filter((variable) =>
    variable.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variable.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveVariable = (variable: EnvironmentVariable) => {
    const updatedVariables = editingVariable?.id
      ? variables.map((v) => (v.id === editingVariable.id ? variable : v))
      : [...variables, { ...variable, id: Date.now().toString(), lastModified: new Date().toISOString(), modifiedBy: 'john.doe@company.com' }];
    
    onVariableChange(updatedVariables);
    setEditingVariable(null);
    setIsDialogOpen(false);
  };

  const handleDeleteVariable = (id: string) => {
    onVariableChange(variables.filter((v) => v.id !== id));
  };

  const formatValue = (value: string, isSecret: boolean) => {
    if (isSecret && !showSecrets) {
      return '••••••••••••';
    }
    return value;
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search variables..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-80 bg-card border-border"
            />
          </div>
          <div className="flex items-center space-x-2">
            <EyeOff className="h-4 w-4 text-muted-foreground" />
            <Switch
              checked={showSecrets}
              onCheckedChange={setShowSecrets}
              className="data-[state=checked]:bg-primary"
            />
            <Eye className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Show secrets</span>
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-gradient-primary text-white shadow-elevated hover:shadow-lg transition-all"
              onClick={() => setEditingVariable(null)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Variable
            </Button>
          </DialogTrigger>
          <VariableDialog
            variable={editingVariable}
            onSave={handleSaveVariable}
            onCancel={() => {
              setEditingVariable(null);
              setIsDialogOpen(false);
            }}
          />
        </Dialog>
      </div>

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead className="w-[200px] font-semibold">Key</TableHead>
              <TableHead className="font-semibold">Value</TableHead>
              <TableHead className="w-[300px] font-semibold">Description</TableHead>
              <TableHead className="w-[100px] font-semibold">Type</TableHead>
              <TableHead className="w-[180px] font-semibold">Last Modified</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVariables.map((variable) => (
              <TableRow key={variable.id} className="hover:bg-secondary/30">
                <TableCell className="font-mono font-medium">
                  <div className="flex items-center space-x-2">
                    <Key className="h-4 w-4 text-primary" />
                    <span>{variable.key}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono max-w-[300px]">
                  <div className="truncate">
                    {formatValue(variable.value, variable.isSecret)}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {variable.description || '-'}
                </TableCell>
                <TableCell>
                  <Badge variant={variable.isSecret ? 'destructive' : 'secondary'} className="text-xs">
                    {variable.isSecret ? 'Secret' : 'Public'}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(variable.lastModified).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span className="text-xs">{variable.modifiedBy.split('@')[0]}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setEditingVariable(variable);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteVariable(variable.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredVariables.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            {searchTerm ? (
              <div>
                <Search className="mx-auto h-8 w-8 mb-2" />
                <p>No variables found matching "{searchTerm}"</p>
              </div>
            ) : (
              <div>
                <Key className="mx-auto h-8 w-8 mb-2" />
                <p>No environment variables configured</p>
                <p className="text-sm mt-1">Add your first variable to get started</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface VariableDialogProps {
  variable: EnvironmentVariable | null;
  onSave: (variable: EnvironmentVariable) => void;
  onCancel: () => void;
}

const VariableDialog = ({ variable, onSave, onCancel }: VariableDialogProps) => {
  const [formData, setFormData] = useState({
    key: variable?.key || '',
    value: variable?.value || '',
    description: variable?.description || '',
    isSecret: variable?.isSecret || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: variable?.id || '',
      ...formData,
      lastModified: new Date().toISOString(),
      modifiedBy: 'john.doe@company.com',
    });
  };

  return (
    <DialogContent className="sm:max-w-[500px] bg-card border-border">
      <DialogHeader>
        <DialogTitle>{variable ? 'Edit Variable' : 'Add New Variable'}</DialogTitle>
        <DialogDescription>
          {variable 
            ? 'Update the environment variable configuration.' 
            : 'Add a new environment variable to this environment.'}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="key">Key</Label>
          <Input
            id="key"
            value={formData.key}
            onChange={(e) => setFormData({ ...formData, key: e.target.value })}
            placeholder="e.g., DB_HOST"
            className="bg-background border-border font-mono"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="value">Value</Label>
          <Input
            id="value"
            value={formData.value}
            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
            placeholder="Enter the variable value"
            className="bg-background border-border font-mono"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description (optional)</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe what this variable is used for"
            className="bg-background border-border resize-none"
            rows={3}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="isSecret"
            checked={formData.isSecret}
            onCheckedChange={(checked) => setFormData({ ...formData, isSecret: checked })}
            className="data-[state=checked]:bg-destructive"
          />
          <Label htmlFor="isSecret" className="text-sm font-medium">
            Mark as secret
          </Label>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-gradient-primary text-white">
            {variable ? 'Update' : 'Create'} Variable
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};