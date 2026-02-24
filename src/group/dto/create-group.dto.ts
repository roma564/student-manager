// src/groups/dto/create-group.dto.ts
import { IsString, IsDateString } from 'class-validator';

export class CreateGroupDto {
  @IsString()
  name: string;

  @IsDateString()
  startDate: string;
}
