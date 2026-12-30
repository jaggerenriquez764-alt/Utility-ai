import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Moon, Sun, Monitor, Trash2, Info } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Settings() {
  const { theme, setTheme } = useTheme();
  
  const handleClearHistory = () => {
    localStorage.removeItem('utility-ai-recent');
    window.location.reload();
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your application preferences and appearance.</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize how Utility AI looks on your device.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                className="flex-1 h-20"
                onClick={() => setTheme('light')}
              >
                <div className="flex flex-col items-center gap-2">
                  <Sun className="w-5 h-5" />
                  <span>Light</span>
                </div>
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                className="flex-1 h-20"
                onClick={() => setTheme('dark')}
              >
                <div className="flex flex-col items-center gap-2">
                  <Moon className="w-5 h-5" />
                  <span>Dark</span>
                </div>
              </Button>
              <Button
                variant={theme === 'system' ? 'default' : 'outline'}
                className="flex-1 h-20"
                onClick={() => setTheme('system')}
              >
                <div className="flex flex-col items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  <span>System</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Manage local storage and history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Save recently used tools</p>
                <p className="text-muted-foreground">Automatically saves your history to this browser.</p>
              </div>
              <div className="text-primary font-medium bg-primary/10 px-2 py-1 rounded">Enabled</div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Save favorites</p>
                <p className="text-muted-foreground">Keep your favorite tools saved in this browser.</p>
              </div>
              <div className="text-primary font-medium bg-primary/10 px-2 py-1 rounded">Enabled</div>
            </div>
            
            <div className="pt-4 border-t border-border mt-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Clear Recent History</p>
                <p className="text-muted-foreground">Remove all recently used tools from memory.</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleClearHistory} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4 mr-2" /> Clear History
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Info className="w-5 h-5 text-primary" /> About Utility AI</CardTitle>
            <CardDescription>Platform information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="font-semibold text-foreground mb-1">Utility AI — Smart Tools. One Place.</p>
              <p className="text-muted-foreground">A professional collection of AI, PDF, file, image and generator tools. Built for speed, security, and ease of use.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-b pb-2">
              <span className="text-muted-foreground">Brand</span>
              <span className="font-medium">Utility AI</span>
            </div>
            <div className="grid grid-cols-2 gap-4 border-b pb-2 pt-2">
              <span className="text-muted-foreground">Version</span>
              <span className="font-medium">1.0.0 (Phase 4 Final)</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <span className="text-muted-foreground">Environment</span>
              <span className="font-medium">Production Ready (Netlify)</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
