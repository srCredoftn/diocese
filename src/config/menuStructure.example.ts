/**
 * EXEMPLE D'UTILISATION - Structure du menu avec API Backend
 * 
 * Ce fichier montre comment charger la structure du menu depuis une API backend
 * au lieu d'utiliser des données codées en dur.
 * 
 * IMPORTANT : Ne pas utiliser ce fichier directement !
 * Il sert uniquement d'exemple pour la future intégration backend.
 */

import type { MenuItem } from './menuStructure';

/**
 * Fonction pour charger la structure du menu depuis l'API
 * 
 * @returns Promise<MenuItem[]>
 */
export async function loadMenuStructureFromAPI(): Promise<MenuItem[]> {
  try {
    const response = await fetch('/api/menu/structure', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // Ajouter l'authentification si nécessaire
      // credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.success || !data.data || !data.data.menuStructure) {
      throw new Error('Invalid API response format');
    }

    return data.data.menuStructure;
  } catch (error) {
    console.error('Failed to load menu structure from API:', error);
    
    // Fallback : retourner une structure par défaut en cas d'erreur
    return getDefaultMenuStructure();
  }
}

/**
 * Structure par défaut en cas d'erreur de l'API
 */
function getDefaultMenuStructure(): MenuItem[] {
  return [
    {
      label: "Accueil",
      href: "/",
      description: "Page d'accueil",
      categories: []
    }
  ];
}

/**
 * Fonction pour mettre à jour la structure du menu (Admin uniquement)
 * 
 * @param newStructure - Nouvelle structure du menu
 * @param authToken - Token d'authentification admin
 * @returns Promise<boolean>
 */
export async function updateMenuStructure(
  newStructure: MenuItem[],
  authToken: string
): Promise<boolean> {
  try {
    const response = await fetch('/api/menu/structure', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        menuStructure: newStructure
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error('Failed to update menu structure:', error);
    return false;
  }
}

/**
 * Fonction pour ajouter un nouvel item au menu (Admin uniquement)
 * 
 * @param item - Nouvel item à ajouter
 * @param authToken - Token d'authentification admin
 * @returns Promise<MenuItem | null>
 */
export async function addMenuItem(
  item: Omit<MenuItem, 'id'>,
  authToken: string
): Promise<MenuItem | null> {
  try {
    const response = await fetch('/api/menu/item', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify(item),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Failed to add menu item:', error);
    return null;
  }
}

/**
 * Fonction pour supprimer un item du menu (Admin uniquement)
 * 
 * @param itemId - ID de l'item à supprimer
 * @param authToken - Token d'authentification admin
 * @returns Promise<boolean>
 */
export async function deleteMenuItem(
  itemId: number,
  authToken: string
): Promise<boolean> {
  try {
    const response = await fetch(`/api/menu/item/${itemId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error('Failed to delete menu item:', error);
    return false;
  }
}

/**
 * Hook React pour charger le menu (avec cache)
 * 
 * Exemple d'utilisation dans un composant React :
 * 
 * ```typescript
 * import { useMenuStructure } from './config/menuStructure.example';
 * 
 * function MyComponent() {
 *   const { menuStructure, loading, error } = useMenuStructure();
 *   
 *   if (loading) return <div>Chargement...</div>;
 *   if (error) return <div>Erreur: {error}</div>;
 *   
 *   return <div>{menuStructure.map(item => ...)}</div>;
 * }
 * ```
 */
export function useMenuStructure() {
  // Cette fonction serait implémentée avec React hooks
  // Elle gérerait le cache, le loading, les erreurs, etc.
  
  // Exemple de structure de retour :
  return {
    menuStructure: [] as MenuItem[],
    loading: true,
    error: null as string | null,
    refresh: async () => {
      // Recharger les données depuis l'API
    }
  };
}

/**
 * EXEMPLE D'INTÉGRATION COMPLÈTE
 * 
 * Pour migrer vers l'API backend, suivre ces étapes :
 * 
 * 1. Créer l'API backend (voir /config/MENU_BACKEND_INTEGRATION.md)
 * 
 * 2. Modifier /config/menuStructure.ts :
 *    ```typescript
 *    import { loadMenuStructureFromAPI } from './menuStructure.example';
 *    
 *    // Charger depuis l'API au démarrage de l'app
 *    export let menuStructure: MenuItem[] = [];
 *    
 *    loadMenuStructureFromAPI().then(structure => {
 *      menuStructure = structure;
 *    });
 *    ```
 * 
 * 3. Ajouter un système de cache côté client (localStorage ou React Query)
 * 
 * 4. Implémenter l'invalidation du cache lors des mises à jour
 * 
 * 5. Tester sur tous les environnements (dev, staging, prod)
 */
