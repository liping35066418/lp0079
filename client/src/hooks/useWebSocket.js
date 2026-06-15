import { useState, useEffect, useCallback, useRef } from 'react';

export function useWebSocket(url) {
  const [posterState, setPosterState] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);

  const connect = useCallback(() => {
    try {
      setConnectionStatus('connecting');
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setConnectionStatus('connected');
        reconnectAttemptsRef.current = 0;
        console.log('[WS] 连接已建立');
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          handleMessage(message);
        } catch (e) {
          console.error('[WS] 消息解析失败:', e);
        }
      };

      ws.onclose = () => {
        setConnectionStatus('disconnected');
        console.log('[WS] 连接已关闭');
        scheduleReconnect();
      };

      ws.onerror = (error) => {
        console.error('[WS] 连接错误:', error);
        setConnectionStatus('error');
      };
    } catch (e) {
      console.error('[WS] 创建连接失败:', e);
      scheduleReconnect();
    }
  }, [url]);

  const scheduleReconnect = useCallback(() => {
    reconnectAttemptsRef.current++;
    const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current - 1), 10000);
    console.log(`[WS] ${delay}ms 后尝试重连 (第 ${reconnectAttemptsRef.current} 次)`);
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    reconnectTimeoutRef.current = setTimeout(() => {
      setConnectionStatus('reconnecting');
      connect();
    }, delay);
  }, [connect]);

  const handleMessage = useCallback((message) => {
    switch (message.type) {
      case 'INIT_STATE':
        setPosterState(message.payload);
        break;
      case 'STATE_UPDATE':
        setPosterState(message.payload);
        break;
      case 'ELEMENT_ADDED':
        break;
      default:
        break;
    }
  }, []);

  const sendMessage = useCallback((message) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    } else {
      console.warn('[WS] 无法发送消息，连接未就绪');
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  return {
    posterState,
    sendMessage,
    connectionStatus,
    isConnected: connectionStatus === 'connected'
  };
}
