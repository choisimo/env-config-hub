import { Settings } from 'lucide-react';
import { AuthButton } from '@/components/auth/AuthButton';

export const Header = () => {
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Settings className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Config Hub</h1>
            <p className="text-sm text-muted-foreground">
              Environment Variable Management
            </p>
          </div>
        </div>
        <AuthButton />
      </div>
    </header>
  );
};