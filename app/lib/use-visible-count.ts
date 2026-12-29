import {useState, useSyncExternalStore} from 'react';
import {useLocation} from 'react-router';

const PAGE_SIZE = 12;
const noSubscription = () => () => {};

/**
 * "Load more" count that survives Back from a product page. It lives in the history entry
 * (React Router reads `usr` as location.state), so no navigation, loader or page view runs.
 */
export function useVisibleCount(total: number) {
  // A new filter or search is a new history entry, so it starts at the first page again.
  const {key, state} = useLocation();
  // The server cannot see history state; hydrate with the first page, then restore.
  const hydrated = useSyncExternalStore(noSubscription, () => true, () => false);
  const [loaded, setLoaded] = useState<{key: string; count: number} | null>(null);

  const saved = hydrated ? Number(state?.visibleCount) || PAGE_SIZE : PAGE_SIZE;
  const count = Math.min(loaded?.key === key ? loaded.count : saved, total);

  const loadMore = () => {
    const next = Math.min(count + PAGE_SIZE, total);
    setLoaded({key, count: next});
    const entry = window.history.state;
    window.history.replaceState({...entry, usr: {...entry?.usr, visibleCount: next}}, '');
  };
  return {visibleCount: count, hasMore: count < total, loadMore};
}
