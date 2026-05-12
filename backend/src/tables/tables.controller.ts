import { Controller, Post, Body, UseGuards, Get, Param } from '@nestjs/common';
import { TablesService } from './tables.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('tables')
export class TablesController {
  constructor(private tablesService: TablesService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN', 'RESTAURANT_ADMIN')
  @Post()
  async createTable(
    @Body() body: { tableNumber: string; restaurantId: string },
  ) {
    return this.tablesService.createTable(
      body.tableNumber,
      body.restaurantId,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN', 'RESTAURANT_ADMIN')
  @Get('restaurant/:restaurantId')
  async getTables(@Param('restaurantId') restaurantId: string) {
    return this.tablesService.getTablesByRestaurant(restaurantId);
  }
}