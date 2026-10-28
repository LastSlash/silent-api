import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Master } from './masters.schema.js';
import { CreateMasterDto } from './dto/create-master.dto.js';

@Injectable()
export class MastersService {

    constructor(@InjectModel(Master.name) private readonly masterModel:Model<Master>){}


    public async create(createMasterDto:CreateMasterDto){
        const master = await this.masterModel.create(createMasterDto)
        return master
    }
}
