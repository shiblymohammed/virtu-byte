import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';

@Injectable()
export class TablesService {
  constructor(private prisma: PrismaService) {}

  async createTable(
    tableNumber: string,
    restaurantId: string,
  ) {
    const qrCode = randomUUID(); // unique code for QR

    return this.prisma.table.create({
      data: {
        tableNumber,
        restaurantId,
        qrCode,
      },
    });
  }

  async getTablesByRestaurant(restaurantId: string) {
    return this.prisma.table.findMany({
      where: { restaurantId },
      orderBy: { tableNumber: 'asc' },
    });
  }
}
