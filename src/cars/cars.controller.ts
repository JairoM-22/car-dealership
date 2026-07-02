import { Controller, Get, Param,ParseIntPipe,ParseUUIDPipe, Post,Body, Patch,Delete } from '@nestjs/common';
import { CarsService } from './cars.service';
import { get } from 'http';
import { CreateCarDto } from './dto/create-car.dto';

@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService
    ){}

    @Get()
    getAllCars() {
        return this.carsService;
    }   

    @Get(':id')
    getCarById(@Param('id',ParseUUIDPipe) id: string) {
        console.log(id)

        return this.carsService.findOneByid(id);
            
    }
    @Post()
     createCar(@Body() createCarDto: CreateCarDto) {
        return {
            method : "post",
            createCarDto: createCarDto
        };
    }

    @Patch(':id')
    updateCar(@Param('id',ParseUUIDPipe) id: string, @Body() body: any) {
        return {
            method : "patch",
            id,
            body
        };
    }

    @Delete(':id')
    deleteCar(@Param('id',ParseIntPipe) id: number) {
        return {
            method : "delete",
            id 
        };
    }
}  
