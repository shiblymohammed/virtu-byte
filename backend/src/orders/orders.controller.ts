import { Controller, Post, Body, Get, Param, UseGuards, Patch } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { OrderStatus } from '@prisma/client';


@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  async createOrder(
    @Body()
    body: {
      qrCode: string;
      items: {
        menuItemId: string;
        quantity: number;
      }[];
    },
  ) {
    return this.ordersService.createOrder(body.qrCode, body.items);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN', 'RESTAURANT_ADMIN')
  @Get('restaurant/:restaurantId')
  async getOrders(@Param('restaurantId') restaurantId: string) {
    return this.ordersService.getOrdersByRestaurant(restaurantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN', 'RESTAURANT_ADMIN')
  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: OrderStatus },
  ) {
    return this.ordersService.updateOrderStatus(id, body.status);
  }
}
