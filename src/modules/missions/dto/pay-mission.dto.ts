import { IsString, IsEnum, IsOptional, IsNumber, MaxLength, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MobileMoneyOperator } from '../../payments/dto/payment.dto';

export class PayMissionDto {
  @ApiProperty({ description: 'Phone number (format: 237XXXXXXXX)', example: '237670000000' })
  @IsString()
  @Matches(/^237[0-9]{8,9}$/, { message: 'Format: 237XXXXXXXX (8 ou 9 chiffres après 237)' })
  phoneNumber: string;

  @ApiProperty({ enum: MobileMoneyOperator, description: 'Mobile money operator' })
  @IsEnum(MobileMoneyOperator)
  operator: string;
}

export class SosAlertDto {
  @ApiPropertyOptional({ description: 'Latitude' })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional({ description: 'Longitude' })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiPropertyOptional({ description: 'Emergency message' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  message?: string;
}
