import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  async createCategory(name: string, imageUrl: string | undefined, order: number, restaurantId: string) {
    return this.prisma.menuCategory.create({
      data: {
        name,
        imageUrl,
        order,
        restaurantId,
      },
    });
  }

  async createItem(
    name: string,
    price: number,
    categoryId: string,
    description?: string,
    imageUrl?: string,
    arModelUrl?: string,
  ) {
    return this.prisma.menuItem.create({
      data: {
        name,
        price,
        categoryId,
        description,
        imageUrl,
        arModelUrl,
      },
    });
  }

  async getMenuByQrCode(qrCode: string) {
    const table = await this.prisma.table.findUnique({
      where: { qrCode },
      include: {
        restaurant: {
          include: {
            menuCategories: {
              where: { isActive: true },
              orderBy: { order: 'asc' },
              include: {
                items: {
                  where: { isAvailable: true },
                },
              },
            },
          },
        },
      },
    });

    if (!table) {
      throw new Error('Invalid QR code');
    }

    return {
      tableId: table.id,
      tableNumber: table.tableNumber,
      restaurant: {
        id: table.restaurant.id,
        name: table.restaurant.name,
        categories: table.restaurant.menuCategories,
      },
    };
  }

  async getCategoriesByRestaurant(restaurantId: string) {
    return this.prisma.menuCategory.findMany({
      where: {
        restaurantId,
      },
      orderBy: {
        order: 'asc',
      },
      include: {
        items: true,
      },
    });
  }


  async updateItemPrice(itemId: string, price: number) {
    const item = await this.prisma.menuItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Menu item not found');
    }

    return this.prisma.menuItem.update({
      where: { id: itemId },
      data: { price },
    });
  }

  async updateItemAvailability(itemId: string, isAvailable: boolean) {
    const item = await this.prisma.menuItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Menu item not found');
    }

    return this.prisma.menuItem.update({
      where: { id: itemId },
      data: { isAvailable },
    });
  }

}
