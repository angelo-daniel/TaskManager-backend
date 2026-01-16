import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import type { Task } from './task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  async getAllTasks(): Promise<Task[]> {
    return this.tasksService.findAll();
  }

  @Post()
  async createTask(@Body() CreateTaskDto: CreateTaskDto): Promise<Task> {
    return await this.tasksService.create(CreateTaskDto);
  }

  @Post(':id/subtasks')
  async addSubtask(@Param('id') id: number, @Body('title') title: string) {
    return await this.tasksService.addSubtask(id, title);
  }

  @Patch(':id')
  async updateTask(
    @Param('id') id: number,
    @Body('completed') completed: boolean,
  ) {
    return await this.tasksService.update(id, completed);
  }

  @Patch('subtasks/:id')
  async updateSubtask(
    @Param('id') id: number,
    @Body('completed') completed: boolean,
  ) {
    return await this.tasksService.updateSubtask(id, completed);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: number) {
    await this.tasksService.remove(id);
    return { deleted: true };
  }

  @Delete('subtasks/:id')
  async deleteSubtask(@Param('id') id: number) {
    await this.tasksService.removeSubtask(id);
    return { deleted: true };
  }
}
