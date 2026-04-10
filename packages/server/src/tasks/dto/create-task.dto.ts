import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { TaskStatus } from '@kanban/shared'

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title!: string

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus
}
