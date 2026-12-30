import { useLocalStorage } from './useLocalStorage';
import { Tool } from '../types';
import { tools } from '../data/tools';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('utility-ai-favorites', []);

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev => 
      prev.includes(id) 
        ? prev.filter(toolId => toolId !== id)
        : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favoriteIds.includes(id);

  const favoriteTools = favoriteIds
    .map(id => tools.find(t => t.id === id))
    .filter((t): t is Tool => t !== undefined);

  return { favoriteTools, toggleFavorite, isFavorite };
}
