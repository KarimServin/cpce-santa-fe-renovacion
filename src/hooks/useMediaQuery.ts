'use client';

import { useEffect, useState } from 'react';

/** Celulares: el diseño mobile de Figma (390 px) se aplica hasta 640 px de ancho. */
export const MOBILE_QUERY = '(max-width: 640px)';

/**
 * Indica si la consulta de medios se cumple. En el servidor (y en el primer render del
 * cliente) devuelve `false`, así que lo que dependa de esto debe verse bien en desktop sin JS.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);

  return matches;
}
