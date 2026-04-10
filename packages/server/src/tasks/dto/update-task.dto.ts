import { IsEnum, IsOptional, IsString } from 'class-validator'
import { TaskStatus } from '@kanban/shared'

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus
}
