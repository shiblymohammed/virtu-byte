import { Controller, Post, Body, UseGuards, Get, Patch, Req, Delete, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post('restaurant-admin')
  async createRestaurantAdmin(
    @Body()
    body: {
      email: string;
      password: string;
      username?: string;
      profilePicture?: string;
    },
  ) {
    return this.usersService.createRestaurantAdmin(
      body.email,
      body.password,
      body.username,
      body.profilePicture,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post('super-admin')
  async createSuperAdmin(
    @Body()
    body: {
      email: string;
      password: string;
      username?: string;
      profilePicture?: string;
    },
  ) {
    return this.usersService.createSuperAdmin(
      body.email,
      body.password,
      body.username,
      body.profilePicture,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Get('admins')
  async getAllAdmins() {
    return this.usersService.getAllAdmins();
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  async updateProfile(
    @Req() req: any,
    @Body() body: { username?: string; profilePicture?: string },
  ) {
    return this.usersService.updateProfile(
      req.user.sub,
      body.username,
      body.profilePicture,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Delete(':id')
  async deleteAdmin(@Param('id') id: string) {
    return this.usersService.deleteAdmin(id);
  }
}
