import { act, renderHook } from '@testing-library/react';
import { useSelection } from './useSelection';

it('tracks several items independently', () => {
  const { result } = renderHook(() => useSelection());

  act(() => result.current.toggle('Docker'));
  act(() => result.current.toggle('Git'));
  act(() => result.current.toggle('Docker'));

  expect(result.current.isSelected('Docker')).toBe(false);
  expect(result.current.isSelected('Git')).toBe(true);
  expect(result.current.isSelected('Jira')).toBe(false);
});
