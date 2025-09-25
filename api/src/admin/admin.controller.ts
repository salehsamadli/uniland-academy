import { Controller, Get, Post, UseGuards, Body } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AdminService } from './admin.service';

@ApiTags('Admin')
@Controller('admin')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('kpis')
  @ApiOperation({ summary: 'Get admin KPIs' })
  async getKpis() {
    return this.adminService.getKpis();
  }

  @Get('announcements')
  @ApiOperation({ summary: 'Get announcements' })
  async getAnnouncements() {
    return this.adminService.getAnnouncements();
  }

  @Post('announcements')
  @ApiOperation({ summary: 'Create announcement' })
  async createAnnouncement(@Body() data: { title: string; content: string; priority?: number }) {
    return this.adminService.createAnnouncement(data);
  }
}