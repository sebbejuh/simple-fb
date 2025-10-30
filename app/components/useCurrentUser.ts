'use client';

import { useState, useEffect } from 'react';

interface User {
  id: number;
  email: string;
  name: string;
  image?: string;
}

export function useCurrentUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as User;
        setTimeout(() => {
          setUser(parsed);
          setLoading(false);
        }, 0);
      } catch {
        localStorage.removeItem('user');
        setTimeout(() => {
          setUser(null);
          setLoading(false);
        }, 0);
      }
    } else {
      setTimeout(() => {
        setUser(null);
        setLoading(false);
      }, 0);
    }
  }, []);
  return { user, loading };
}
