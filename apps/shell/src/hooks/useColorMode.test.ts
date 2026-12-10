import { act, renderHook } from '@testing-library/react';
import { useColorMode } from './useColorMode';

beforeEach(() => localStorage.clear());

it('starts dark, switches to light and remembers the choice', () => {
  const first = renderHook(() => useColorMode());
  expect(first.result.current.mode).toBe('dark');

  act(() => first.result.current.toggleMode());
  expect(first.result.current.mode).toBe('light');

  expect(renderHook(() => useColorMode()).result.current.mode).toBe('light');
});

it('still works when the browser blocks storage', () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  const { result } = renderHook(() => useColorMode());

  act(() => result.current.toggleMode());

  expect(result.current.mode).toBe('light');
  jest.restoreAllMocks();
});

it('switches back to dark from a remembered light theme', () => {
  localStorage.setItem('color-mode', 'light');
  const { result } = renderHook(() => useColorMode());

  act(() => result.current.toggleMode());

  expect(result.current.mode).toBe('dark');
});
