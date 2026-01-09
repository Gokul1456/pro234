import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Imports for DB and modules
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeTasksModule } from './type_tasks/type_tasks.module';
import { TasksModule } from './tasks/tasks.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'nestjsss', // <-- your new user
      password: '5)D3tb8BO_0uLZRz', // <-- the password you generated
      database: 'crud_mysql_dev',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false, // true only if you want auto schema sync
    }),
    TasksModule,
    TypeTasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
