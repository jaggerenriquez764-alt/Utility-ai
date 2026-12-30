import { useLocalStorage } from './useLocalStorage';
import { Tool } from '../types';
import { tools } from '../data/tools';

const MAX_RECENT = 10;

export function useRecentTools() {
  const [recentIds, setRecentIds] = useLocalStorage<string[]>('utility-ai-recent', []);

  const addRecentTool = (id: string) => {
    setRecentIds(prev => {
      const filtered = prev.filter(toolId => toolId !== id);
      return [id, ...filtered].slice(0, MAX_RECENT);
    });
  };

  const clearRecentTools = () => setRecentIds([]);

  const recentTools = recentIds
    .map(id => tools.find(t => t.id === id))
    .filter((t): t is Tool => t !== undefined);

  return { recentTools, addRecentTool, clearRecentTools };
}
