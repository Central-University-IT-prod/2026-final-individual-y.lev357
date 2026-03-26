const STORAGE_KEY = "quiz-show-wallets";

interface PlayerWallet {
  coins: number;
  owned: {
    avatars: string[];
    frames: string[];
    backgrounds: string[];
    accessories: string[];
  };
}

type WalletStore = Record<string, PlayerWallet>;

function defaultWallet(): PlayerWallet {
  return {
    coins: 0,
    owned: { avatars: [], frames: [], backgrounds: [], accessories: [] },
  };
}

function loadAll(): WalletStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAll(store: WalletStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getWallet(playerName: string): PlayerWallet {
  const store = loadAll();
  return store[playerName] || defaultWallet();
}

export function addCoins(playerName: string, amount: number): PlayerWallet {
  const store = loadAll();
  if (!store[playerName]) store[playerName] = defaultWallet();
  store[playerName].coins += amount;
  saveAll(store);
  return store[playerName];
}

export type ShopCategory = "avatars" | "frames" | "backgrounds" | "accessories";

export function purchaseItem(
  playerName: string,
  category: ShopCategory,
  itemId: string,
  cost: number,
): boolean {
  const store = loadAll();
  if (!store[playerName]) store[playerName] = defaultWallet();
  const w = store[playerName];
  if (w.coins < cost) return false;
  if (w.owned[category].includes(itemId)) return false;
  w.coins -= cost;
  w.owned[category].push(itemId);
  saveAll(store);
  return true;
}

export function ownsItem(
  playerName: string,
  category: ShopCategory,
  itemId: string,
): boolean {
  const w = getWallet(playerName);
  return w.owned[category].includes(itemId);
}

export function getAllPlayerNames(): string[] {
  return Object.keys(loadAll());
}
