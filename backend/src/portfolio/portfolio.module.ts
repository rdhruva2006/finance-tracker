import { Module } from '@nestjs/common';
import { InvestmentsModule } from '../investments/investments.module';
import { PortfolioController } from './portfolio.controller';

@Module({
  imports: [InvestmentsModule],
  controllers: [PortfolioController],
})
export class PortfolioModule {}
