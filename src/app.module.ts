import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MastersModule } from './masters/masters.module.js';

@Module({
  imports: [MastersModule, MongooseModule.forRootAsync{
    useFactory:()=>({/** */})}],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
