import { reactive } from 'vue';

const STORAGE_KEY = 'tree_expansion';

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed || typeof parsed !== 'object') return [];
    return Object.entries(parsed).filter(([, value]) => typeof value === 'boolean');
  } catch {
    return [];
  }
}

// État stocké hors des composants afin de survivre à un rechargement du renderer
// (mise en veille de l'ordinateur, rechargement de la page, HMR, etc.).
const expansionState = reactive(new Map(loadState()));

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(expansionState)));
}

export function isTreeExpanded(path, defaultOpen = false) {
  return expansionState.has(path) ? expansionState.get(path) : defaultOpen;
}

export function setTreeExpanded(path, open) {
  expansionState.set(path, open);
  persist();
}

export function resetTreeExpansion() {
  expansionState.clear();
  localStorage.removeItem(STORAGE_KEY);
}
