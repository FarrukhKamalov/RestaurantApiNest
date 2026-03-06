import { IsEmail, IsEnum, IsOptional, IsPhoneNumber, IsString } from 'class-validator';
import { Category } from '../schemas/restaurant.schema';

export class UpdateRestaurantDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsString()
  readonly description?: string;

  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsOptional()
  @IsPhoneNumber('UZ')
  readonly phoneNo?: string;

  @IsOptional()
  @IsString()
  readonly address?: string;

  @IsOptional()
  @IsEnum(Category)
  readonly category?: Category;

  @IsOptional()
  readonly images?: object[];
}