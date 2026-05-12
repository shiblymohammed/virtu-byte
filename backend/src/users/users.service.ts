import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createRestaurantAdmin(
    email: string,
    password: string,
    username?: string,
    profilePicture?: string,
  ) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        username,
        profilePicture,
        role: 'RESTAURANT_ADMIN',
      },
    });

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async createSuperAdmin(
    email: string,
    password: string,
    username?: string,
    profilePicture?: string,
  ) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        username,
        profilePicture,
        role: 'SUPER_ADMIN',
      },
    });

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async getAllAdmins() {
    return this.prisma.user.findMany({
      where: {
        role: {
          in: ['SUPER_ADMIN', 'RESTAURANT_ADMIN'],
        },
      },
      select: {
        id: true,
        email: true,
        username: true,
        profilePicture: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateProfile(
    userId: string,
    username?: string,
    profilePicture?: string,
  ) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(username !== undefined && { username }),
        ...(profilePicture !== undefined && { profilePicture }),
      },
      select: {
        id: true,
        email: true,
        username: true,
        profilePicture: true,
        role: true,
        createdAt: true,
      },
    });

    return user;
  }

  async deleteAdmin(userId: string) {
    // First, unassign any restaurants owned by this admin
    await this.prisma.restaurant.updateMany({
      where: { ownerId: userId },
      data: { ownerId: null },
    });

    // Then delete the user
    await this.prisma.user.delete({
      where: { id: userId },
    });

    return { message: 'Admin deleted successfully' };
  }
}
