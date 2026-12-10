import { useState } from 'react';

/** Remembers which items are switched on. */
export function useSelection() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return { isSelected: (id: string) => selected.has(id), toggle };
}
