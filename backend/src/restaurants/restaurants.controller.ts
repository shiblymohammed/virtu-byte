import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Patch,
  Param,
} from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private restaurantsService: RestaurantsService) {}

  // SUPER ADMIN: get all restaurants
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Get()
  async getAll() {
    return this.restaurantsService.getAllRestaurants();
  }

  // RESTAURANT ADMIN: get their restaurants (must come before :id route)
  @UseGuards(JwtAuthGuard)
  @Get('mine')
  async getMine(@Body('userId') userId: string) {
    return this.restaurantsService.getRestaurantsByOwner(userId);
  }

  // SUPER ADMIN: get restaurant by ID
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.restaurantsService.getRestaurantById(id);
  }

  // SUPER ADMIN: update restaurant
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: { name?: string; imageUrl?: string; ownerId?: string | null },
  ) {
    return this.restaurantsService.updateRestaurant(id, body);
  }

  // SUPER ADMIN: create restaurant
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post()
  async createRestaurant(
    @Body()
    body: {
      name: string;
      imageUrl?: string;
      ownerId?: string;
    },
  ) {
    return this.restaurantsService.createRestaurant(
      body.name,
      body.imageUrl,
      body.ownerId,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Patch(':id/assign-admin')
  async assignAdmin(
    @Param('id') restaurantId: string,
    @Body() body: { adminId: string },
  ) {
    return this.restaurantsService.assignAdmin(
      restaurantId,
      body.adminId,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Patch(':id/unassign-admin')
  async unassignAdmin(@Param('id') restaurantId: string) {
    return this.restaurantsService.updateRestaurant(restaurantId, {
      ownerId: null,
    });
  }
}
