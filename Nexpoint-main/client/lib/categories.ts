const CATEGORIES_STORAGE_KEY = 'categories';

const defaultCategories = [
  'Euro Zyn Flavours',
  'American Zyn Flavours',
  'VELO Flavour',
  'Whitefox Flavour'
];

export function getOrInitializeCategories(): string[] {
  if (typeof window === 'undefined') return defaultCategories;
  
  const stored = localStorage.getItem(CATEGORIES_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(defaultCategories));
  return defaultCategories;
}

export function addCategory(categoryName: string): void {
  if (typeof window === 'undefined') return;

  const categories = getOrInitializeCategories();
  if (!categories.includes(categoryName)) {
    categories.push(categoryName);
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  }
}

export function removeCategory(categoryName: string): void {
  if (typeof window === 'undefined') return;

  const categories = getOrInitializeCategories();
  const filteredCategories = categories.filter(cat => cat !== categoryName);
  localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(filteredCategories));
}
