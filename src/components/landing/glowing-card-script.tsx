
"use client";

import { useEffect } from 'react';

export function GlowingCardScript() {
  useEffect(() => {
    if (typeof window.CSS.registerProperty === 'function') {
      console.log('CSS.registerProperty supported 🎉');
    } else {
      console.log('CSS.registerProperty not supported ❌');
    }
  }, []);

  return null;
}
