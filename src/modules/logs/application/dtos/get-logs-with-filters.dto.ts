import {
  IsOptional,
  IsString,
  IsNumberString,
  IsDateString,
  IsIn,
} from 'class-validator';

/**
 * DTO para manejar los parámetros de la Query String en la solicitud GET /logs.
 */
export class GetLogsDto {
  @IsOptional()
  @IsNumberString()
  limit?: string;

  @IsOptional()
  @IsNumberString()
  offset?: string;

  @IsOptional()
  @IsNumberString()
  userId?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  searchText?: string;

  @IsOptional()
  @IsIn(['SUCCESS', 'ERROR'])
  status?: 'SUCCESS' | 'ERROR';
}
