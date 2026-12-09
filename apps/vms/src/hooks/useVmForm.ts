import { type FormEvent, useState } from 'react';
import type { NewVm, VmSize } from '../types';
import { validateName } from '../validation';

export function useVmForm(existing: string[], onValid: (vm: NewVm, reset: () => void) => void) {
  const [name, setName] = useState('');
  const [size, setSize] = useState<VmSize>('small');
  const [submitted, setSubmitted] = useState(false);
  const error = submitted ? validateName(name, existing) : null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (validateName(name, existing)) return;
    onValid({ name, size }, () => {
      setName('');
      setSubmitted(false);
    });
  };

  return { name, setName, size, setSize, error, submit };
}
