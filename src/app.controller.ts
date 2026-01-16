import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getCustomMessage();
  }

  @Post()
  create(): string {
    return 'This action adds a new post';
  }
}
