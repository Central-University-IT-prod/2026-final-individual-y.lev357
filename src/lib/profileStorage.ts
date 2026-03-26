import type { PlayerCustomization } from "@/types/game";

const PROFILES_KEY = "quiz-show-profiles";
const PHOTOS_KEY = "quiz-show-custom-photos";

export interface PlayerProfile {
  id: string;
  name: string;
  customization: PlayerCustomization;
  customPhotoId?: string;
  createdAt: string;
  updatedAt: string;
}

interface CustomPhoto {
  id: string;
  dataUrl: string;
}

type ProfileStore = Record<string, PlayerProfile>;
type PhotoStore = Record<string, CustomPhoto>;

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Profile operations
function loadAllProfiles(): ProfileStore {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAllProfiles(store: ProfileStore) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(store));
  } catch (e) {
    console.error("Failed to save profiles:", e);
  }
}

export function getAllProfiles(): PlayerProfile[] {
  const store = loadAllProfiles();
  return Object.values(store).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function createProfile(
  name: string,
  customization: PlayerCustomization,
): PlayerProfile {
  const store = loadAllProfiles();
  const now = new Date().toISOString();

  const profile: PlayerProfile = {
    id: generateId(),
    name: name.trim(),
    customization,
    createdAt: now,
    updatedAt: now,
  };

  store[profile.id] = profile;
  saveAllProfiles(store);
  return profile;
}

export function deleteProfile(id: string): boolean {
  const store = loadAllProfiles();
  const profile = store[id];
  if (!profile) return false;

  // Clean up custom photo if exists
  if (profile.customPhotoId) {
    deleteCustomPhoto(profile.customPhotoId);
  }

  delete store[id];
  saveAllProfiles(store);
  return true;
}

// Custom photo operations
function loadAllPhotos(): PhotoStore {
  try {
    const raw = localStorage.getItem(PHOTOS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAllPhotos(store: PhotoStore) {
  try {
    localStorage.setItem(PHOTOS_KEY, JSON.stringify(store));
  } catch (e) {
    console.error("Failed to save photos:", e);
  }
}

export function saveCustomPhoto(dataUrl: string): string {
  const store = loadAllPhotos();
  const id = generateId();

  store[id] = { id, dataUrl };
  saveAllPhotos(store);
  return id;
}

export function getCustomPhoto(id: string): string | null {
  const store = loadAllPhotos();
  return store[id]?.dataUrl || null;
}

function deleteCustomPhoto(id: string): boolean {
  const store = loadAllPhotos();
  if (!store[id]) return false;

  delete store[id];
  saveAllPhotos(store);
  return true;
}

// Check if a name is already used by an existing profile
export function isProfileNameTaken(name: string, excludeId?: string): boolean {
  const profiles = getAllProfiles();
  const normalizedName = name.trim().toLowerCase();

  return profiles.some(
    (p) => p.id !== excludeId && p.name.toLowerCase() === normalizedName,
  );
}
