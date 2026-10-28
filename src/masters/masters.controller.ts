import { Body, Controller, Post } from '@nestjs/common';
import { MastersService } from './masters.service.js';
import { CreateMasterDto } from './dto/create-master.dto.js';

@Controller('masters')
export class MastersController {
    constructor(private readonly mastersService:MastersService){}
    @Post()
    create (@Body() CreateMasterDto:CreateMasterDto){
        return this.mastersService.create(CreateMasterDto)
        
    }

}
