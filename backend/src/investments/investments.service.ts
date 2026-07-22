import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Investment } from './investment.entity';
import { CreateInvestmentDto, UpdateInvestmentDto } from './dto';

@Injectable()
export class InvestmentsService {
  constructor(
    @InjectRepository(Investment) private investmentRepo: Repository<Investment>,
  ) {}

  create(userId: string, dto: CreateInvestmentDto) {
    const investment = this.investmentRepo.create({ ...dto, user: { id: userId } as any });
    return this.investmentRepo.save(investment);
  }

  findAll(userId: string) {
    return this.investmentRepo.find({ where: { user: { id: userId } } });
  }

  async findOne(userId: string, id: string) {
    const investment = await this.investmentRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!investment) throw new NotFoundException('Investment not found');
    return investment;
  }

  async update(userId: string, id: string, dto: UpdateInvestmentDto) {
    const investment = await this.findOne(userId, id);
    Object.assign(investment, dto);
    return this.investmentRepo.save(investment);
  }

  async remove(userId: string, id: string) {
    const investment = await this.findOne(userId, id);
    await this.investmentRepo.remove(investment);
    return { message: 'Investment deleted' };
  }
}
