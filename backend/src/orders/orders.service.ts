import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus } from '@prisma/client';
import { OrdersGateway } from './orders.gateway';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private ordersGateway: OrdersGateway,
  ) {}

  async createOrder(
    qrCode: string,
    items: { menuItemId: string; quantity: number }[],
  ) {
    // find table by QR code
    const table = await this.prisma.table.findUnique({
      where: { qrCode },
      include: { restaurant: true },
    });

    if (!table) {
      throw new Error('Invalid QR code');
    }

    // create order
    const order = await this.prisma.order.create({
      data: {
        tableId: table.id,
        restaurantId: table.restaurantId,
        items: {
          create: await Promise.all(
            items.map(async (item) => {
              const menuItem = await this.prisma.menuItem.findUnique({
                where: { id: item.menuItemId },
              });

              if (!menuItem) {
                throw new Error('Menu item not found');
              }

              return {
                menuItemId: item.menuItemId,
                quantity: item.quantity,
                priceAtOrder: menuItem.price,
              };
            }),
          ),
        },
      },
      include: {
        table: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    // Notify via WebSocket
    this.ordersGateway.notifyNewOrder(table.restaurantId, order);

    return order;
  }

  async getOrdersByRestaurant(restaurantId: string) {
    return this.prisma.order.findMany({
      where: { restaurantId },
      include: {
        table: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateOrderStatus(orderId: string, status: OrderStatus) {
    const order = await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        table: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    // Notify via WebSocket
    this.ordersGateway.notifyOrderStatusUpdate(
      order.restaurantId,
      orderId,
      status,
      order,
    );

    return order;
  }
}
