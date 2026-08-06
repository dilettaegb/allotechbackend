import { IsString, IsEnum, IsOptional, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MobileMoneyOperator } from '../../payments/dto/payment.dto';

export enum PaymentScope {
  FULL = 'FULL',
  LABOR_ONLY = 'LABOR_ONLY',
}

export class PayQuotationDto {
  @ApiProperty({ description: 'Phone number (format: 237XXXXXXXX)', example: '237670000000' })
  @IsString()
  @Matches(/^237[0-9]{8,9}$/, { message: 'Format: 237XXXXXXXX (8 ou 9 chiffres après 237)' })
  phoneNumber: string;

  @ApiProperty({ enum: MobileMoneyOperator, description: 'Mobile money operator' })
  @IsEnum(MobileMoneyOperator)
  operator: string;

  @ApiPropertyOptional({ enum: PaymentScope, description: 'Payment scope (full or labor only)' })
  @IsOptional()
  @IsEnum(PaymentScope)
  paymentScope?: PaymentScope;
}
