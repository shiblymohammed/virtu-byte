import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface UseOrdersWebSocketProps {
  restaurantId: string | null;
  onNewOrder?: (order: any) => void;
  onOrderStatusUpdate?: (data: { orderId: string; status: string; order: any }) => void;
  onOrderDeleted?: (data: { orderId: string }) => void;
}

export function useOrdersWebSocket({
  restaurantId,
  onNewOrder,
  onOrderStatusUpdate,
  onOrderDeleted,
}: UseOrdersWebSocketProps) {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!restaurantId) return;

    // Create socket connection
    const socket = io(`${SOCKET_URL}/orders`, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    // Connection handlers
    socket.on('connect', () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      
      // Join restaurant room
      socket.emit('joinRestaurant', restaurantId);
    });

    socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      setIsConnected(false);
    });

    // Order event handlers
    socket.on('newOrder', (order) => {
      console.log('New order received:', order);
      onNewOrder?.(order);
    });

    socket.on('orderStatusUpdate', (data) => {
      console.log('Order status update:', data);
      onOrderStatusUpdate?.(data);
    });

    socket.on('orderDeleted', (data) => {
      console.log('Order deleted:', data);
      onOrderDeleted?.(data);
    });

    // Cleanup
    return () => {
      if (restaurantId) {
        socket.emit('leaveRestaurant', restaurantId);
      }
      socket.disconnect();
    };
  }, [restaurantId, onNewOrder, onOrderStatusUpdate, onOrderDeleted]);

  return { isConnected, socket: socketRef.current };
}
