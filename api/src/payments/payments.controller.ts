import { Controller, Get, Post, UseGuards, Body } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Get('packages')
  @ApiOperation({ summary: 'Get available packages' })
  async getPackages() {
    return this.paymentsService.getPackages();
  }

  @Post('checkout')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create checkout session (mock)' })
  async createCheckout(@Body() body: { packageId: string }) {
    return this.paymentsService.createMockCheckout(body.packageId);
  }
}