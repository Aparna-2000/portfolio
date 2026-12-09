export type NameError = 'format' | 'duplicate' | null;

const VM_NAME_PATTERN = /^[a-z][a-z0-9-]{2,29}$/;

export function validateName(name: string, existing: string[]): NameError {
  if (!VM_NAME_PATTERN.test(name)) return 'format';
  if (existing.includes(name)) return 'duplicate';
  return null;
}
