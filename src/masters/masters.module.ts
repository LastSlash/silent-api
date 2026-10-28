import { Module } from '@nestjs/common';
import { MastersController } from './masters.controller.js';
import { MastersService } from './masters.service.js';
import mongoose from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import { Master, masterSchema } from './masters.schema.js';

@Module({
  imports:[MongooseModule.forFeature([{name: Master.name, schema: masterSchema}])],
  controllers: [MastersController],
  providers: [MastersService]
})
export class MastersModule {}
