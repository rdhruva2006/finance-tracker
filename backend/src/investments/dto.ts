import { IsNotEmpty, IsNumber, IsDateString, IsOptional } from 'class-validator';

export class CreateInvestmentDto {
  @IsNotEmpty()
  investmentName: string;

  @IsNotEmpty()
  investmentType: string;

  @IsNumber()
  investedAmount: number;

  @IsNumber()
  currentValue: number;

  @IsDateString()
  purchaseDate: string;
}

export class UpdateInvestmentDto {
  @IsOptional() investmentName?: string;
  @IsOptional() investmentType?: string;
  @IsOptional() @IsNumber() investedAmount?: number;
  @IsOptional() @IsNumber() currentValue?: number;
  @IsOptional() @IsDateString() purchaseDate?: string;
}
