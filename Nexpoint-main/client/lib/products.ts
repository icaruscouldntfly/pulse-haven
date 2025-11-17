export interface Product {
  id: string;
  name: string;
  category: string;
  strength: string;
  stock: number;
  multipleOf: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

const PRODUCTS_STORAGE_KEY = 'products';

const defaultProducts: Product[] = [
  // Euro Zyn Products
  { id: 'euro-0', name: 'Mini Cool Mint', category: 'Euro Zyn Flavours', strength: '3mg', stock: 200, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-1', name: 'Black Cherry', category: 'Euro Zyn Flavours', strength: '6mg', stock: 70, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-2', name: 'Mini Espressino', category: 'Euro Zyn Flavours', strength: '6mg', stock: 199, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-3', name: 'Lemon Spritz', category: 'Euro Zyn Flavours', strength: '6.5mg', stock: 65, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-4', name: 'Gentle Mint', category: 'Euro Zyn Flavours', strength: '6.5mg', stock: 350, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-5', name: 'Cucumber Lime', category: 'Euro Zyn Flavours', strength: '6.5mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-6', name: 'Citrus', category: 'Euro Zyn Flavours', strength: '9mg', stock: 40, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-7', name: 'Apple Mint', category: 'Euro Zyn Flavours', strength: '9mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-8', name: 'Spearmint', category: 'Euro Zyn Flavours', strength: '9mg', stock: 115, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-9', name: 'Cool Frost', category: 'Euro Zyn Flavours', strength: '9mg', stock: 240, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-10', name: 'Banana Milkshake', category: 'Euro Zyn Flavours', strength: '9mg', stock: 150, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-11', name: 'Exotic Mango', category: 'Euro Zyn Flavours', strength: '9mg', stock: 110, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-12', name: 'Black Cherry', category: 'Euro Zyn Flavours', strength: '9mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-13', name: 'Pineapple Coconut', category: 'Euro Zyn Flavours', strength: '9mg', stock: 180, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-14', name: 'Purple Chill', category: 'Euro Zyn Flavours', strength: '9mg', stock: 200, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-15', name: 'Honeydew', category: 'Euro Zyn Flavours', strength: '9mg', stock: 215, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-16', name: 'Fizzy Cola', category: 'Euro Zyn Flavours', strength: '9mg', stock: 110, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-17', name: 'Peach Bellini', category: 'Euro Zyn Flavours', strength: '9mg', stock: 55, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-18', name: 'Cherry Cola', category: 'Euro Zyn Flavours', strength: '9mg', stock: 210, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-19', name: 'Red Fruits', category: 'Euro Zyn Flavours', strength: '9mg', stock: 200, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-20', name: 'Icy Blue Razz', category: 'Euro Zyn Flavours', strength: '9mg', stock: 105, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-21', name: 'Straw Nana', category: 'Euro Zyn Flavours', strength: '9mg', stock: 195, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-22', name: 'Spearmint (New)', category: 'Euro Zyn Flavours', strength: '9mg', stock: 40, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-23', name: 'Citrus', category: 'Euro Zyn Flavours', strength: '11mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-24', name: 'Apple Mint', category: 'Euro Zyn Flavours', strength: '11mg', stock: 110, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-25', name: 'Deep Freeze', category: 'Euro Zyn Flavours', strength: '11mg', stock: 150, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-26', name: 'Sour Ruby', category: 'Euro Zyn Flavours', strength: '11mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-27', name: 'Cool Watermelon', category: 'Euro Zyn Flavours', strength: '11mg', stock: 150, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-28', name: 'Cool Mint', category: 'Euro Zyn Flavours', strength: '11mg', stock: 70, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-29', name: 'Cool Blueberry', category: 'Euro Zyn Flavours', strength: '11mg', stock: 60, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-30', name: 'Cool Tropical', category: 'Euro Zyn Flavours', strength: '11mg', stock: 125, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-31', name: 'Gummy Bear (New)', category: 'Euro Zyn Flavours', strength: '11mg', stock: 250, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-32', name: 'Pink Lemon', category: 'Euro Zyn Flavours', strength: '11mg', stock: 280, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-33', name: 'Citrus Mint', category: 'Euro Zyn Flavours', strength: '11mg', stock: 90, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-34', name: 'Skittles', category: 'Euro Zyn Flavours', strength: '11mg', stock: 220, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-35', name: 'Icy Blackcurrant', category: 'Euro Zyn Flavours', strength: '12.5mg', stock: 160, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-36', name: 'Icy Mint', category: 'Euro Zyn Flavours', strength: '12.5mg', stock: 70, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-37', name: 'Wintergreen', category: 'Euro Zyn Flavours', strength: '15mg', stock: 220, multipleOf: 5, status: 'In Stock' },
  { id: 'euro-38', name: 'Cool Mint', category: 'Euro Zyn Flavours', strength: '16.6mg', stock: 30, multipleOf: 5, status: 'In Stock' },

  // American Zyn Products
  { id: 'american-0', name: 'Cool Mint', category: 'American Zyn Flavours', strength: '3mg', stock: 150, multipleOf: 5, status: 'In Stock' },
  { id: 'american-1', name: 'Citrus', category: 'American Zyn Flavours', strength: '3mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-2', name: 'Coffee', category: 'American Zyn Flavours', strength: '3mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-3', name: 'Wintergreen', category: 'American Zyn Flavours', strength: '3mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-4', name: 'Spearmint', category: 'American Zyn Flavours', strength: '3mg', stock: 150, multipleOf: 5, status: 'In Stock' },
  { id: 'american-5', name: 'Cool Mint', category: 'American Zyn Flavours', strength: '6mg', stock: 140, multipleOf: 5, status: 'In Stock' },
  { id: 'american-6', name: 'Citrus', category: 'American Zyn Flavours', strength: '6mg', stock: 40, multipleOf: 5, status: 'In Stock' },
  { id: 'american-7', name: 'Coffee', category: 'American Zyn Flavours', strength: '6mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-8', name: 'Menthol', category: 'American Zyn Flavours', strength: '6mg', stock: 200, multipleOf: 5, status: 'In Stock' },
  { id: 'american-9', name: 'Wintergreen', category: 'American Zyn Flavours', strength: '6mg', stock: 75, multipleOf: 5, status: 'In Stock' },
  { id: 'american-10', name: 'Cinnamon', category: 'American Zyn Flavours', strength: '6mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-11', name: 'Peppermint', category: 'American Zyn Flavours', strength: '6mg', stock: 100, multipleOf: 5, status: 'In Stock' },
  { id: 'american-12', name: 'Redbull', category: 'American Zyn Flavours', strength: '6mg', stock: 30, multipleOf: 5, status: 'In Stock' },
  { id: 'american-13', name: 'White Monster', category: 'American Zyn Flavours', strength: '6mg', stock: 10, multipleOf: 5, status: 'Low Stock' },
  { id: 'american-14', name: 'Strawberry Monster', category: 'American Zyn Flavours', strength: '6mg', stock: 0, multipleOf: 5, status: 'Out of Stock' },

  // VELO Products
  { id: 'velo-0', name: 'Frosty Grapefruit', category: 'VELO Flavour', strength: '10mg', stock: 140, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-1', name: 'Lime Flame', category: 'VELO Flavour', strength: '10mg', stock: 120, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-2', name: 'Icy Berries', category: 'VELO Flavour', strength: '10mg', stock: 140, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-3', name: 'Peppermint Storm', category: 'VELO Flavour', strength: '10.9mg', stock: 170, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-4', name: 'Polar Mint', category: 'VELO Flavour', strength: '11mg', stock: 150, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-5', name: 'Freeze', category: 'VELO Flavour', strength: '11mg', stock: 180, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-6', name: 'Witty Spearmint', category: 'VELO Flavour', strength: '11mg', stock: 170, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-7', name: 'Breezy Mango', category: 'VELO Flavour', strength: '11mg', stock: 170, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-8', name: 'Cool Storm', category: 'VELO Flavour', strength: '11mg', stock: 160, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-9', name: 'Icy Cherry', category: 'VELO Flavour', strength: '12mg', stock: 150, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-10', name: 'Groovy Grape', category: 'VELO Flavour', strength: '12mg', stock: 140, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-11', name: 'Polar Mint', category: 'VELO Flavour', strength: '14mg', stock: 160, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-12', name: 'Ruby Berry', category: 'VELO Flavour', strength: '14mg', stock: 110, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-13', name: 'Orange Spark', category: 'VELO Flavour', strength: '14mg', stock: 99, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-14', name: 'Max Freeze', category: 'VELO Flavour', strength: '17mg', stock: 180, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-15', name: 'Mighty Peppermint', category: 'VELO Flavour', strength: '17mg', stock: 150, multipleOf: 10, status: 'In Stock' },
  { id: 'velo-16', name: 'X-Freeze', category: 'VELO Flavour', strength: '20mg', stock: 130, multipleOf: 10, status: 'In Stock' },

  // Whitefox Products
  { id: 'whitefox-0', name: 'Peppermint', category: 'Whitefox Flavour', strength: '12mg', stock: 159, multipleOf: 10, status: 'In Stock' },
  { id: 'whitefox-1', name: 'Double Mint', category: 'Whitefox Flavour', strength: '12mg', stock: 360, multipleOf: 10, status: 'In Stock' },
  { id: 'whitefox-2', name: 'Original', category: 'Whitefox Flavour', strength: '12mg', stock: 330, multipleOf: 10, status: 'In Stock' },
  { id: 'whitefox-3', name: 'Full Charge', category: 'Whitefox Flavour', strength: '16mg', stock: 350, multipleOf: 10, status: 'In Stock' },
  { id: 'whitefox-4', name: 'Black Mint', category: 'Whitefox Flavour', strength: '22.5mg', stock: 180, multipleOf: 10, status: 'In Stock' },
];

function getStatusForStock(stock: number): 'In Stock' | 'Low Stock' | 'Out of Stock' {
  if (stock === 0) return 'Out of Stock';
  if (stock < 20) return 'Low Stock';
  return 'In Stock';
}

export function getOrInitializeProducts(): Product[] {
  if (typeof window === 'undefined') return defaultProducts;
  
  const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(defaultProducts));
  return defaultProducts;
}

export function updateProductStock(productId: string, quantityReduction: number): void {
  if (typeof window === 'undefined') return;
  
  const products = getOrInitializeProducts();
  const productIndex = products.findIndex(p => p.id === productId);
  
  if (productIndex !== -1) {
    products[productIndex].stock = Math.max(0, products[productIndex].stock - quantityReduction);
    products[productIndex].status = getStatusForStock(products[productIndex].stock);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }
}

export function getProductById(productId: string): Product | undefined {
  const products = getOrInitializeProducts();
  return products.find(p => p.id === productId);
}
