import { Controller, Post, Body, UseGuards, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('create-super-admin')
  async createSuperAdmin(@Body() body: { email: string; password: string }) {
    return this.authService.createSuperAdmin(body.email, body.password);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Post('create-restaurant-admin')
  async createRestaurantAdmin(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.createRestaurantAdmin(
      body.email,
      body.password,
    );
  }


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @Get('admins')
  async getAdmins() {
    return this.authService.getRestaurantAdmins();
  }

}
