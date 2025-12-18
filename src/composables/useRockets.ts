import { computed } from 'vue';
import { useQuery } from '@tanstack/vue-query';
import { fetchRockets, type Rocket } from '../api/spacex';
import { useRocketStore } from '../stores/rocket.store';

export function useRockets() {
  const rocketStore = useRocketStore();

  const query = useQuery<Rocket[], Error>({
    queryKey: ['rockets'],
    queryFn: fetchRockets,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 2,
  });

  const allRockets = computed<Rocket[] | undefined>(() => {
    if (!query.data.value) return undefined;
    return [...rocketStore.localRockets, ...query.data.value];
  });

  const filteredRockets = computed<Rocket[] | undefined>(() => {
    const list = allRockets.value;
    if (!list) return undefined;

    const term = rocketStore.search.trim().toLowerCase();
    if (!term) return list;

    return list.filter((rocket) =>
      rocket.name.toLowerCase().includes(term),
    );
  });

  const findRocketById = (id: string): Rocket | undefined => {
    const base = allRockets.value;
    if (!base) return undefined;
    return base.find((rocket) => rocket.id === id);
  };

  return {
    ...query,
    allRockets,
    filteredRockets,
    findRocketById,
  };
}

