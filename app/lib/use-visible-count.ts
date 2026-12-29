import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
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

  // A reload restores the scroll while the list is still short, and Safari then slides to the
  // footer as it grows. Repeat React Router's saved position once the full list is back.
  const reloaded = useRef(!hydrated);
  useEffect(() => {
    if (!hydrated || !reloaded.current || count <= PAGE_SIZE) return;
    try {
      const top = JSON.parse(sessionStorage.getItem('react-router-scroll-positions') || '{}')[key];
      if (typeof top !== 'number') return;
      const jump = () => window.scrollTo({top, behavior: 'instant'});
      jump();
      // Once more, because the smooth scroll that was already running still adds its last step.
      requestAnimationFrame(jump);
    } catch {
      // Storage can be blocked; the shopper then starts near the top of the list.
    }
  }, [hydrated]);

  const loadMore = () => {
    const next = Math.min(count + PAGE_SIZE, total);
    setLoaded({key, count: next});
    const entry = window.history.state;
    window.history.replaceState({...entry, usr: {...entry?.usr, visibleCount: next}}, '');
  };
  return {visibleCount: count, hasMore: count < total, loadMore};
}
