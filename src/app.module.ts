import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { TaskController } from './task/task.controller';
//import mysql
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'task_manager',
      autoLoadEntities: true,
      entities: [__dirname + '/**/*.entity{.t,.js}'],
      synchronize: true,
    }),
    TasksModule,
    UsersModule,
  ],
  controllers: [AppController, TaskController],
  providers: [AppService],
})
export class AppModule {}
