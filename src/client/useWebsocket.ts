import { useRef } from "react";

export const WebSocketState = {
  CONNECTING: 0,
  OPEN: 1,
  CLOSING: 2,
  CLOSED: 3,
} as const;

export type WebSocketState =
  (typeof WebSocketState)[keyof typeof WebSocketState];

const URL = "wss://orderbook-ws-server.opennext-test.workers.dev/ws";

export const useWebsocket = (
  onMessage: (data: string) => void,
  onStatusChange: (state: WebSocketState) => void,
) => {
  const socketRef = useRef<WebSocket | null>(null);

  const connect = () => {
    if (!socketRef.current) {
      const socket = new WebSocket(URL);
      onStatusChange(socket.readyState as WebSocketState);
      socket.onmessage = (event) => {
        onMessage(event.data);
      };
      socket.onopen = () => {
        onStatusChange(socket.readyState as WebSocketState);
        console.log("WebSocket connected");
      };
      socket.onerror = (error) => {
        onStatusChange(socket.readyState as WebSocketState);
        console.error("WebSocket error:", error);
      };
      socket.onclose = () => {
        onStatusChange(socket.readyState as WebSocketState);
        console.log("WebSocket disconnected");
        socketRef.current = null;
      };
      socketRef.current = socket;
    }
  };

  const sendMessage = (data: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(data);
    }
  };

  return {
    connect,
    sendMessage,
  };
};
