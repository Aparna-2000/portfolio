import { useCallback, useState } from 'react';

export type BannerKind = 'created' | 'deleted';

export interface BannerMessage {
  kind: BannerKind;
  name: string;
}

export function useBanner() {
  const [banner, setBanner] = useState<BannerMessage | null>(null);
  const show = useCallback((kind: BannerKind, name: string) => setBanner({ kind, name }), []);
  const close = useCallback(() => setBanner(null), []);

  return { banner, show, close };
}
