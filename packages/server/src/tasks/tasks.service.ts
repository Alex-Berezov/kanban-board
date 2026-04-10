import { Injectable, NotFoundException } from '@nestjs/common'
import type { Task } from '@kanban/shared'
import { TaskStatus } from '@kanban/shared'
import type { CreateTaskDto } from './dto/create-task.dto.js'
import type { UpdateTaskDto } from './dto/update-task.dto.js'

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    { id: 1, title: 'Изучить NestJS документацию', status: TaskStatus.TODO },
    { id: 2, title: 'Настроить проект', status: TaskStatus.TODO },
    { id: 3, title: 'Реализовать API', status: TaskStatus.IN_PROGRESS },
    { id: 4, title: 'Написать компоненты', status: TaskStatus.IN_PROGRESS },
    { id: 5, title: 'Сделать код-ревью', status: TaskStatus.DONE },
  ]

  private nextId = 6

  findAll(): Task[] {
    return this.tasks
  }

  create(dto: CreateTaskDto): Task {
    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      status: dto.status ?? TaskStatus.TODO,
    }
    this.tasks.push(task)
    return task
  }

  update(id: number, dto: UpdateTaskDto): Task {
    const task = this.tasks.find((t) => t.id === id)
    if (!task) {
      throw new NotFoundException(`Task #${id} not found`)
    }
    if (dto.title !== undefined) task.title = dto.title
    if (dto.status !== undefined) task.status = dto.status
    return task
  }

  remove(id: number): void {
    const index = this.tasks.findIndex((t) => t.id === id)
    if (index === -1) {
      throw new NotFoundException(`Task #${id} not found`)
    }
    this.tasks.splice(index, 1)
  }
}
