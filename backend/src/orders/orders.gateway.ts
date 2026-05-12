import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
  namespace: '/orders',
})
export class OrdersGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(OrdersGateway.name);
  private restaurantRooms = new Map<string, Set<string>>();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    
    // Remove client from all restaurant rooms
    this.restaurantRooms.forEach((clients, restaurantId) => {
      clients.delete(client.id);
      if (clients.size === 0) {
        this.restaurantRooms.delete(restaurantId);
      }
    });
  }

  @SubscribeMessage('joinRestaurant')
  handleJoinRestaurant(client: Socket, restaurantId: string) {
    client.join(`restaurant:${restaurantId}`);
    
    if (!this.restaurantRooms.has(restaurantId)) {
      this.restaurantRooms.set(restaurantId, new Set());
    }
    const room = this.restaurantRooms.get(restaurantId);
    if (room) {
      room.add(client.id);
    }
    
    this.logger.log(`Client ${client.id} joined restaurant ${restaurantId}`);
    return { success: true, restaurantId };
  }

  @SubscribeMessage('leaveRestaurant')
  handleLeaveRestaurant(client: Socket, restaurantId: string) {
    client.leave(`restaurant:${restaurantId}`);
    
    const room = this.restaurantRooms.get(restaurantId);
    if (room) {
      room.delete(client.id);
      if (room.size === 0) {
        this.restaurantRooms.delete(restaurantId);
      }
    }
    
    this.logger.log(`Client ${client.id} left restaurant ${restaurantId}`);
    return { success: true, restaurantId };
  }

  // Emit new order to restaurant
  notifyNewOrder(restaurantId: string, order: any) {
    this.server.to(`restaurant:${restaurantId}`).emit('newOrder', order);
    this.logger.log(`New order notification sent to restaurant ${restaurantId}`);
  }

  // Emit order status update
  notifyOrderStatusUpdate(restaurantId: string, orderId: string, status: string, order: any) {
    this.server.to(`restaurant:${restaurantId}`).emit('orderStatusUpdate', {
      orderId,
      status,
      order,
    });
    this.logger.log(`Order status update sent to restaurant ${restaurantId}: ${orderId} -> ${status}`);
  }

  // Emit order deletion
  notifyOrderDeleted(restaurantId: string, orderId: string) {
    this.server.to(`restaurant:${restaurantId}`).emit('orderDeleted', { orderId });
    this.logger.log(`Order deletion notification sent to restaurant ${restaurantId}: ${orderId}`);
  }
}
