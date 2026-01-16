import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { Subtask } from './subtask.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,

    @InjectRepository(Subtask)
    private subtaskRepository: Repository<Subtask>,
  ) {}

  async findAll(): Promise<Task[]> {
    return await this.taskRepository.find({
      relations: ['subtasks'],
    });
  }

  async create(CreateTaskDto: CreateTaskDto): Promise<Task> {
    const { title, description } = CreateTaskDto;

    const task = this.taskRepository.create({
      title,
      description,
      completed: false,
    });
    return await this.taskRepository.save(task);
  }

  async update(id: number, completed: boolean): Promise<Task | null> {
    await this.taskRepository.update(id, { completed });

    return this.taskRepository.findOneBy({ id });
  }

  async remove(id: number): Promise<void> {
    await this.taskRepository.delete(id);
  }
  
  async removeSubtask(subtaskId: number): Promise<void> {
    await this.subtaskRepository.delete(subtaskId);
  }

  async addSubtask(taskID: number, title: string): Promise<Subtask> {
    const subtask = this.subtaskRepository.create({
      title,
      task: { id: taskID },
    });
    return await this.subtaskRepository.save(subtask);
  }

  async updateSubtask(subtaskID: number, completed: boolean): Promise<Subtask | null>{
    await this.subtaskRepository.update(subtaskID , { completed });

    return this.subtaskRepository.findOneBy({ id: subtaskID });
  }
}
