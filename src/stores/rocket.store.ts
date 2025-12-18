import { defineStore } from 'pinia';
import type { Rocket } from '../api/spacex';

export interface NewRocketPayload {
  name: string;
  description: string;
  country?: string;
  cost_per_launch?: number;
  first_flight?: string;
  imageUrl?: string;
}

interface RocketState {
  search: string;
  localRockets: Rocket[];
}

const STORAGE_KEY = 'rocket-explorer-local-rockets';

function loadPersistedRockets(): Rocket[] {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as Rocket[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function persistRockets(rockets: Rocket[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rockets));
}

export const useRocketStore = defineStore('rocket', {
  state: (): RocketState => ({
    search: '',
    localRockets: loadPersistedRockets(),
  }),
  actions: {
    setSearch(value: string) {
      this.search = value;
    },
    addLocalRocket(payload: NewRocketPayload) {
      const rocket: Rocket = {
        id: `local-${Date.now()}`,
        name: payload.name,
        description: payload.description,
        country: payload.country ?? 'Unknown',
        cost_per_launch: payload.cost_per_launch ?? 0,
        first_flight:
          payload.first_flight ?? new Date().toISOString().slice(0, 10),
        flickr_images: payload.imageUrl ? [payload.imageUrl] : [],
      };
      this.localRockets.unshift(rocket);
      persistRockets(this.localRockets);
    },
  },
});

