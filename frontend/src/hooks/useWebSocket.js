import { useState, useEffect, useRef } from 'react';

const useWebSocket = (userId) => {
  const [socket, setSocket] = useState(null);
  const [lastMessage, setLastMessage] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (userId) {
      const wsUrl = `${process.env.REACT_APP_WEBSOCKET_URL || 'ws://localhost:8001'}/ws/${userId}`;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setSocket(ws);
        socketRef.current = ws;
      };

      ws.onmessage = (event) => {
        const message = JSON.parse(event.data);
        setLastMessage(message);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setSocket(null);
        socketRef.current = null;
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        ws.close();
      };

      return () => {
        if (ws.readyState === 1) { // <-- This is important
            ws.close();
        }
      };
    }
  }, [userId]);

  const sendMessage = (message) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(message));
    }
  };

  return { socket, lastMessage, sendMessage };
};

export default useWebSocket;