import { Controller, Post, Body, UseGuards, Get, Param } from '@nestjs/common';
import { MenuService } from './menu.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Patch } from '@nestjs/common';
import { Role } from '@prisma/client';


@Controller('menu')
export class MenuController {
  constructor(private menuService: MenuService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post('categories')
  async createCategory(
    @Body()
    body: {
      name: string;
      imageUrl?: string;
      order: number;
      restaurantId: string;
    },
  ) {
    return this.menuService.createCategory(
      body.name,
      body.imageUrl,
      body.order,
      body.restaurantId,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post('items')
  async createItem(
    @Body()
    body: {
      name: string;
      price: number;
      categoryId: string;
      description?: string;
      imageUrl?: string;
      arModelUrl?: string;
    },
  ) {
    return this.menuService.createItem(
      body.name,
      body.price,
      body.categoryId,
      body.description,
      body.imageUrl,
      body.arModelUrl,
    );
  }

  @Get('public/:qrCode')
  async getMenuByQrCode(@Param('qrCode') qrCode: string) {
    return this.menuService.getMenuByQrCode(qrCode);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RESTAURANT_ADMIN)
  @Get('restaurant/:restaurantId')
  async getCategories(
    @Param('restaurantId') restaurantId: string,
  ) {
    return this.menuService.getCategoriesByRestaurant(restaurantId);
  }


  

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.RESTAURANT_ADMIN)
  @Patch('items/:id/price')
  async updatePrice(
    @Param('id') id: string,
    @Body() body: { price: number },
  ) {
    return this.menuService.updateItemPrice(id, body.price);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
 @Roles(Role.RESTAURANT_ADMIN)
  @Patch('items/:id/availability')
  async updateAvailability(
    @Param('id') id: string,
    @Body() body: { isAvailable: boolean },
  ) {
    return this.menuService.updateItemAvailability(id, body.isAvailable);
  }



}
