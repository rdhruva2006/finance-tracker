import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { InvestmentsService } from '../investments/investments.service';

@UseGuards(JwtAuthGuard)
@Controller('portfolio')
export class PortfolioController {
  constructor(private investmentsService: InvestmentsService) {}

  @Get('summary')
  async summary(@Req() req) {
    const investments = await this.investmentsService.findAll(req.user.userId);

    const totalInvested = investments.reduce((sum, i) => sum + Number(i.investedAmount), 0);
    const currentValue = investments.reduce((sum, i) => sum + Number(i.currentValue), 0);
    const profit = currentValue - totalInvested;
    const profitPercentage = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;

    return {
      totalInvested,
      currentValue,
      profit,
      profitPercentage: Number(profitPercentage.toFixed(2)),
    };
  }
}
