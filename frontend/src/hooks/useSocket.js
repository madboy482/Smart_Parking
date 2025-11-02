import { useEffect, useRef } from 'react';

export default function useSocket(setupCb) {
  const socketRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    let cleanup = null;

    (async () => {
      try {
        const { io } = await import('socket.io-client');
        const url = process.env.REACT_APP_BACKEND_URL || window.location.origin;
        const socket = io(url, { transports: ['websocket'], reconnectionAttempts: 5 });
        socketRef.current = socket;
        socket.on('connect', () => {
          if (!mounted) return;
          const res = setupCb?.(socket);
          if (typeof res === 'function') cleanup = res;
        });
        socket.on('connect_error', () => {});
      } catch (err) {
      }
    })();

    return () => {
      mounted = false;
      try { if (cleanup) cleanup(); } catch(e){}
      try { if (socketRef.current) socketRef.current.disconnect(); } catch(e){}
    };
  }, [setupCb]);
}
