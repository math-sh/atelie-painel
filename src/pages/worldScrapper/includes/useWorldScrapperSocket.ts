import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import {
  isScrapperErrorPayload,
  isWorldScrapperData,
} from './types';
import type {
  ScrapperErrorPayload,
  SocketStatus,
  WorldScrapperData,
} from './types';

interface UseWorldScrapperSocketState {
  status: SocketStatus;
  data: WorldScrapperData | null;
  backendError: ScrapperErrorPayload | null;
  connectionError: string | null;
  lastDataTimestamp: string | null;
}

const SOCKET_URL = import.meta.env.VITE_API_SOCKET_URL ?? 'http://localhost:3000';

export const useWorldScrapperSocket = (): UseWorldScrapperSocketState => {
  const [status, setStatus] = useState<SocketStatus>('connecting');
  const [data, setData] = useState<WorldScrapperData | null>(null);
  const [backendError, setBackendError] = useState<ScrapperErrorPayload | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [lastDataTimestamp, setLastDataTimestamp] = useState<string | null>(null);

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      autoConnect: true,
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      setStatus('connected');
      setConnectionError(null);
    });

    socket.on('disconnect', () => {
      setStatus('disconnected');
    });

    socket.on('connect_error', (error: Error) => {
      setStatus('error');
      setConnectionError(error.message);
    });

    socket.on('dataChange', (payload: unknown) => {
      if (!isWorldScrapperData(payload)) {
        setStatus('error');
        setConnectionError('Payload dataChange invalido recebido do backend.');
        return;
      }

      setData(payload);
      setLastDataTimestamp(new Date().toISOString());
      setStatus('connected');
      setBackendError(null);
    });

    socket.on('scrapperError', (payload: unknown) => {
      if (!isScrapperErrorPayload(payload)) {
        setStatus('error');
        setConnectionError('Payload scrapperError invalido recebido do backend.');
        return;
      }

      setBackendError(payload);
      setStatus('error');
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return useMemo(() => {
    return {
      status,
      data,
      backendError,
      connectionError,
      lastDataTimestamp,
    };
  }, [backendError, connectionError, data, lastDataTimestamp, status]);
};
