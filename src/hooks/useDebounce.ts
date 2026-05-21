import { useEffect, useRef } from 'react';

export function useDebounce<T>(callback: (value: T) => void, delay: number) {
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const debounce = (value: T) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => callback(value), delay);
  };

  return debounce;
}
