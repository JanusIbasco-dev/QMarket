'use client';

import { useEffect, useState, useCallback } from 'react';
import { PriceUpdate } from '@/lib/types';
import { wsManager } from '@/lib/websocket-manager';

export function useWebSocket() {
  const [connected, setConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<PriceUpdate | null>(null);

  useEffect(() => {
    const unsubStatus = wsManager.onStatus((isConnected) => {
      setConnected(isConnected);
    });

    const unsubMessage = wsManager.onMessage((data) => {
      setLastUpdate(data);
    });

    wsManager.connect();

    return () => {
      unsubStatus();
      unsubMessage();
    };
  }, []);

  const subscribe = useCallback((handler: (data: PriceUpdate) => void) => {
    return wsManager.onMessage(handler);
  }, []);

  return { connected, lastUpdate, subscribe };
}

export default useWebSocket;
