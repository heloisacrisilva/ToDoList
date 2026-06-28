import { useState, useCallback } from 'react';

type UseToggleReturnType = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

export function useToggle(initialState: boolean = false): UseToggleReturnType {
  const [isOpen, setIsOpen] = useState(initialState);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prevState => !prevState), []);

  return { isOpen, open, close, toggle };
}
