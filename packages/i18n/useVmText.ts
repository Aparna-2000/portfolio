import { useTranslation } from 'react-i18next';

/** Every translation key of the cloud console demo is written here. */
export function useVmText() {
  const { t } = useTranslation('vms');
  const sizeName = (size: string) => t(`SIZES.${size.toUpperCase()}`);
  return {
    TITLE: t('TITLE'),
    NAME: t('NAME'),
    PROCESSOR: t('CPU'),
    SIZE: t('SIZE'),
    CREATE: t('CREATE'),
    EMPTY: t('EMPTY'),
    RETRY: t('RETRY'),
    LOAD_ERROR: t('LOAD_ERROR'),
    SAVE_ERROR: t('SAVE_ERROR'),

    column: (key: string) => t(key),
    status: (status: string) => t(status.toUpperCase()),
    validation: (error: string) => t(`VALIDATION.${error.toUpperCase()}`),
    sizeSpec: (size: string, spec: { vcpu: number; memory: number }) =>
      t('SIZE_SPEC', { label: sizeName(size), ...spec }),
    start: (name: string) => t('START', { name }),
    stop: (name: string) => t('STOP', { name }),
    remove: (name: string) => t('DELETE', { name }),
    banner: (kind: string, name: string) => t(`BANNER.${kind.toUpperCase()}`, { name }),
  };
}
