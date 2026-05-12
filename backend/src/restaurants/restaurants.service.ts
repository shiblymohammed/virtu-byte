import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantsService {
  constructor(private prisma: PrismaService) {}

  async createRestaurant(name: string, imageUrl?: string, ownerId?: string) {
    // If ownerId is provided, verify the user exists
    if (ownerId) {
      const user = await this.prisma.user.findUnique({
        where: { id: ownerId },
        include: { restaurants: true },
      });

      if (!user) {
        throw new NotFoundException('Owner user not found');
      }
    }

    return this.prisma.restaurant.create({
      data: {
        name,
        imageUrl,
        ownerId: ownerId || undefined,
      },
    });
  }

  async getRestaurantsByOwner(ownerId: string) {
    return this.prisma.restaurant.findMany({
      where: { ownerId },
    });
  }

  async getAllRestaurants() {
    return this.prisma.restaurant.findMany({
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async getRestaurantById(id: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return restaurant;
  }

  async updateRestaurant(id: string, data: { name?: string; imageUrl?: string; ownerId?: string | null }) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    // If updating ownerId, verify the user exists
    if (data.ownerId) {
      const user = await this.prisma.user.findUnique({
        where: { id: data.ownerId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }
    }

    return this.prisma.restaurant.update({
      where: { id },
      data,
    });
  }


  async assignAdmin(restaurantId: string, adminId: string) {
    // First verify the restaurant exists
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    // Then verify the user exists
    const user = await this.prisma.user.findUnique({
      where: { id: adminId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Then update the restaurant
    return this.prisma.restaurant.update({
      where: { id: restaurantId },
      data: {
        ownerId: adminId,
      },
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }
}
